"use client";

import { useEffect, useRef, useState } from "react";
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
    fullName: string;
    phoneNumber: string;
    address: string;
    onFullNameChange: (value: string) => void;
    onPhoneNumberChange: (value: string) => void;
    onAddressChange: (value: string) => void;
    onDetailsOpenChange?: (open: boolean) => void;
    onMinimizedChange?: (minimized: boolean) => void;
    /** When set, the parent controls whether the order list is minimized. */
    minimized?: boolean;
  };
  /** Limits the panel while the menu is closed so View menu stays visible. */
  maxHeightPx?: number | null;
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
  maxHeightPx = null,
}: Props) {
  const t = useTranslations("menu");
  const tCommon = useTranslations("common");
  const [mounted, setMounted] = useState(false);
  const [detailsError, setDetailsError] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [internalMinimized, setInternalMinimized] = useState(false);
  const minimized = whatsappOrder?.minimized ?? internalMinimized;
  const onMinimizedChange = whatsappOrder?.onMinimizedChange;
  const setMinimized = (value: boolean | ((current: boolean) => boolean)) => {
    const next = typeof value === "function" ? value(minimized) : value;
    if (whatsappOrder?.minimized === undefined) setInternalMinimized(next);
    onMinimizedChange?.(next);
  };
  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const addressRef = useRef<HTMLInputElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (count <= 0) {
      setDetailsOpen(false);
      setDetailsError(false);
      setMinimized(false);
    }
  }, [count]);

  useEffect(() => {
    if (detailsOpen) nameRef.current?.focus();
  }, [detailsOpen]);

  const onDetailsOpenChange = whatsappOrder?.onDetailsOpenChange;
  useEffect(() => {
    onDetailsOpenChange?.(detailsOpen);
  }, [detailsOpen, onDetailsOpenChange]);

  useEffect(() => {
    if (whatsappOrder?.minimized === undefined) onMinimizedChange?.(minimized);
  }, [minimized, onMinimizedChange, whatsappOrder?.minimized]);

  const listMinimized = Boolean(whatsappOrder) && minimized;

  // The order panel is portaled outside the menu scroller, so wheel and touch
  // gestures on it would otherwise never scroll the menu behind it.
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !mounted || count <= 0) return;

    const menuScroller = () =>
      document.querySelector<HTMLElement>("[data-qiktik-scroll]") ??
      document.querySelector<HTMLElement>(".venue-theme");

    const canScroll = (el: HTMLElement, delta: number) => {
      const overflowY = getComputedStyle(el).overflowY;
      if (overflowY !== "auto" && overflowY !== "scroll") return false;
      if (el.scrollHeight <= el.clientHeight + 1) return false;
      if (delta < 0) return el.scrollTop > 0;
      if (delta > 0) return el.scrollTop + el.clientHeight < el.scrollHeight - 1;
      return false;
    };

    const nestedConsumes = (target: EventTarget | null, delta: number) => {
      let el = target instanceof Element ? target : null;
      while (el && el !== panel.parentElement) {
        if (el instanceof HTMLElement && canScroll(el, delta)) return true;
        el = el.parentElement;
      }
      return false;
    };

    const scrollMenu = (delta: number) => {
      const scroller = menuScroller();
      if (!scroller || delta === 0) return;
      if (scroller.scrollHeight > scroller.clientHeight + 1) {
        scroller.scrollTop += delta;
        return;
      }
      window.scrollBy(0, delta);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.deltaY === 0) return;
      const delta =
        event.deltaMode === 1
          ? event.deltaY * 16
          : event.deltaMode === 2
            ? event.deltaY * window.innerHeight
            : event.deltaY;
      if (nestedConsumes(event.target, delta)) return;
      scrollMenu(delta);
      event.preventDefault();
    };

    let lastTouchY: number | null = null;
    const onTouchStart = (event: TouchEvent) => {
      lastTouchY = event.touches.length === 1 ? event.touches[0].clientY : null;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (lastTouchY === null || event.touches.length !== 1) return;
      const y = event.touches[0].clientY;
      const delta = lastTouchY - y;
      lastTouchY = y;
      if (delta === 0 || nestedConsumes(event.target, delta)) return;
      scrollMenu(delta);
      if (event.cancelable) event.preventDefault();
    };
    const onTouchEnd = () => {
      lastTouchY = null;
    };

    panel.addEventListener("wheel", onWheel, { passive: false });
    panel.addEventListener("touchstart", onTouchStart, { passive: true });
    panel.addEventListener("touchmove", onTouchMove, { passive: false });
    panel.addEventListener("touchend", onTouchEnd, { passive: true });
    panel.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      panel.removeEventListener("wheel", onWheel);
      panel.removeEventListener("touchstart", onTouchStart);
      panel.removeEventListener("touchmove", onTouchMove);
      panel.removeEventListener("touchend", onTouchEnd);
      panel.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [mounted, count]);

  const fullName = whatsappOrder?.fullName.trim() || "";
  const phoneNumber = whatsappOrder?.phoneNumber.trim() || "";
  const phoneDigits = phoneNumber.replace(/\D/g, "");
  const phoneValid = phoneDigits.length >= 8 && phoneDigits.length <= 15;
  const address = whatsappOrder?.address.trim() || "";
  const detailsComplete = Boolean(fullName && phoneValid && address);

  if (count <= 0 || !mounted) return null;

  return createPortal(
    <div
      ref={panelRef}
      data-bill-estimate
      data-portal
      className="fixed inset-x-0 z-[180] max-h-[var(--app-height,100dvh)] overflow-y-auto border-t border-brass/25 bg-[#0c110f]/98 px-4 pt-3 shadow-[0_-12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md"
      style={{
        bottom: bottomOffsetPx,
        paddingBottom: "max(0.75rem, env(safe-area-inset-bottom, 0px))",
        ...(maxHeightPx != null ? { maxHeight: maxHeightPx } : {}),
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
          {whatsappOrder ? (
            <button
              type="button"
              onClick={() => setMinimized((value) => !value)}
              aria-expanded={!minimized}
              aria-label={minimized ? t("expandOrder") : t("minimizeOrder")}
              title={minimized ? t("expandOrder") : t("minimizeOrder")}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-ink-soft"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
                className={minimized ? "rotate-180" : ""}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          ) : null}
          <button
            type="button"
            onClick={onClear}
            className="shrink-0 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-bold text-ink-soft"
          >
            {t("clearCalculation")}
          </button>
        </div>

        {listMinimized ? null : (
        <ul
          className={`mt-2 min-h-0 space-y-1.5 overflow-y-auto overscroll-y-contain [-webkit-overflow-scrolling:touch] [touch-action:pan-y] ${
            whatsappOrder && detailsOpen
              ? "max-h-[min(22dvh,9rem)]"
              : "max-h-[min(38dvh,14rem)]"
          }`}
        >
          {lines.map((line) => (
            <li
              key={line.item.id}
              className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-1.5"
            >
              <span
                className={`min-w-0 text-xs font-medium text-ink ${
                  line.item.id.startsWith("noodle-builder:")
                    ? "whitespace-normal break-words"
                    : "truncate"
                }`}
              >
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
        )}
        {listMinimized ? null : whatsappOrder ? (
          whatsappOrder.href ? (
            <>
              {detailsOpen ? (
              <div className="mt-2.5 grid shrink-0 gap-2">
                <label className="block">
                  <span className="text-[11px] font-semibold text-ink-soft">
                    {t("whatsappFullName")} <span className="text-alert">*</span>
                  </span>
                  <input
                    ref={nameRef}
                    type="text"
                    value={whatsappOrder.fullName}
                    onChange={(e) => {
                      whatsappOrder.onFullNameChange(e.target.value);
                      if (detailsError) setDetailsError(false);
                    }}
                    autoComplete="name"
                    maxLength={80}
                    required
                    aria-invalid={detailsError && !fullName}
                    placeholder={t("whatsappFullNamePlaceholder")}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2 text-base text-ink outline-none placeholder:text-ink-soft/45 focus:border-brass/60"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-ink-soft">
                    {t("whatsappPhone")} <span className="text-alert">*</span>
                  </span>
                  <input
                    ref={phoneRef}
                    type="tel"
                    inputMode="tel"
                    value={whatsappOrder.phoneNumber}
                    onChange={(e) => {
                      whatsappOrder.onPhoneNumberChange(e.target.value);
                      if (detailsError) setDetailsError(false);
                    }}
                    autoComplete="tel"
                    maxLength={24}
                    required
                    dir="ltr"
                    aria-invalid={detailsError && !phoneValid}
                    placeholder={t("whatsappPhonePlaceholder")}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2 text-base text-ink outline-none placeholder:text-ink-soft/45 focus:border-brass/60 rtl:text-right"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-semibold text-ink-soft">
                    {t("whatsappAddress")} <span className="text-alert">*</span>
                  </span>
                  <input
                    ref={addressRef}
                    type="text"
                    value={whatsappOrder.address}
                    onChange={(e) => {
                      whatsappOrder.onAddressChange(e.target.value);
                      if (detailsError) setDetailsError(false);
                    }}
                    autoComplete="street-address"
                    maxLength={200}
                    required
                    aria-invalid={detailsError && !address}
                    placeholder={t("whatsappAddressPlaceholder")}
                    className="mt-1 w-full rounded-xl border border-white/15 bg-white/[0.05] px-3 py-2 text-base text-ink outline-none placeholder:text-ink-soft/45 focus:border-brass/60"
                  />
                </label>
              </div>
              ) : null}
              {detailsOpen && detailsError ? (
                <p role="alert" className="mt-1.5 shrink-0 text-xs font-semibold text-alert">
                  {t("whatsappDetailsRequired")}
                </p>
              ) : null}
              {!detailsOpen ? (
                <button
                  type="button"
                  onClick={() => setDetailsOpen(true)}
                  className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 text-base font-bold text-[#0c100e] shadow-[0_8px_24px_rgba(37,211,102,0.28)]"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.39-1.41a9.9 9.9 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2Zm5.77 13.95c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.57.17.29.74 1.22 1.59 1.98 1.1.97 2.02 1.28 2.31 1.42.29.14.45.12.62-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.37Z" />
                  </svg>
                  {t("placeOrder")}
                </button>
              ) : (
              <a
                href={whatsappOrder.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  if (detailsComplete) return;
                  e.preventDefault();
                  setDetailsError(true);
                  if (!fullName) nameRef.current?.focus();
                  else if (!phoneValid) phoneRef.current?.focus();
                  else addressRef.current?.focus();
                }}
                className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 text-base font-bold text-[#0c100e] shadow-[0_8px_24px_rgba(37,211,102,0.28)]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.33 4.94L2 22l5.39-1.41a9.9 9.9 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2Zm5.77 13.95c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.57.17.29.74 1.22 1.59 1.98 1.1.97 2.02 1.28 2.31 1.42.29.14.45.12.62-.07.17-.2.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.7-.17 1.37Z" />
                </svg>
                {t("placeOrder")}
              </a>
              )}
              {detailsOpen ? (
              <p className="mt-1.5 shrink-0 text-[10px] font-semibold text-brass">
                {t("whatsappOrderHint")}
              </p>
              ) : null}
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
