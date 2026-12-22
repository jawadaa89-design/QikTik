"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";

export function WorkingHoursDialog({
  hours,
  onClose,
}: {
  hours: string;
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
      className="fixed inset-0 z-[220] flex items-end justify-center bg-black/60 p-4 sm:items-center"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="working-hours-title"
        className="max-h-[min(32rem,85vh)] w-full max-w-sm overflow-y-auto rounded-2xl border border-white/15 bg-[#141a17] p-5 text-[#f2efe8] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
              className="shrink-0"
            >
              <circle cx="12" cy="12" r="9" stroke="#E4C57A" strokeWidth="1.8" />
              <path
                d="M12 7v5l3.2 2"
                stroke="#E4C57A"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h2 id="working-hours-title" className="text-lg font-semibold">
              {t("workingHours")}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("close")}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-xl leading-none text-white"
          >
            ×
          </button>
        </div>
        <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-white/90">
          {hours}
        </p>
      </div>
    </div>,
    document.body
  );
}
