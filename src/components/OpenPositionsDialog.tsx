"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";

function displaySrc(src: string) {
  if (/^https:\/\/[^/]+\.blob\.vercel-storage\.com\//i.test(src)) {
    return `/_next/image?url=${encodeURIComponent(src)}&w=1920&q=85`;
  }
  return src;
}

export function OpenPositionsDialog({
  imageUrl,
  onClose,
}: {
  imageUrl: string | null;
  onClose: () => void;
}) {
  const t = useTranslations("common");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  if (!mounted) return null;

  return createPortal(
    <div
      data-portal
      role="dialog"
      aria-modal="true"
      aria-label={t("openPositions")}
      className="fixed inset-0 z-[220] flex flex-col bg-black/85"
      onClick={onClose}
    >
      <div className="flex shrink-0 items-center justify-between gap-3 px-4 pb-2 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <p className="text-base font-semibold text-white">{t("openPositions")}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label={t("close")}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/60 text-2xl leading-none text-white"
        >
          ×
        </button>
      </div>
      <div
        className="min-h-0 flex-1 overflow-y-auto px-3 pb-[max(1rem,env(safe-area-inset-bottom))]"
        onClick={(event) => event.stopPropagation()}
      >
        {imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={displaySrc(imageUrl)}
            alt={t("openPositions")}
            className="mx-auto h-auto w-full max-w-3xl rounded-2xl object-contain"
          />
        ) : (
          <p className="px-4 py-16 text-center text-sm text-white/75">
            {t("openPositionsMissing")}
          </p>
        )}
      </div>
    </div>,
    document.body
  );
}
