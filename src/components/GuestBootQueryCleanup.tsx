"use client";

import { useEffect } from "react";

/** Drop the scan handoff flag after the restaurant home has opened. */
export function GuestBootQueryCleanup() {
  useEffect(() => {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("go")) return;
    url.searchParams.delete("go");
    const next = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState(window.history.state, "", next);
  }, []);

  return null;
}
