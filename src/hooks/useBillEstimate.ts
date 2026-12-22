"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { MenuItem } from "@/lib/demo-data";

export type BillEstimateLine = {
  item: MenuItem;
  quantity: number;
};

type StoredLine = {
  item: MenuItem;
  quantity: number;
};

function storageKey(venueSlug: string) {
  return `qiktik_bill_estimate:${venueSlug || "default"}`;
}

function readStored(venueSlug: string): BillEstimateLine[] {
  try {
    const raw = sessionStorage.getItem(storageKey(venueSlug));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (l) =>
          l &&
          l.item &&
          typeof l.item.id === "string" &&
          typeof l.item.price === "string" &&
          Number.isFinite(l.quantity) &&
          l.quantity > 0
      )
      .map((l) => ({ item: l.item, quantity: Math.min(99, Math.floor(l.quantity)) }));
  } catch {
    return [];
  }
}

export function useBillEstimate(venueSlug: string) {
  const [lines, setLines] = useState<BillEstimateLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLines(readStored(venueSlug));
    setReady(true);
  }, [venueSlug]);

  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem(storageKey(venueSlug), JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, ready, venueSlug]);

  const isSelected = useCallback(
    (itemId: string) => lines.some((l) => l.item.id === itemId),
    [lines]
  );

  const toggle = useCallback((item: MenuItem) => {
    if (!item.available) return;
    setLines((prev) => {
      const exists = prev.some((l) => l.item.id === item.id);
      if (exists) return prev.filter((l) => l.item.id !== item.id);
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const add = useCallback((item: MenuItem) => {
    if (!item.available) return;
    setLines((prev) => {
      const existing = prev.find((l) => l.item.id === item.id);
      if (existing) {
        return prev.map((l) =>
          l.item.id === item.id
            ? { ...l, quantity: Math.min(99, l.quantity + 1) }
            : l
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const setQuantity = useCallback((itemId: string, quantity: number) => {
    const next = Math.floor(quantity);
    setLines((prev) => {
      if (next <= 0) return prev.filter((l) => l.item.id !== itemId);
      return prev.map((l) =>
        l.item.id === itemId ? { ...l, quantity: Math.min(99, next) } : l
      );
    });
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const total = useMemo(
    () =>
      lines.reduce(
        (sum, l) => sum + parseFloat(l.item.price || "0") * l.quantity,
        0
      ),
    [lines]
  );

  const count = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines]
  );

  return {
    lines,
    ready,
    total,
    count,
    isSelected,
    toggle,
    add,
    setQuantity,
    clear,
  };
}
