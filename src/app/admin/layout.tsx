import "../globals.css";
import { FeaturesProvider } from "@/components/FeaturesProvider";
import { StaffAuthGate } from "@/components/StaffAuthGate";
import { VenueProvider } from "@/components/VenueProvider";
import { VenueThemeProvider } from "@/components/VenueThemeProvider";
import type { Metadata } from "next";
import { resolveVenue } from "@/lib/venue";
import {
  brandFromVenue,
  venueHomeIconSrc,
  venueIconsMetadata,
  venueLogoSrc,
  venueStaffHomeScreenName,
} from "@/lib/venue-brand";
import { VenueFaviconLinks } from "@/components/VenueFaviconLinks";
import { PoweredByQikTik } from "@/components/PoweredByQikTik";
import { venueSlugForLayout } from "@/lib/venue-request.server";

/** Per-request venue from /r/{slug}/… header — avoid shared-cookie bleed across tabs. */
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const venueSlug = await venueSlugForLayout();
  const venue = await resolveVenue({ slug: venueSlug });
  const brand = brandFromVenue(venue);
  const name = venue?.name?.trim() || "Restaurant";
  const homeName = venueStaffHomeScreenName(name, "admin");
  const manifestHref = `/api/v1/manifest?venue=${encodeURIComponent(venueSlug)}&start=admin`;
  return {
    title: `${name} · Admin`,
    applicationName: homeName,
    manifest: manifestHref,
    appleWebApp: {
      capable: true,
      title: homeName,
      statusBarStyle: "black-translucent",
    },
    icons: venueIconsMetadata(venueLogoSrc(brand), venueSlug),
    other: {
      "mobile-web-app-capable": "yes",
      "apple-mobile-web-app-capable": "yes",
      "apple-mobile-web-app-title": homeName,
    },
  };
}

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const venueSlug = await venueSlugForLayout();
  const venue = await resolveVenue({ slug: venueSlug });
  const brand = brandFromVenue(venue);
  const logoHref = venueLogoSrc(brand);
  const homeName = venueStaffHomeScreenName(venue?.name, "admin");
  const manifestHref = `/api/v1/manifest?venue=${encodeURIComponent(venueSlug)}&start=admin`;

  return (
    <html lang="ar" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content={homeName} />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="application-name" content={homeName} />
        <VenueFaviconLinks
          href={logoHref}
          appleHref={venueHomeIconSrc(venueSlug, logoHref)}
        />
        <link rel="manifest" href={manifestHref} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,500;9..144,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <VenueProvider
          venueSlug={venueSlug}
          venueName={venue?.name ?? "Restaurant"}
        >
          <VenueThemeProvider brand={brand}>
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="min-h-0 flex-1">
                <FeaturesProvider fetchOnMount venueSlug={venueSlug}>
                  <StaffAuthGate>{children}</StaffAuthGate>
                </FeaturesProvider>
              </div>
              <PoweredByQikTik className="shrink-0 py-2" />
            </div>
          </VenueThemeProvider>
        </VenueProvider>
      </body>
    </html>
  );
}
