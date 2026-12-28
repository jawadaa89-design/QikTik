import { guestVenueSlug } from "@/lib/guest-metadata";
import "../globals.css";

export const dynamic = "force-dynamic";

export default async function BootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const venueSlug = await guestVenueSlug();
  return (
    <html lang="ar" dir="rtl">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        {/* In the first HTML chunk, ahead of the streamed metadata that waits on the database. */}
        <link
          rel="apple-touch-icon"
          href={`/api/v1/home-icon?venue=${encodeURIComponent(venueSlug)}`}
        />
      </head>
      <body style={{ margin: 0, background: "#0c110f" }}>{children}</body>
    </html>
  );
}
