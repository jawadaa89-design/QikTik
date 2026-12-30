"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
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
const SWIPE_VELOCITY = 0.45;
const SLIDE_MS = 280;

type SlideProps = {
  item: MenuItem;
  active: boolean;
  selected: boolean;
  orderMode: boolean;
  fill?: boolean;
  onToggleCalculation?: (item: MenuItem) => void;
  onClose: () => void;
};

function ItemSlide({
  item,
  active,
  selected,
  orderMode,
  fill = false,
  onToggleCalculation,
  onClose,
}: SlideProps) {
  const t = useTranslations("menu");
  const tCommon = useTranslations("common");
  const additionals = item.additionals ?? [];

  return (
    <div className={cn("flex flex-col select-none", fill ? "h-full" : "")}>
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-[#1a2420]">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt=""
            fill
            sizes="(max-width: 448px) 100vw, 448px"
            className={cn("object-cover", !item.available && "grayscale")}
            priority={active}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-6xl font-semibold text-brass/50">
              {item.name.trim().charAt(0)}
            </span>
          </div>
        )}
        {!item.available ? (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-4 pb-3 pt-8">
            <span className="rounded-lg border border-alert/40 bg-alert/20 px-2.5 py-1 text-xs font-bold text-alert">
              {t("soldOut")}
            </span>
          </div>
        ) : null}
      </div>

      <div
        className={cn(
          "px-5 pt-4",
          fill &&
            "min-h-0 flex-1 overflow-y-auto overscroll-y-contain [touch-action:pan-y]"
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <h2
            id={active ? "menu-item-detail-title" : undefined}
            className={cn(
              "font-display text-2xl font-semibold leading-tight text-ink",
              !item.available && "text-ink-soft/70"
            )}
          >
            {item.name}
          </h2>
          <span
            className={cn(
              "shrink-0 font-display text-xl font-semibold",
              item.available ? "text-brass" : "text-ink-soft/40"
            )}
          >
            {formatPrice(item.price)}
          </span>
        </div>

        {item.description ? (
          <p className="mt-3 text-sm leading-relaxed text-ink-soft/75">
            {item.description}
          </p>
        ) : null}

        {item.allergens.length > 0 ? (
          <p className="mt-3 text-xs uppercase tracking-wide text-ink-soft/45">
            {t("allergens")}: {item.allergens.join(", ")}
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
      </div>

      <div className="shrink-0 px-5 pb-5">
        {item.available && onToggleCalculation ? (
          <button
            type="button"
            onClick={() => onToggleCalculation(item)}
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
            item.available && onToggleCalculation ? "mt-2" : "mt-6"
          }`}
        >
          {tCommon("close")}
        </button>
      </div>
    </div>
  );
}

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
  const canBrowse = items.length > 1;
  const previous = items[index - 1];
  const next = items[index + 1];
  const slots = [
    ...(previous ? [previous] : []),
    current,
    ...(next ? [next] : []),
  ];
  const currentSlot = previous ? 1 : 0;
  const [mounted, setMounted] = useState(false);
  const [width, setWidth] = useState(0);
  const [frameHeight, setFrameHeight] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [sliding, setSliding] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const widthRef = useRef(0);
  const dragXRef = useRef(0);
  const slidingRef = useRef(false);
  const pendingDelta = useRef(0);
  const gesture = useRef<{
    x: number;
    y: number;
    axis: "x" | "y" | null;
    lastX: number;
    lastT: number;
    velocity: number;
  } | null>(null);

  widthRef.current = width;
  dragXRef.current = dragX;
  slidingRef.current = sliding;

  useEffect(() => {
    setCurrentId(item.id);
  }, [item.id]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const el = viewportRef.current;
    if (!el) return;
    const update = () => setWidth(el.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [mounted]);

  useLayoutEffect(() => {
    if (!mounted || !width) return;
    const root = measureRef.current;
    const dialog = dialogRef.current;
    if (!root || !dialog) return;
    const measure = () => {
      let max = 0;
      for (const child of Array.from(root.children)) {
        max = Math.max(max, (child as HTMLElement).offsetHeight);
      }
      const cap = Number.parseFloat(getComputedStyle(dialog).maxHeight);
      const nextHeight = Number.isFinite(cap) ? Math.min(max, cap) : max;
      setFrameHeight((prev) => (Math.abs(prev - nextHeight) < 1 ? prev : nextHeight));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    for (const child of Array.from(root.children)) observer.observe(child);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [mounted, width, items, locale, orderMode, onToggleCalculation]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const lock = () => {
      if (dialog.scrollTop) dialog.scrollTop = 0;
      if (dialog.scrollLeft) dialog.scrollLeft = 0;
    };
    lock();
    dialog.addEventListener("scroll", lock);
    return () => dialog.removeEventListener("scroll", lock);
  }, [mounted, frameHeight, current.id]);

  function showItem(nextItem: MenuItem) {
    if (nextItem.id === current.id) return;
    setCurrentId(nextItem.id);
    onItemChange?.(nextItem);
  }

  function finishSlide() {
    const delta = pendingDelta.current;
    pendingDelta.current = 0;
    slidingRef.current = false;
    setSliding(false);
    setDragX(0);
    dragXRef.current = 0;
    if (!delta) return;
    const target = items[index + delta];
    if (target) showItem(target);
  }

  function animateTo(nextDrag: number, delta: number) {
    pendingDelta.current = delta;
    if (Math.abs(nextDrag - dragXRef.current) < 1) {
      finishSlide();
      return;
    }
    slidingRef.current = true;
    setSliding(true);
    dragXRef.current = nextDrag;
    setDragX(nextDrag);
  }

  function slideBy(delta: number) {
    if (!canBrowse || slidingRef.current || !delta) return;
    const target = items[index + delta];
    const page = widthRef.current;
    if (!target || !page) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      showItem(target);
      return;
    }
    // Moving left reveals the next item; moving right reveals the previous one.
    animateTo(delta > 0 ? -page : page, delta);
  }

  function settleDrag(dx: number, velocity: number) {
    const goNext =
      Boolean(next) && (dx <= -SWIPE_PX || velocity <= -SWIPE_VELOCITY);
    const goPrevious =
      Boolean(previous) && (dx >= SWIPE_PX || velocity >= SWIPE_VELOCITY);
    if (goNext && (!goPrevious || dx < 0 || velocity < 0)) {
      slideBy(1);
      return;
    }
    if (goPrevious) {
      slideBy(-1);
      return;
    }
    if (
      Math.abs(dragXRef.current) < 1 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      slidingRef.current = false;
      setSliding(false);
      dragXRef.current = 0;
      setDragX(0);
      return;
    }
    animateTo(0, 0);
  }

  useEffect(() => {
    if (!sliding) return;
    const timer = window.setTimeout(() => {
      if (slidingRef.current) finishSlide();
    }, SLIDE_MS + 80);
    return () => window.clearTimeout(timer);
    // finishSlide closes over the current index and neighbors.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliding, index, items]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const scroller = document.querySelector<HTMLElement>("[data-qiktik-scroll]");
    const prevScrollerOverflow = scroller?.style.overflowY ?? "";
    if (scroller) scroller.style.overflowY = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (!canBrowse) return;
      if (e.key === "ArrowLeft") slideBy(1);
      if (e.key === "ArrowRight") slideBy(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      if (scroller) scroller.style.overflowY = prevScrollerOverflow;
      window.removeEventListener("keydown", onKey);
    };
    // slideBy closes over the current index and neighbors.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, canBrowse, index, items]);

  if (!mounted) return null;

  const offset = width ? -currentSlot * width + dragX : 0;

  return createPortal(
    <div
      data-portal
      className="fixed inset-0 z-[200] flex items-center justify-center px-3 py-[max(0.75rem,env(safe-area-inset-top))] pb-[max(0.75rem,env(safe-area-inset-bottom))]"
    >
      <button
        type="button"
        aria-label={tCommon("close")}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-item-detail-title"
        className="relative flex max-h-[min(86dvh,calc(var(--app-height,100svh)-1.5rem))] w-full max-w-md flex-col overflow-hidden overscroll-none animate-rise rounded-3xl border border-white/10 bg-[#121816]"
        style={frameHeight ? { height: frameHeight } : undefined}
        onScroll={(e) => {
          e.currentTarget.scrollTop = 0;
          e.currentTarget.scrollLeft = 0;
        }}
      >
        {width > 0 ? (
          <div
            aria-hidden
            inert
            className="pointer-events-none absolute left-0 top-0 h-0 w-full overflow-hidden"
          >
            <div
              ref={measureRef}
              className="invisible"
              style={{ width }}
            >
              {items.map((entry) => (
                <ItemSlide
                  key={entry.id}
                  item={entry}
                  active={false}
                  selected={false}
                  orderMode={orderMode}
                  onToggleCalculation={onToggleCalculation}
                  onClose={onClose}
                />
              ))}
            </div>
          </div>
        ) : null}
        <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between px-1.5 pt-1.5">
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
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/70 text-lg leading-none text-white shadow-lg backdrop-blur-md"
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
              disabled={!previous || sliding}
              onClick={() => slideBy(-1)}
              className="absolute start-0.5 top-[min(28vw,7.5rem)] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-xl text-white shadow-lg backdrop-blur-md disabled:opacity-30 sm:top-[7.5rem]"
            >
              {rtl ? "›" : "‹"}
            </button>
            <button
              type="button"
              aria-label={t("nextItem")}
              disabled={!next || sliding}
              onClick={() => slideBy(1)}
              className="absolute end-0.5 top-[min(28vw,7.5rem)] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-xl text-white shadow-lg backdrop-blur-md disabled:opacity-30 sm:top-[7.5rem]"
            >
              {rtl ? "‹" : "›"}
            </button>
          </>
        ) : null}

        <div
          ref={viewportRef}
          dir="ltr"
          className="min-h-0 flex-1 overflow-hidden"
          style={{ touchAction: "pan-y" }}
          onPointerDown={(e) => {
            if (!canBrowse || slidingRef.current) return;
            if (e.pointerType === "mouse" && e.button !== 0) return;
            if (
              e.target instanceof Element &&
              e.target.closest("button, a, input, textarea")
            ) {
              return;
            }
            gesture.current = {
              x: e.clientX,
              y: e.clientY,
              axis: null,
              lastX: e.clientX,
              lastT: performance.now(),
              velocity: 0,
            };
          }}
          onPointerMove={(e) => {
            const start = gesture.current;
            if (!start || slidingRef.current) return;
            const dx = e.clientX - start.x;
            const dy = e.clientY - start.y;
            if (!start.axis) {
              if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
              start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
              if (start.axis === "x") {
                e.currentTarget.setPointerCapture(e.pointerId);
                const scroller = e.currentTarget.querySelector<HTMLElement>(
                  '[aria-hidden="false"] .overflow-y-auto'
                );
                if (scroller) scroller.style.overflowY = "hidden";
              }
            }
            if (start.axis !== "x") return;
            const now = performance.now();
            const dt = Math.max(1, now - start.lastT);
            start.velocity = (e.clientX - start.lastX) / dt;
            start.lastX = e.clientX;
            start.lastT = now;
            const page = widthRef.current || 1;
            const blockedLeft = !next && dx < 0;
            const blockedRight = !previous && dx > 0;
            const resisted = blockedLeft || blockedRight ? dx * 0.28 : dx;
            const limited = Math.max(-page, Math.min(page, resisted));
            dragXRef.current = limited;
            setDragX(limited);
          }}
          onPointerUp={(e) => {
            const start = gesture.current;
            gesture.current = null;
            const scroller = e.currentTarget.querySelector<HTMLElement>(
              '[aria-hidden="false"] .overflow-y-auto'
            );
            if (scroller) scroller.style.overflowY = "";
            if (!start || start.axis !== "x") {
              if (dragXRef.current) settleDrag(0, 0);
              return;
            }
            settleDrag(e.clientX - start.x, start.velocity);
          }}
          onPointerCancel={(e) => {
            const start = gesture.current;
            gesture.current = null;
            const scroller = e.currentTarget.querySelector<HTMLElement>(
              '[aria-hidden="false"] .overflow-y-auto'
            );
            if (scroller) scroller.style.overflowY = "";
            if (start?.axis === "x") {
              settleDrag(dragXRef.current, start.velocity);
              return;
            }
            settleDrag(0, 0);
          }}
        >
          <div
            className="flex h-full"
            style={{
              width: width ? width * slots.length : "100%",
              transform: `translateX(${offset}px)`,
              transition: sliding
                ? `transform ${SLIDE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
                : "none",
            }}
            onTransitionEnd={(e) => {
              if (e.target !== e.currentTarget) return;
              if (e.propertyName !== "transform") return;
              if (slidingRef.current) finishSlide();
            }}
          >
            {slots.map((entry) => (
              <div
                key={entry.id}
                dir={rtl ? "rtl" : "ltr"}
                className="h-full shrink-0"
                style={{ width: width || "100%" }}
                aria-hidden={entry.id !== current.id}
              >
                <ItemSlide
                  item={entry}
                  active={entry.id === current.id}
                  fill={frameHeight > 0}
                  selected={
                    isCalculationSelected
                      ? isCalculationSelected(entry)
                      : entry.id === current.id && calculationSelected
                  }
                  orderMode={orderMode}
                  onToggleCalculation={onToggleCalculation}
                  onClose={onClose}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
