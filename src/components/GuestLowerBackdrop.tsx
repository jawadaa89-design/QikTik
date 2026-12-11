"use client";

import { useVenueBrand, useVenueHeroSrc } from "@/components/VenueThemeProvider";

/** Dimmed venue photo tinted with the branding lower-background color. */
export function GuestLowerBackdrop({ className = "" }: { className?: string }) {
  const brand = useVenueBrand();
  const heroSrc = useVenueHeroSrc();
  const color = brand.lowerBackgroundColor || "#141414";
  const safeSrc = heroSrc.replace(/["\\]/g, "");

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
