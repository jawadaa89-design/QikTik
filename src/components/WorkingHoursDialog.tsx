"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import type { WorkingDayHours } from "@/lib/working-hours";

export function WorkingHoursDialog({
  hours,
  onClose,
}: {
  hours: WorkingDayHours[];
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
        <ul className="mt-4 space-y-1">
          {hours.map((day) => (
            <li
              key={day.day}
              className="flex items-center justify-between gap-3 rounded-xl px-1 py-2"
            >
              <span className="flex min-w-0 items-center gap-2">
                <span
                  aria-hidden
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    day.open
                      ? "bg-[#c4a35a] text-[#0c100e]"
                      : "border border-white/20 text-transparent"
                  }`}
                >
                  ✓
                </span>
                <span className="truncate text-sm font-semibold">
                  {t(`weekdays.${day.day}`)}
                </span>
              </span>
              {day.open ? (
                <span dir="ltr" className="shrink-0 text-sm text-white/90">
                  {day.from}–{day.to}
                </span>
              ) : (
                <span className="shrink-0 text-sm text-white/45">
                  {t("hoursClosed")}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>,
    document.body
  );
}
