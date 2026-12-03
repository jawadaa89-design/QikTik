// Fill/refresh Google ratings for every venue.
//   node scripts/refresh-google-ratings.mjs            -> all venues
//   node scripts/refresh-google-ratings.mjs layalina   -> one venue (slug)
// Needs GOOGLE_PLACES_API_KEY (+ DATABASE_URL) in .env / .env.local.
// Venues without a saved Place ID are matched by name (biased to their
// coordinates when set) — the matched Google name/address is printed so you can
// confirm each one.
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

const only = process.argv[2];
const prisma = new PrismaClient();
const venues = await prisma.venue.findMany({
  where: only ? { slug: only } : {},
  select: { id: true, slug: true, name: true, googlePlaceId: true, latitude: true, longitude: true },
});

for (const v of venues) {
  const place = v.googlePlaceId
    ? await byId(v.googlePlaceId)
    : await byName(v.name, v.latitude, v.longitude);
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
