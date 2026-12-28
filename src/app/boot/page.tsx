import type { Metadata } from "next";
import { GuestBootRedirect } from "@/components/GuestBootRedirect";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { guestVenueMetadata } from "@/lib/guest-metadata";

type Props = {
  searchParams: Promise<{ next?: string }>;
};

function safeNext(value: string | undefined): string {
  const next = value?.trim() || "";
  if (!next.startsWith("/r/")) return "/";
  if (next.startsWith("//") || next.includes("://")) return "/";
  return next;
}

/** Locale from /r/{slug}/{locale}/…, else the default. */
function localeFromNext(next: string): Locale {
  const segment = next.split("?")[0].split("/")[3];
  return locales.includes(segment as Locale) ? (segment as Locale) : defaultLocale;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  return guestVenueMetadata(localeFromNext(safeNext(params.next)));
}

/** Fast scan landing: logo and spinner, then the restaurant home. */
export default async function BootPage({ searchParams }: Props) {
  const params = await searchParams;
  return <GuestBootRedirect href={safeNext(params.next)} />;
}
