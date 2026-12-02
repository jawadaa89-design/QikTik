import { NextRequest, NextResponse } from "next/server";
import { homeScreenIconPng, loadLogoBytes } from "@/lib/home-screen-icon";
import { resolveVenueFromRequest } from "@/lib/venue";
import { brandFromVenue, venueLogoSrc } from "@/lib/venue-brand";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * GET /api/v1/home-icon?venue={slug}&v={logoUrl}
 * Opaque PNG for Add to Home Screen. `v` only busts the phone's icon cache.
 */
export async function GET(req: NextRequest) {
  const venue = await resolveVenueFromRequest(req);
  const logo = venueLogoSrc(brandFromVenue(venue));

  try {
    const png = await homeScreenIconPng(await loadLogoBytes(logo));
    return new NextResponse(new Uint8Array(png), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=86400, immutable",
      },
    });
  } catch {
    const png = await homeScreenIconPng(
      Buffer.from(
        `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><rect width="512" height="512" fill="#000"/></svg>`
      )
    );
    return new NextResponse(new Uint8Array(png), {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": "public, max-age=300",
      },
    });
  }
}
