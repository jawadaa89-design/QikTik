"use client";

import { useLayoutEffect, useRef, type RefObject } from "react";

function menuScroller(): HTMLElement | null {
  return (
    document.querySelector<HTMLElement>("[data-qiktik-scroll]") ??
    document.querySelector<HTMLElement>(".venue-theme")
  );
}

/**
 * Category tabs stay at the top when the guest switches to a short list.
 * A short category would otherwise shrink the page, and the tabs scroll away.
 */
export function usePinnedMenuCategory(active: boolean, listKey: string) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLElement | null>(null);
  const pinRef = useRef(false);

  function keepBarPinned() {
    const scroller = menuScroller();
    const bar = barRef.current;
    if (!active || !scroller || !bar) {
      pinRef.current = false;
      return;
    }
    pinRef.current =
      bar.getBoundingClientRect().top <= scroller.getBoundingClientRect().top + 2;
  }

  useLayoutEffect(() => {
    if (!active) return;
    const scroller = menuScroller();
    const bar = barRef.current;
    const list = listRef.current;
    if (!scroller || !bar || !list) return;

    const applyMinHeight = () => {
      list.style.minHeight = `${Math.max(0, scroller.clientHeight - bar.offsetHeight)}px`;
    };
    applyMinHeight();

    if (pinRef.current) {
      const delta =
        bar.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
      scroller.scrollTop += delta;
      // Keep the flag through React's development remount of this effect.
      requestAnimationFrame(() => {
        pinRef.current = false;
      });
    }

    const observer = new ResizeObserver(applyMinHeight);
    observer.observe(scroller);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [active, listKey]);

  return {
    barRef: barRef as RefObject<HTMLDivElement | null>,
    listRef: listRef as RefObject<HTMLElement | null>,
    keepBarPinned,
  };
}
