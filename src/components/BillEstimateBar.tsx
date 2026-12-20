"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { formatPrice } from "@/lib/utils";
import type { BillEstimateLine } from "@/hooks/useBillEstimate";

type Props = {
  lines: BillEstimateLine[];
  total: number;
  count: number;
  onClear: () => void;
  onSetQuantity: (itemId: string, quantity: number) => void;
  /** Extra bottom offset in px when another fixed footer sits below (e.g. call waiter). */
  bottomOffsetPx?: number;
  /** WhatsApp delivery order: summary + Place order link that opens the chat. */
  whatsappOrder?: {
    href: string | null;
  };
};

/** Sticky guest bill estimate — selected menu items + running total + clear all. */
export function BillEstimateBar({
  lines,
  total,
  count,
  onClear,
  onSetQuantity,
  bottomOffsetPx = 0,
  whatsappOrder,
}: Props) {
  const t = useTranslations("menu");
  const tCommon = useTranslations("common");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (count <= 0 || !mounted) return null;

  return createPortal(
    <div
      data-bill-estimate
      data-portal
      className="fixed inset-x-0 z-[180] border-t border-brass/25 bg-[#0c110f]/98 px-4 pt-3 shadow-[0_-12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
      style={{
        bottom: bottomOffsetPx,
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))",
      }}
    >
      <div className="mx-auto flex w-full max-w-lg flex-col">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <div className="min-w-0 flex-1 rounded-2xl border border-brass/50 bg-brass px-3.5 py-2.5 shadow-[0_8px_24px_rgba(196,163,90,0.35)]">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#0c100e]/75">
              {whatsappOrder ? t("orderSummary") : t("estimatedBill")}
            </p>
            <p className="font-display text-xl font-bold text-[#0c100e]">
              {formatPrice(total)}
              <span className="ms-2 text-sm font-medium text-[#0c100e]/75">
                · {t("calculationCount", { count })}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="shrink-0 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-bold text-ink-soft"
          >
            {t("clearCalculation")}
          </button>
        </div>

        <ul
          className="mt-2 max-h-[min(38dvh,14rem)] min-h-0 space-y-1.5 overflow-y-auto overscroll-y-contain [-webkit-overflow-scrolling:touch] [touch-action:pan-y]"
          onWheel={(e) => e.stopPropagation()}
          onTouchMove={(e) => e.stopPropagation()}
        >
          {lines.map((line) => (
            <li
              key={line.item.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-1.5"
            >
              <span className="min-w-0 truncate text-xs font-medium text-ink">
                {line.item.name}
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  aria-label="-"
                  onClick={() => onSetQuantity(line.item.id, line.quantity - 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 text-sm font-bold text-ink-soft"
                >
                  −
                </button>
                <span className="w-5 text-center text-xs font-semibold text-ink">
                  {line.quantity}
                </span>
                <button
                  type="button"
                  aria-label="+"
                  onClick={() => onSetQuantity(line.item.id, line.quantity + 1)}
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 text-sm font-bold text-ink-soft"
                >
                  +
                </button>
                <span className="ms-1 w-14 text-end text-xs font-semibold text-brass">
                  {formatPrice(parseFloat(line.item.price) * line.quantity)}
                </span>
              </div>
            </li>
          ))}
        </ul>
        {whatsappOrder ? (
          whatsappOrder.href ? (
            <>
              <a
                href={whatsappOrder.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 text-base font-bold text-[#0c100e] shadow-[0_8px_24px_rgba(37,211,102,0.28)]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.39-1.41a9.9 9.9 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2Zm5.77 13.95c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.57.17.29.74 1.22 1.59 1.98 1.1.97 2.02 1.28 2.31 1.42.29.14.45.12.62-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.37Z" />
                </svg>
                {t("placeOrder")}
              </a>
              <p className="mt-1.5 shrink-0 text-[10px] font-semibold text-brass">
                {t("whatsappOrderHint")}
              </p>
            </>
          ) : (
            <p className="mt-2 shrink-0 text-xs font-semibold text-alert">
              {t("whatsappMissingNumber")}
            </p>
          )
        ) : (
          <p className="mt-1.5 shrink-0 text-[10px] font-semibold text-brass">
            {t("calculationHint")}
          </p>
        )}
        <span className="sr-only">{tCommon("total")}</span>
      </div>
    </div>,
    document.body
  );
}
