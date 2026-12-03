import { NextRequest } from "next/server";
import { apiError } from "@/lib/validation";
import {
  googlePlacesConfigured,
  refreshVenueGoogleRating,
} from "@/lib/google-rating";
import { brandFromVenue } from "@/lib/venue-brand";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * POST /api/v1/admin/venue/google-rating
 * Pull the live Google rating for this venue (looks up the Place ID by venue
 * name when none is saved yet) and store it.
 */
export async function POST(req: NextRequest) {
  const { requireStaffVenue } = await import("@/lib/staff-auth");
  const resolved = await requireStaffVenue(req);
  if ("error" in resolved) return resolved.error;
  const venue = resolved.venue;

  if (!googlePlacesConfigured()) {
    return apiError(
      "GOOGLE_NOT_CONFIGURED",
      "Google Places is not configured on the server (GOOGLE_PLACES_API_KEY).",
      503
    );
  }

  const found = await refreshVenueGoogleRating({
    id: venue.id,
    name: venue.name,
    googleUrl: venue.googleUrl,
    googlePlaceId: venue.googlePlaceId,
    latitude: venue.latitude,
    longitude: venue.longitude,
  });
  if (!found) {
    return apiError(
      "GOOGLE_NOT_FOUND",
      "Could not find this place on Google. Check the Place ID.",
      404
    );
  }

  const updated = await prisma.venue.findUnique({ where: { id: venue.id } });
  return Response.json({
    ok: true,
    place: { name: found.name, address: found.address },
    branding: brandFromVenue(updated),
  });
}
