// Fill/refresh Google ratings for every venue.
//   node scripts/refresh-google-ratings.mjs            -> all venues
//   node scripts/refresh-google-ratings.mjs layalina   -> one venue (slug)
// Needs GOOGLE_PLACES_API_KEY (+ DATABASE_URL) in .env / .env.local.
// Rule: when a venue has a googleUrl, the place is derived FROM THAT LINK —
// embedded Place ID, else the name/coords or search query the link carries
// (short share links are followed first). Without a googleUrl it falls back
// to the stored Place ID, then a name lookup. The matched Google
// name/address is printed so you can confirm each one.
import fs from "node:fs";
import { PrismaClient } from "@prisma/client";

for (const f of [".env", ".env.local"]) {
  if (!fs.existsSync(f)) continue;
  for (const line of fs.readFileSync(f, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^"|"$/g, "");
  }
}

const KEY = process.env.GOOGLE_PLACES_API_KEY?.trim();
if (!KEY) {
  console.error("GOOGLE_PLACES_API_KEY is not set.");
  process.exit(1);
}
const BASE = "https://places.googleapis.com/v1";
const FIELDS = "id,rating,userRatingCount,displayName,formattedAddress";

async function byId(id) {
  const r = await fetch(`${BASE}/places/${encodeURIComponent(id)}`, {
    headers: { "X-Goog-Api-Key": KEY, "X-Goog-FieldMask": FIELDS },
  });
  return r.ok ? r.json() : null;
}
async function byName(name, lat, lng) {
  const body = { textQuery: name, maxResultCount: 1 };
  if (lat != null && lng != null) {
    body.locationBias = { circle: { center: { latitude: lat, longitude: lng }, radius: 1000 } };
  }
  const r = await fetch(`${BASE}/places:searchText`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": KEY,
      "X-Goog-FieldMask": FIELDS.split(",").map((f) => `places.${f}`).join(","),
    },
    body: JSON.stringify(body),
  });
  if (!r.ok) return null;
  return (await r.json()).places?.[0] ?? null;
}

function hintFromUrl(url) {
  const clean = (s) => {
    try {
      return decodeURIComponent(s.replace(/\+/g, " ")).trim();
    } catch {
      return s.trim();
    }
  };
  const place = url.match(/\/place\/([^/@?#]+)(?:@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?))?/);
  if (place) {
    return {
      name: clean(place[1]),
      latitude: place[2] ? Number(place[2]) : null,
      longitude: place[3] ? Number(place[3]) : null,
    };
  }
  const search = url.match(/\/maps\/search\/([^/@?#]+)/);
  if (search) return { name: clean(search[1]), latitude: null, longitude: null };
  try {
    const u = new URL(url);
    const q = u.searchParams.get("query") || u.searchParams.get("q");
    if (q?.trim()) return { name: q.trim(), latitude: null, longitude: null };
  } catch {}
  return null;
}

async function deriveFromGoogleUrl(raw) {
  let href = raw.trim();
  if (!/^https?:\/\//i.test(href)) href = "https://" + href;
  let resolved = href;
  try {
    const host = new URL(href).hostname.replace(/^www\./, "");
    if (host === "goo.gl" || host === "maps.app.goo.gl" || host === "g.co" || host === "share.google") {
      const r = await fetch(href, { redirect: "follow", cache: "no-store" });
      if (r.url) resolved = r.url;
    }
  } catch {}
  const id =
    (resolved.match(/ChIJ[0-9A-Za-z_-]{8,}/) || href.match(/ChIJ[0-9A-Za-z_-]{8,}/))?.[0];
  if (id) {
    const by = await byId(id);
    if (by) return by;
  }
  const hint = hintFromUrl(resolved) || hintFromUrl(href);
  return hint?.name ? byName(hint.name, hint.latitude, hint.longitude) : null;
}

const only = process.argv[2];
const prisma = new PrismaClient();
const venues = await prisma.venue.findMany({
  where: only ? { slug: only } : {},
  select: {
    id: true,
    slug: true,
    name: true,
    googleUrl: true,
    googlePlaceId: true,
    latitude: true,
    longitude: true,
  },
});

for (const v of venues) {
  const url = v.googleUrl?.trim() || "";
  const urlPinsPlace = /ChIJ[0-9A-Za-z_-]{8,}/.test(url) || /\/place\/[^/@?#]+@-?\d/.test(url);
  let place = null;
  if (url && (urlPinsPlace || !v.googlePlaceId)) place = await deriveFromGoogleUrl(url);
  if (!place && v.googlePlaceId) place = await byId(v.googlePlaceId);
  if (!place) place = await byName(v.name, v.latitude, v.longitude);
  if (!place?.id) {
    console.log(`✗ ${v.slug}: no Google match`);
    continue;
  }
  await prisma.venue.update({
    where: { id: v.id },
    data: {
      googlePlaceId: place.id,
      googleRating: typeof place.rating === "number" ? place.rating : null,
      googleReviewCount: typeof place.userRatingCount === "number" ? place.userRatingCount : null,
      googleRatingUpdatedAt: new Date(),
    },
  });
  console.log(
    `✓ ${v.slug}: ${place.rating ?? "–"}★ (${place.userRatingCount ?? 0}) ← ${place.displayName?.text ?? "?"} | ${place.formattedAddress ?? ""}`
  );
}
await prisma.$disconnect();
