import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { after } from "next/server";
import { headers } from "next/headers";
import {
  googlePlacesConfigured,
  googleRatingRefreshNeeded,
  refreshVenueGoogleRating,
} from "@/lib/google-rating";
import { VenueProvider } from "@/components/VenueProvider";
import { VenueThemeProvider } from "@/components/VenueThemeProvider";
import type { Locale } from "@/i18n/config";
import { venueSlugFromCookies } from "@/lib/venue-cookie.server";
import { DEFAULT_VENUE_SLUG } from "@/lib/venue-config";
import { resolveVenue } from "@/lib/venue";
import { brandFromVenue } from "@/lib/venue-brand";
import { MobilePullToRefresh } from "@/components/MobilePullToRefresh";
import { PoweredByQikTik } from "@/components/PoweredByQikTik";
import { GuestBootQueryCleanup } from "@/components/GuestBootQueryCleanup";
import { VENUE_SLUG_HEADER } from "@/lib/venue-paths";

export async function GuestVenueShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  setRequestLocale(locale);
  const messages = await getMessages();
  const headerSlug = (await headers()).get(VENUE_SLUG_HEADER)?.trim();
  const venueSlug =
    headerSlug || (await venueSlugFromCookies()) || DEFAULT_VENUE_SLUG;
  const venue = await resolveVenue({ slug: venueSlug });
  const brand = brandFromVenue(venue);

  if (venue && googlePlacesConfigured() && googleRatingRefreshNeeded(venue)) {
    after(() => refreshVenueGoogleRating(venue).catch(() => null));
  }

  return (
    <VenueProvider
      venueSlug={venueSlug}
      venueName={venue?.name ?? "Restaurant"}
    >
      <VenueThemeProvider brand={brand}>
        <GuestBootQueryCleanup />
        <MobilePullToRefresh />
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Scroll the page body above the footer so links never sit under Powered By */}
          <div
            data-qiktik-scroll
            className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto"
          >
            <NextIntlClientProvider messages={messages}>
              {children}
            </NextIntlClientProvider>
          </div>
          <PoweredByQikTik className="shrink-0 py-2" />
        </div>
      </VenueThemeProvider>
    </VenueProvider>
  );
}
