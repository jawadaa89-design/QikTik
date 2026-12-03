import { prisma } from "@/lib/db";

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
 * Pull the latest rating into the venue row. When the venue has no Place ID
 * yet, look one up by name (near its coordinates when set).
 */
export async function refreshVenueGoogleRating(venue: {
  id: string;
  name: string;
  googlePlaceId?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}): Promise<GooglePlaceRating | null> {
  const known = venue.googlePlaceId?.trim() || "";
  const found = known
    ? await fetchGooglePlaceRating(known)
    : await findGooglePlace({
        query: venue.name,
        latitude: venue.latitude,
        longitude: venue.longitude,
      });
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

/** True when a venue has a Place ID and its stored rating is older than the TTL. */
export function googleRatingIsStale(venue: {
  googlePlaceId?: string | null;
  googleRatingUpdatedAt?: Date | null;
}): boolean {
  if (!venue.googlePlaceId?.trim()) return false;
  const at = venue.googleRatingUpdatedAt?.getTime() ?? 0;
  return Date.now() - at > GOOGLE_RATING_TTL_MS;
}