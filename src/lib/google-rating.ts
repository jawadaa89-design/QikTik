import { prisma } from "@/lib/db";
import { externalHref } from "@/lib/venue-brand";

/**
 * Google reviews rating for a venue, via the Places API (New).
 * Requires GOOGLE_PLACES_API_KEY (server only). Without the key every helper
 * resolves to null and the stored rating stays as is.
 */

const PLACES_BASE = "https://places.googleapis.com/v1";
/** Refresh at most once a day per venue. */
export const GOOGLE_RATING_TTL_MS = 24 * 60 * 60 * 1000;

export function googlePlacesConfigured(): boolean {
  return Boolean(process.env.GOOGLE_PLACES_API_KEY?.trim());
}

export type GooglePlaceRating = {
  placeId: string;
  rating: number | null;
  reviewCount: number | null;
  name: string | null;
  address: string | null;
};

type PlacesPlace = {
  id?: string;
  rating?: number;
  userRatingCount?: number;
  displayName?: { text?: string };
  formattedAddress?: string;
};

function shape(place: PlacesPlace, fallbackId: string): GooglePlaceRating {
  return {
    placeId: place.id?.trim() || fallbackId,
    rating: typeof place.rating === "number" ? place.rating : null,
    reviewCount:
      typeof place.userRatingCount === "number" ? place.userRatingCount : null,
    name: place.displayName?.text?.trim() || null,
    address: place.formattedAddress?.trim() || null,
  };
}

/** Rating + review count for a known Place ID. */
export async function fetchGooglePlaceRating(
  placeId: string
): Promise<GooglePlaceRating | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const id = placeId.trim();
  if (!key || !id) return null;
  try {
    const res = await fetch(`${PLACES_BASE}/places/${encodeURIComponent(id)}`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask":
          "id,rating,userRatingCount,displayName,formattedAddress",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    return shape((await res.json()) as PlacesPlace, id);
  } catch {
    return null;
  }
}

const CHIJ_ID = /ChIJ[0-9A-Za-z_-]{8,}/;

/** Place ID embedded in a Maps URL (`place_id:ChIJ…` share links, `ChIJ…` in data). */
export function extractPlaceIdFromGoogleUrl(url: string): string | null {
  const m = url.match(CHIJ_ID);
  return m ? m[0] : null;
}

/** Place name + optional coordinates from a `/place/<name>/@lat,lng` or `/maps/search/<name>` URL. */
export function extractPlaceHintFromGoogleUrl(url: string): {
  name: string;
  latitude: number | null;
  longitude: number | null;
} | null {
  const clean = (s: string) => {
    try {
      return decodeURIComponent(s.replace(/\+/g, " ")).trim();
    } catch {
      return s.trim();
    }
  };
  const place = url.match(
    /\/place\/([^/@?#]+)(?:@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?))?/
  );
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
    const q = new URL(url).searchParams.get("query") || new URL(url).searchParams.get("q");
    if (q?.trim()) return { name: q.trim(), latitude: null, longitude: null };
  } catch {
    /* not an absolute URL */
  }
  return null;
}

/** Follow a goo.gl / maps.app.goo.gl short link to its destination URL. */
async function resolveShortGoogleUrl(url: string): Promise<string> {
  let host = "";
  try {
    host = new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
  if (
    host !== "goo.gl" &&
    host !== "maps.app.goo.gl" &&
    host !== "g.co" &&
    host !== "share.google"
  ) {
    return url;
  }
  try {
    const res = await fetch(url, {
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    return res.url || url;
  } catch {
    return url;
  }
}

/**
 * Resolve the venue's place from its branding googleUrl.
 * Order: embedded Place ID → name/coords in the link (share links, search links).
 */
export async function derivePlaceFromGoogleUrl(
  rawUrl: string,
  opts?: { looseQuery?: boolean }
): Promise<GooglePlaceRating | null> {
  const href = externalHref(rawUrl);
  if (!href) return null;
  const resolved = await resolveShortGoogleUrl(href);
  const id =
    extractPlaceIdFromGoogleUrl(resolved) ?? extractPlaceIdFromGoogleUrl(href);
  if (id) {
    const byId = await fetchGooglePlaceRating(id);
    if (byId) return byId;
  }
  const hint =
    extractPlaceHintFromGoogleUrl(resolved) ?? extractPlaceHintFromGoogleUrl(href);
  // A bare search query ("Coffee Up") matches many shops. Trust it only when
  // the link pins a location, or when there is no saved place to keep.
  if (!hint?.name) return null;
  if (hint.latitude == null && hint.longitude == null && !opts?.looseQuery) {
    return null;
  }
  return findGooglePlace({
    query: hint.name,
    latitude: hint.latitude,
    longitude: hint.longitude,
  });
}

/** Best Google match for a venue name (optionally biased near lat/lng). */
export async function findGooglePlace(input: {
  query: string;
  latitude?: number | null;
  longitude?: number | null;
}): Promise<GooglePlaceRating | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const query = input.query.trim();
  if (!key || !query) return null;
  const body: Record<string, unknown> = { textQuery: query, maxResultCount: 1 };
  if (input.latitude != null && input.longitude != null) {
    body.locationBias = {
      circle: {
        center: { latitude: input.latitude, longitude: input.longitude },
        radius: 1000,
      },
    };
  }
  try {
    const res = await fetch(`${PLACES_BASE}/places:searchText`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask":
          "places.id,places.rating,places.userRatingCount,places.displayName,places.formattedAddress",
      },
      body: JSON.stringify(body),
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { places?: PlacesPlace[] };
    const first = data.places?.[0];
    return first?.id ? shape(first, first.id) : null;
  } catch {
    return null;
  }
}

/**
 * Pull the latest rating into the venue row.
 * Rule: when a googleUrl is set in branding, the place is derived from that
 * URL — Place ID first, then the name/coords the link carries. Without a
 * googleUrl it falls back to the stored Place ID, then a name lookup.
 */
export async function refreshVenueGoogleRating(venue: {
  id: string;
  name: string;
  googleUrl?: string | null;
  googlePlaceId?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}): Promise<GooglePlaceRating | null> {
  let found: GooglePlaceRating | null = null;
  const url = venue.googleUrl?.trim();
  if (url) {
    found = await derivePlaceFromGoogleUrl(url, {
      looseQuery: !venue.googlePlaceId?.trim(),
    });
  }
  if (!found) {
    const known = venue.googlePlaceId?.trim() || "";
    found = known
      ? await fetchGooglePlaceRating(known)
      : await findGooglePlace({
          query: venue.name,
          latitude: venue.latitude,
          longitude: venue.longitude,
        });
  }
  if (!found) return null;
  await prisma.venue.update({
    where: { id: venue.id },
    data: {
      googlePlaceId: found.placeId,
      googleRating: found.rating,
      googleReviewCount: found.reviewCount,
      googleRatingUpdatedAt: new Date(),
    },
  });
  return found;
}

/** True when a venue has a googleUrl or Place ID and its rating is older than the TTL. */
export function googleRatingRefreshNeeded(venue: {
  googleUrl?: string | null;
  googlePlaceId?: string | null;
  googleRatingUpdatedAt?: Date | null;
}): boolean {
  if (!venue.googleUrl?.trim() && !venue.googlePlaceId?.trim()) return false;
  const at = venue.googleRatingUpdatedAt?.getTime() ?? 0;
  return Date.now() - at > GOOGLE_RATING_TTL_MS;
}