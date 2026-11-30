"use client";

import { useTranslations } from "next-intl";
import { formatPrice } from "@/lib/utils";
import type { BillEstimateLine } from "@/hooks/useBillEstimate";

type Props = {
  lines: BillEstimateLine[];
  total: number;
  count: number;
  onClear: () => void;
  onSetQuantity: (itemId: string, quantity: number) => void;
  /** Extra bottom offset when another fixed footer sits below (e.g. call waiter). */
  bottomOffsetClassName?: string;
};

/** Sticky guest bill estimate — selected menu items + running total + clear all. */
export function BillEstimateBar({
  lines,
  total,
  count,
  onClear,
  onSetQuantity,
  bottomOffsetClassName = "bottom-0",
}: Props) {
  const t = useTranslations("menu");
  const tCommon = useTranslations("common");

  if (count <= 0) return null;

  return (
    <div
      data-bill-estimate
      data-portal
      className={`fixed inset-x-0 z-40 border-t border-brass/25 bg-[#0c110f]/96 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md ${bottomOffsetClassName}`}
    >
      <div className="mx-auto flex w-full max-w-lg flex-col">
        <div className="flex shrink-0 items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-brass/80">
              {t("estimatedBill")}
            </p>
            <p className="font-display text-xl font-semibold text-brass">
              {formatPrice(total)}
              <span className="ms-2 text-sm font-medium text-ink-soft/55">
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
          className="mt-2 max-h-[min(40vh,16rem)] min-h-0 space-y-1.5 overflow-y-auto overscroll-y-contain [-webkit-overflow-scrolling:touch] [touch-action:pan-y]"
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
        <p className="mt-1.5 shrink-0 text-[10px] text-ink-soft/40">
          {t("calculationHint")}
        </p>
        <span className="sr-only">{tCommon("total")}</span>
      </div>
    </div>
  );
}
