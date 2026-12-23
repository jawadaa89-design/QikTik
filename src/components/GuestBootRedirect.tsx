"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { GuestBootScreen } from "@/components/GuestBootScreen";

/** Shows the QikTik loading screen, then opens the scanned guest page. */
export function GuestBootRedirect({ href }: { href: string }) {
  const router = useRouter();

  useEffect(() => {
    router.replace(href);
  }, [href, router]);

  return <GuestBootScreen />;
}
