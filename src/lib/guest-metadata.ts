import type { Metadata } from "next";
import { headers } from "next/headers";
import { resolveVenue } from "@/lib/venue";
import {
  brandFromVenue,
  venueHomeScreenName,
  venueIconsMetadata,
  venueLogoSrc,
} from "@/lib/venue-brand";
import { DEFAULT_VENUE_SLUG } from "@/lib/venue-config";
import { venueSlugFromCookies } from "@/lib/venue-cookie.server";
import { VENUE_SLUG_HEADER } from "@/lib/venue-paths";

/** Restaurant for the current guest request: URL slug, then cookie, then demo. */
export async function guestVenueSlug(): Promise<string> {
  const headerSlug = (await headers()).get(VENUE_SLUG_HEADER)?.trim();
  return headerSlug || (await venueSlugFromCookies()) || DEFAULT_VENUE_SLUG;
}

/**
 * Title, icons, and manifest for guest pages. The scan loading screen shares it
 * because iPhone takes the Add to Home Screen icon from the first page it loads.
 */
export async function guestVenueMetadata(locale: string): Promise<Metadata> {
  const venueSlug = await guestVenueSlug();
  const venue = await resolveVenue({ slug: venueSlug });
  const name = venue?.name?.trim() || "Restaurant";
  const homeName = venueHomeScreenName(name);
  return {
    title: name,
    applicationName: homeName,
    manifest: `/api/v1/manifest?venue=${encodeURIComponent(venueSlug)}&locale=${encodeURIComponent(locale)}`,
    appleWebApp: {
      capable: true,
      title: homeName,
      statusBarStyle: "black-translucent",
    },
    icons: venueIconsMetadata(venueLogoSrc(brandFromVenue(venue)), venueSlug),
    other: {
      "mobile-web-app-capable": "yes",
      "apple-mobile-web-app-capable": "yes",
      "apple-mobile-web-app-title": homeName,
    },
  };
}
