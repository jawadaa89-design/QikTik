"use client";

import { useLocale, useTranslations } from "next-intl";
import { useVenueBrand } from "@/components/VenueThemeProvider";
import { googleReviewsHref } from "@/lib/venue-brand";

function StarIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      aria-hidden
      className="shrink-0"
      fill="currentColor"
    >
      <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6L2.5 9.4l6.6-.8L12 2.5z" />
    </svg>
  );
}

/**
 * Google reviews chip for the guest home — renders only when the venue has a
 * rating. Taps through to the venue's Google page.
 */
export function GoogleRatingBadge({ className = "" }: { className?: string }) {
  const brand = useVenueBrand();
  const t = useTranslations("googleRating");
  const locale = useLocale();

  // Rule: the rating shows only when a Google link is set in branding.
  const googleUrl = brand.googleUrl?.trim() || "";
  if (!googleUrl) return null;
  const rating = brand.googleRating;
  if (rating == null || rating <= 0) return null;

  const ratingText = rating.toFixed(1);
  const count = brand.googleReviewCount;
  const countText =
    count != null && count > 0
      ? t("reviews", { count: count.toLocaleString(locale) })
      : null;
  const href = googleReviewsHref(brand);

  const content = (
    <>
      <span className="inline-flex items-center gap-1 font-semibold text-brass">
        <StarIcon />
        <span dir="ltr">{ratingText}</span>
      </span>
      {countText ? (
        <span className="text-ink-soft/70">{countText}</span>
      ) : null}
    </>
  );

  const base = `inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-xs backdrop-blur-sm ${className}`;
  const aria = t("aria", { rating: ratingText });

  return href ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={aria}
      className={`${base} transition hover:bg-white/10`}
    >
      {content}
    </a>
  ) : (
    <span aria-label={aria} className={base}>
      {content}
    </span>
  );
}
