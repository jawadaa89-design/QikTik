"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { PackageId } from "@/lib/features";
import {
  venueLinkLabelsForPackage,
  venuePublicUrls,
  type VenueLinkKey,
} from "@/lib/platform-auth";
import {
  downloadBlob,
  renderVenueSummaryPng,
} from "@/lib/venue-summary-image";
import { toAbsoluteUrl } from "@/lib/to-absolute-url";

export type VenueSummaryLabels = {
  exportSummary: string;
  exportSummaryBusy: string;
  exportSummaryError: string;
  exportSummaryDownload: string;
  exportSummaryClose: string;
  linkLabels: Partial<Record<VenueLinkKey, string>>;
};

type Props = {
  /** Fallback slug if live fetch fails */
  slug: string;
  /** Fallback name */
  venueName?: string;
  /** Fallback package */
  packageId?: PackageId;
  /** Fallback logo */
  logoUrl?: string | null;
  /** Resolve localized package name for whatever package is live right now */
  packageLabelFor: (id: PackageId) => string;
  labels: VenueSummaryLabels;
  className?: string;
};

type FeaturesPayload = {
  packageId?: PackageId;
};

type DashboardPayload = {
  venue?: { name?: string; currency?: string } | null;
  menuGuestUrl?: string;
  alertsBoardUrl?: string;
};

type BrandingPayload = {
  branding?: { logoUrl?: string | null };
  venue?: { name?: string; slug?: string; branding?: { logoUrl?: string | null } };
};

function withCacheBust(url: string): string {
  const raw = url.trim();
  if (!raw) return raw;
  const sep = raw.includes("?") ? "&" : "?";
  return `${raw}${sep}_t=${Date.now()}`;
}

/**
 * Builds a fresh PNG on every click from live APIs (package, logo, links, QR).
 * Opens a preview first; download is available from the preview.
 */
export function VenueSummaryExport({
  slug: fallbackSlug,
  venueName: fallbackName,
  packageId: fallbackPackageId = "menu_only",
  logoUrl: fallbackLogo,
  packageLabelFor,
  labels,
  className = "",
}: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("qiktik-venue-summary.png");
  const [previewBlob, setPreviewBlob] = useState<Blob | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const closePreview = useCallback(() => {
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setPreviewBlob(null);
  }, []);

  useEffect(() => {
    if (!previewUrl) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePreview();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [previewUrl, closePreview]);

  const onView = useCallback(async () => {
    setBusy(true);
    setError(null);
    try {
      const qs = fallbackSlug
        ? `?venue=${encodeURIComponent(fallbackSlug)}`
        : "";

      const [featuresRes, dashRes, brandRes] = await Promise.all([
        fetch(`/api/v1/features${qs}`, { cache: "no-store" }),
        fetch("/api/v1/admin/dashboard", { cache: "no-store" }),
        fetch("/api/v1/admin/venue/branding", { cache: "no-store" }),
      ]);

      const features = featuresRes.ok
        ? ((await featuresRes.json()) as FeaturesPayload)
        : null;
      const dash = dashRes.ok
        ? ((await dashRes.json()) as DashboardPayload)
        : null;
      const brand = brandRes.ok
        ? ((await brandRes.json()) as BrandingPayload)
        : null;

      const livePackageId: PackageId =
        features?.packageId ?? fallbackPackageId;
      const liveSlug =
        brand?.venue?.slug?.trim() || fallbackSlug;
      const liveName =
        brand?.venue?.name?.trim() ||
        dash?.venue?.name?.trim() ||
        fallbackName ||
        "Venue";
      const liveLogo =
        brand?.branding?.logoUrl ||
        brand?.venue?.branding?.logoUrl ||
        fallbackLogo ||
        "/logo.png";

      const urls = venuePublicUrls(liveSlug);
      const resolved: Record<VenueLinkKey, string> = {
        menu: dash?.menuGuestUrl?.trim() || toAbsoluteUrl(urls.menu),
        admin: toAbsoluteUrl(urls.admin),
        staffPickup:
          dash?.alertsBoardUrl?.trim() || toAbsoluteUrl(urls.staffPickup),
        alerts: dash?.alertsBoardUrl?.trim() || toAbsoluteUrl(urls.alerts),
        kitchen: toAbsoluteUrl(urls.kitchen),
        waiter: toAbsoluteUrl(urls.waiter),
      };

      const links = venueLinkLabelsForPackage(livePackageId).map(
        ({ key, label }) => ({
          label: labels.linkLabels[key] || label,
          url: resolved[key],
        })
      );

      const blob = await renderVenueSummaryPng({
        venueName: liveName,
        slug: liveSlug,
        packageLabel: packageLabelFor(livePackageId),
        logoUrl: withCacheBust(liveLogo),
        links,
      });

      const safe = (liveSlug || liveName || "venue")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 40);
      const stamp = new Date().toISOString().slice(0, 10);
      const name = `qiktik-${safe || "venue"}-summary-${stamp}.png`;

      setPreviewUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return URL.createObjectURL(blob);
      });
      setPreviewBlob(blob);
      setFileName(name);
    } catch (err) {
      console.error("[VenueSummaryExport]", err);
      setError(labels.exportSummaryError);
    } finally {
      setBusy(false);
    }
  }, [
    fallbackSlug,
    fallbackName,
    fallbackPackageId,
    fallbackLogo,
    packageLabelFor,
    labels,
  ]);

  function onDownload() {
    if (!previewBlob) return;
    downloadBlob(previewBlob, fileName);
  }

  return (
    <div className={className}>
      <button
        type="button"
        disabled={busy}
        onClick={() => void onView()}
        className="rounded-xl border border-brass/40 bg-brass/15 px-4 py-2.5 text-sm font-bold text-brass disabled:opacity-60"
      >
        {busy ? labels.exportSummaryBusy : labels.exportSummary}
      </button>
      {error ? (
        <p className="mt-2 text-xs font-semibold text-red-300/90">{error}</p>
      ) : null}

      {mounted && previewUrl
        ? createPortal(
            <div
              data-portal
              className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center"
            >
              <button
                type="button"
                aria-label={labels.exportSummaryClose}
                className="absolute inset-0 bg-black/75 backdrop-blur-sm"
                onClick={closePreview}
              />
              <div
                role="dialog"
                aria-modal="true"
                aria-label={labels.exportSummary}
                className="relative flex max-h-[min(92dvh,var(--app-height,100svh))] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#121816] sm:rounded-3xl"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
                  <p className="min-w-0 truncate text-sm font-semibold text-ink">
                    {labels.exportSummary}
                  </p>
                  <button
                    type="button"
                    onClick={closePreview}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-xl leading-none text-ink-soft"
                    aria-label={labels.exportSummaryClose}
                  >
                    ×
                  </button>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto bg-[#0a0d0b] p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={previewUrl}
                    alt=""
                    className="mx-auto h-auto w-full max-w-full rounded-xl border border-white/10"
                  />
                </div>

                <div className="flex flex-col gap-2 border-t border-white/10 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:flex-row">
                  <button
                    type="button"
                    onClick={onDownload}
                    className="flex-1 rounded-xl border border-brass/40 bg-brass px-4 py-3 text-sm font-bold text-[#0c100e]"
                  >
                    {labels.exportSummaryDownload}
                  </button>
                  <button
                    type="button"
                    onClick={closePreview}
                    className="flex-1 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-ink-soft"
                  >
                    {labels.exportSummaryClose}
                  </button>
                </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </div>
  );
}
