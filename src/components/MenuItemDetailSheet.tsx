"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLocale, useTranslations } from "next-intl";
import { isRtl, type Locale } from "@/i18n/config";
import { cn, formatPrice } from "@/lib/utils";
import type { MenuItem } from "@/lib/demo-data";

type Props = {
  item: MenuItem;
  /** Other items in the same category, in menu order. */
  siblings?: MenuItem[];
  onItemChange?: (item: MenuItem) => void;
  onClose: () => void;
  /** When set, show add/remove for the guest bill estimate. */
  calculationSelected?: boolean;
  isCalculationSelected?: (item: MenuItem) => boolean;
  onToggleCalculation?: (item: MenuItem) => void;
  /** WhatsApp ordering uses “Add to order” instead of “Add to bill”. */
  orderMode?: boolean;
};

const SWIPE_PX = 56;

/** View-only item detail — large photo, full description, allergens, extras. */
export function MenuItemDetailSheet({
  item,
  siblings,
  onItemChange,
  onClose,
  calculationSelected = false,
  isCalculationSelected,
  onToggleCalculation,
  orderMode = false,
}: Props) {
  const t = useTranslations("menu");
  const tCommon = useTranslations("common");
  const locale = useLocale() as Locale;
  const rtl = isRtl(locale);
  const items = useMemo(() => {
    const list = siblings?.length ? siblings : [item];
    return list.some((entry) => entry.id === item.id) ? list : [item, ...list];
  }, [item, siblings]);
  const [currentId, setCurrentId] = useState(item.id);
  const current = items.find((entry) => entry.id === currentId) ?? item;
  const index = Math.max(
    0,
    items.findIndex((entry) => entry.id === current.id)
  );
  const additionals = current.additionals ?? [];
  const selected = isCalculationSelected
    ? isCalculationSelected(current)
    : calculationSelected;
  const canBrowse = items.length > 1;
  const [mounted, setMounted] = useState(false);
  const [dragX, setDragX] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const gesture = useRef<{
    x: number;
    y: number;
    axis: "x" | "y" | null;
  } | null>(null);

  useEffect(() => {
    setCurrentId(item.id);
  }, [item.id]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
    setDragX(0);
  }, [current.id]);

  function showItem(next: MenuItem) {
    if (next.id === current.id) return;
    setCurrentId(next.id);
    onItemChange?.(next);
  }

  function step(delta: number) {
    const next = items[index + delta];
    if (next) showItem(next);
  }

  function stepBySwipe(dx: number) {
    const forward = rtl ? dx > 0 : dx < 0;
    step(forward ? 1 : -1);
  }

  useEffect(() => {
    setMounted(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (!canBrowse) return;
      if (e.key === "ArrowLeft") step(rtl ? 1 : -1);
      if (e.key === "ArrowRight") step(rtl ? -1 : 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
    // step closes over the current index; rebind when the shown item changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, canBrowse, rtl, index, items]);

  if (!mounted) return null;

  const previous = items[index - 1];
  const next = items[index + 1];

  return createPortal(
    <div
      data-portal
      className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center"
    >
      <button
        type="button"
        aria-label={tCommon("close")}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-item-detail-title"
        className="relative flex max-h-[min(92dvh,var(--app-height,100svh))] w-full max-w-md flex-col overflow-hidden animate-rise rounded-t-3xl border border-white/10 bg-[#121816] sm:rounded-3xl"
        style={{
          touchAction: "pan-y",
          transform: dragX ? `translateX(${dragX}px)` : undefined,
          transition: dragX ? "none" : "transform 180ms ease",
        }}
        onPointerDown={(e) => {
          if (!canBrowse) return;
          if (e.pointerType === "mouse" && e.button !== 0) return;
          if (
            e.target instanceof Element &&
            e.target.closest("button, a, input, textarea")
          ) {
            return;
          }
          gesture.current = { x: e.clientX, y: e.clientY, axis: null };
        }}
        onPointerMove={(e) => {
          const start = gesture.current;
          if (!start) return;
          const dx = e.clientX - start.x;
          const dy = e.clientY - start.y;
          if (!start.axis) {
            if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
            start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
            if (start.axis === "x") {
              e.currentTarget.setPointerCapture(e.pointerId);
            }
          }
          if (start.axis !== "x") return;
          const atStart = index === 0 && (rtl ? dx < 0 : dx > 0);
          const atEnd = index === items.length - 1 && (rtl ? dx > 0 : dx < 0);
          const resisted = atStart || atEnd ? dx * 0.28 : dx;
          setDragX(Math.max(-72, Math.min(72, resisted)));
        }}
        onPointerUp={(e) => {
          const start = gesture.current;
          gesture.current = null;
          if (!start || start.axis !== "x") {
            setDragX(0);
            return;
          }
          const dx = e.clientX - start.x;
          setDragX(0);
          if (Math.abs(dx) >= SWIPE_PX) stepBySwipe(dx);
        }}
        onPointerCancel={() => {
          gesture.current = null;
          setDragX(0);
        }}
      >
        {/* Sticky close — always above photo / safe area */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          {canBrowse ? (
            <span
              dir="ltr"
              className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-xs font-semibold text-white/85 backdrop-blur-md"
            >
              {index + 1} / {items.length}
            </span>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-2xl leading-none text-white shadow-lg backdrop-blur-md"
            aria-label={tCommon("close")}
          >
            ×
          </button>
        </div>

        {canBrowse ? (
          <>
            <button
              type="button"
              aria-label={t("previousItem")}
              disabled={!previous}
              onClick={() => previous && showItem(previous)}
              className="absolute start-2 top-[min(28vw,7.5rem)] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-xl text-white shadow-lg backdrop-blur-md disabled:opacity-30 sm:top-[7.5rem]"
            >
              {rtl ? "›" : "‹"}
            </button>
            <button
              type="button"
              aria-label={t("nextItem")}
              disabled={!next}
              onClick={() => next && showItem(next)}
              className="absolute end-2 top-[min(28vw,7.5rem)] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-xl text-white shadow-lg backdrop-blur-md disabled:opacity-30 sm:top-[7.5rem]"
            >
              {rtl ? "‹" : "›"}
            </button>
          </>
        ) : null}

        <div
          ref={scrollRef}
          className="min-h-0 flex-1 overflow-y-auto pb-[max(1.25rem,env(safe-area-inset-bottom))]"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a2420]">
            {current.imageUrl ? (
              <Image
                src={current.imageUrl}
                alt=""
                fill
                sizes="(max-width: 448px) 100vw, 448px"
                className={cn("object-cover", !current.available && "grayscale")}
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="font-display text-6xl font-semibold text-brass/50">
                  {current.name.trim().charAt(0)}
                </span>
              </div>
            )}
            {!current.available ? (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-8">
                <span className="rounded-lg border border-alert/40 bg-alert/20 px-2.5 py-1 text-xs font-bold text-alert">
                  {t("soldOut")}
                </span>
              </div>
            ) : null}
          </div>

          <div className="px-5 pt-4">
            <div className="flex items-start justify-between gap-3">
              <h2
                id="menu-item-detail-title"
                className={cn(
                  "font-display text-2xl font-semibold leading-tight text-ink",
                  !current.available && "text-ink-soft/70"
                )}
              >
                {current.name}
              </h2>
              <span
                className={cn(
                  "shrink-0 font-display text-xl font-semibold",
                  current.available ? "text-brass" : "text-ink-soft/40"
                )}
              >
                {formatPrice(current.price)}
              </span>
            </div>

            {current.description ? (
              <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">
                {current.description}
              </p>
            ) : null}

            {current.allergens.length > 0 ? (
              <p className="mt-3 text-xs uppercase tracking-wide text-ink-soft/45">
                {t("allergens")}: {current.allergens.join(", ")}
              </p>
            ) : null}

            {additionals.length > 0 ? (
              <div className="mt-5">
                <p className="text-sm font-semibold text-ink-soft">{t("extras")}</p>
                <ul className="mt-2 space-y-2">
                  {additionals.map((extra) => (
                    <li
                      key={extra.id}
                      className="guest-panel flex items-center justify-between gap-3 rounded-2xl px-3 py-2.5"
                    >
                      <span className="min-w-0 text-sm font-medium text-ink">
                        {extra.name}
                      </span>
                      <span className="shrink-0 text-sm font-semibold text-brass">
                        +{formatPrice(extra.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {current.available && onToggleCalculation ? (
              <button
                type="button"
                onClick={() => onToggleCalculation(current)}
                className={`mt-6 w-full rounded-2xl px-4 py-3 text-sm font-bold transition ${
                  selected
                    ? "border border-white/15 bg-white/[0.06] text-ink-soft"
                    : "border border-brass/40 bg-brass/15 text-brass"
                }`}
              >
                {selected
                  ? t("removeFromCalculation")
                  : orderMode
                    ? t("addToOrder")
                    : t("addToCalculation")}
              </button>
            ) : null}

            <button
              type="button"
              onClick={onClose}
              className={`w-full rounded-2xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-ink-soft ${
                current.available && onToggleCalculation ? "mt-2" : "mt-6"
              }`}
            >
              {tCommon("close")}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
