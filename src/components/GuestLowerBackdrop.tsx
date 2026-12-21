"use client";

import {
  useVenueBrand,
  useVenueLowerBackgroundSrc,
} from "@/components/VenueThemeProvider";

/** Dimmed lower-area photo tinted with the branding lower-background color. */
export function GuestLowerBackdrop({ className = "" }: { className?: string }) {
  const brand = useVenueBrand();
  const lowerSrc = useVenueLowerBackgroundSrc();
  const color = brand.lowerBackgroundColor || "#141414";
  // Load Vercel Blob photos through the app's image optimizer. Browsers can
  // fail to fetch the Blob host directly, which left the lower photo unchanged.
  const displaySrc = /^https:\/\/[^/]+\.blob\.vercel-storage\.com\//i.test(lowerSrc)
    ? `/_next/image?url=${encodeURIComponent(lowerSrc)}&w=1920&q=75`
    : lowerSrc;
  const safeSrc = displaySrc.replace(/["\\]/g, "");

  return (
    <div
      aria-hidden
      data-guest-backdrop
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url("${safeSrc}")`,
          filter: "brightness(0.34)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{ backgroundColor: color, opacity: 0.58 }}
      />
    </div>
  );
}

/** Guest pages whose boxes sit on the dimmed photo. */
export const guestLowerPageClass =
  "relative isolate [&>*:not([data-guest-backdrop]):not(.fixed):not(.sticky)]:relative [&>*:not([data-guest-backdrop]):not(.fixed):not(.sticky)]:z-10";
