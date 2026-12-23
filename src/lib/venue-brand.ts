import type { Venue } from "@prisma/client";
import {
  defaultWorkingHours,
  normalizeWorkingHours,
  type WorkingDayHours,
} from "@/lib/working-hours";

export type { WorkingDayHours };

export type VenueBrand = {
  logoUrl: string | null;
  /** Full-bleed guest home atmosphere photo */
  heroImageUrl: string | null;
  /** Upper photo share of the guest home. The lower section uses the rest. */
  homeHeroPercent: number;
  /** Separate lower-area photo. Empty uses the guest home photo. */
  lowerBackgroundImageUrl: string | null;
  /** Guest home "Open positions" button. */
  openPositionsEnabled: boolean;
  /** Photo opened by the Open positions button. */
  openPositionsImageUrl: string | null;
  /** Guest menu bill-estimate (“add to bill”) controls */
  billEstimateEnabled: boolean;
  /** Guest home line under the restaurant name. Empty = default translation. */
  tagline: string;
  accentColor: string;
  backgroundColor: string;
  /** Tint behind the menu button and other guest boxes, over the dimmed photo. */
  lowerBackgroundColor: string;
  surfaceColor: string;
  textColor: string;
  /** Guest contact / social — shown on digital menu when non-empty */
  phone: string | null;
  wazeUrl: string | null;
  instagramUrl: string | null;
  facebookUrl: string | null;
  tiktokUrl: string | null;
  googleUrl: string | null;
  /** Per-day hours shown when a guest taps the clock icon. All closed hides the icon. */
  workingHours: WorkingDayHours[];
  /** Members club page — guest CTA after View menu when set */
  membersClubUrl: string | null;
  wifiSsid: string | null;
  wifiPassword: string | null;
  /** Guest Wi‑Fi grouped by area. Empty falls back to wifiSsid / wifiPassword. */
  wifiNetworks: WifiArea[];
  /** Presence protection for waiter calls (GPS radius + Wi‑Fi IP allowlist). */
  geofenceEnabled: boolean;
  latitude: number | null;
  longitude: number | null;
  geofenceRadius: number;
  wifiIps: string | null;
  /** Google reviews — shown on the guest home when a rating exists. */
  googlePlaceId: string | null;
  googleRating: number | null;
  googleReviewCount: number | null;
};

export const DEFAULT_VENUE_BRAND: VenueBrand = {
  logoUrl: null,
  heroImageUrl: null,
  homeHeroPercent: 30,
  lowerBackgroundImageUrl: null,
  openPositionsEnabled: false,
  openPositionsImageUrl: null,
  billEstimateEnabled: true,
  tagline: "",
  accentColor: "#c4a35a",
  backgroundColor: "#0c110f",
  lowerBackgroundColor: "#141414",
  surfaceColor: "#141a17",
  textColor: "#f2efe8",
  phone: null,
  wazeUrl: null,
  instagramUrl: null,
  facebookUrl: null,
  tiktokUrl: null,
  googleUrl: null,
  workingHours: defaultWorkingHours(),
  membersClubUrl: null,
  wifiSsid: null,
  wifiPassword: null,
  wifiNetworks: [],
  geofenceEnabled: false,
  latitude: null,
  longitude: null,
  geofenceRadius: 150,
  wifiIps: null,
  googlePlaceId: null,
  googleRating: null,
  googleReviewCount: null,
};

/** tel: href from a display phone string */
export function phoneTelHref(phone: string | null | undefined): string | null {
  const raw = phone?.trim() || "";
  if (!raw) return null;
  const cleaned = raw.replace(/[^\d+]/g, "");
  if (!cleaned || cleaned === "+") return null;
  return `tel:${cleaned}`;
}

/** Absolute http(s) href, or null when empty / invalid. */
export function externalHref(value: string | null | undefined): string | null {
  const raw = value?.trim() || "";
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw)) return raw;
  if (raw.startsWith("//")) return `https:${raw}`;
  // Reject javascript:/data: etc.
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return null;
  return `https://${raw.replace(/^\/+/, "")}`;
}

/**
 * Social profile URL from a full link or @handle / bare username.
 * `base` e.g. https://www.instagram.com
 * `handlePrefix` e.g. "@" for TikTok paths (`/@user`).
 */
export function socialProfileHref(
  value: string | null | undefined,
  base: string,
  handlePrefix = ""
): string | null {
  const raw = value?.trim() || "";
  if (!raw) return null;
  if (/^https?:\/\//i.test(raw) || raw.startsWith("//")) {
    return externalHref(raw);
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return null;
  const handle = raw.replace(/^@+/, "").replace(/^\/+/, "").split(/[/?#]/)[0];
  if (!handle || !/^[a-zA-Z0-9._-]+$/.test(handle)) {
    return externalHref(raw);
  }
  return `${base.replace(/\/$/, "")}/${handlePrefix}${handle}`;
}

/** Where the Google rating chip links: venue Google link, else its Maps place. */
export function googleReviewsHref(brand: VenueBrand): string | null {
  const direct = externalHref(brand.googleUrl);
  if (direct) return direct;
  const id = brand.googlePlaceId?.trim();
  if (!id) return null;
  return `https://www.google.com/maps/place/?q=place_id:${encodeURIComponent(id)}`;
}

const HEX = /^#([0-9a-fA-F]{6})$/;

export function isHexColor(value: string): boolean {
  return HEX.test(value.trim());
}

export function normalizeHexColor(value: string, fallback: string): string {
  const v = value.trim();
  if (HEX.test(v)) return v.toLowerCase();
  if (/^[0-9a-fA-F]{6}$/.test(v)) return `#${v.toLowerCase()}`;
  return fallback;
}

export type WifiNetwork = {
  ssid: string;
  password: string;
};

export type WifiArea = {
  name: string;
  networks: WifiNetwork[];
};

export type GuestWifiNetwork = {
  area: string;
  ssid: string;
  password: string;
};

const MAX_WIFI_AREAS = 12;
const MAX_WIFI_PER_AREA = 8;

function clip(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Stored JSON → areas. Accepts grouped areas or a flat network list. */
export function parseWifiAreas(value: unknown): WifiArea[] {
  if (!Array.isArray(value)) return [];
  const grouped = value.some(
    (item) => item && typeof item === "object" && "networks" in item
  );
  const rawAreas = grouped
    ? value
    : [{ name: "", networks: value }];
  const areas: WifiArea[] = [];
  for (const item of rawAreas.slice(0, MAX_WIFI_AREAS)) {
    if (!item || typeof item !== "object") continue;
    const row = item as { name?: unknown; networks?: unknown };
    const networks: WifiNetwork[] = [];
    const list = Array.isArray(row.networks) ? row.networks : [];
    for (const net of list.slice(0, MAX_WIFI_PER_AREA)) {
      if (!net || typeof net !== "object") continue;
      const n = net as { ssid?: unknown; password?: unknown };
      networks.push({
        ssid: clip(n.ssid, 64),
        password: clip(n.password, 64),
      });
    }
    areas.push({ name: clip(row.name, 40), networks });
  }
  return areas;
}

/** Drop blank networks and empty areas before saving. */
export function normalizeWifiAreas(value: unknown): WifiArea[] {
  return parseWifiAreas(value)
    .map((area) => ({
      name: area.name,
      networks: area.networks.filter((n) => n.ssid || n.password),
    }))
    .filter((area) => area.networks.length > 0);
}

/** Networks guests can join. Falls back to the single legacy network. */
export function guestWifiNetworks(brand: {
  wifiSsid?: string | null;
  wifiPassword?: string | null;
  wifiNetworks?: WifiArea[] | null;
}): GuestWifiNetwork[] {
  const areas = brand.wifiNetworks ?? [];
  if (areas.length > 0) {
    const out: GuestWifiNetwork[] = [];
    for (const area of areas) {
      for (const net of area.networks ?? []) {
        const password = net.password?.trim() || "";
        if (!password) continue;
        out.push({
          area: area.name?.trim() || "",
          ssid: net.ssid?.trim() || "",
          password,
        });
      }
    }
    return out;
  }
  const password = brand.wifiPassword?.trim() || "";
  if (!password) return [];
  return [
    {
      area: "",
      ssid: brand.wifiSsid?.trim() || "",
      password,
    },
  ];
}

function trimOrNull(value: string | null | undefined): string | null {
  const v = value?.trim() || "";
  return v || null;
}

export const DEFAULT_HOME_HERO_PERCENT = 30;
export const MIN_HOME_HERO_PERCENT = 20;
export const MAX_HOME_HERO_PERCENT = 60;

/** Clamp the guest-home upper photo share. Invalid values fall back to 30. */
export function normalizeHomeHeroPercent(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(n)) return DEFAULT_HOME_HERO_PERCENT;
  return Math.min(
    MAX_HOME_HERO_PERCENT,
    Math.max(MIN_HOME_HERO_PERCENT, Math.round(n))
  );
}

export function brandFromVenue(
  venue: Pick<
    Venue,
    | "logoUrl"
    | "heroImageUrl"
    | "accentColor"
    | "backgroundColor"
    | "surfaceColor"
    | "textColor"
    | "phone"
    | "wazeUrl"
    | "instagramUrl"
    | "facebookUrl"
    | "tiktokUrl"
    | "googleUrl"
  > & {
    billEstimateEnabled?: boolean;
    tagline?: string | null;
    lowerBackgroundColor?: string | null;
    lowerBackgroundImageUrl?: string | null;
    homeHeroPercent?: number | null;
    openPositionsEnabled?: boolean;
    openPositionsImageUrl?: string | null;
    membersClubUrl?: string | null;
    workingHours?: string | null;
    wifiSsid?: string | null;
    wifiPassword?: string | null;
    wifiNetworks?: unknown;
    geofenceEnabled?: boolean;
    latitude?: number | null;
    longitude?: number | null;
    geofenceRadius?: number | null;
    wifiIps?: string | null;
    googlePlaceId?: string | null;
    googleRating?: number | null;
    googleReviewCount?: number | null;
  } | null
    | undefined
): VenueBrand {
  if (!venue) return { ...DEFAULT_VENUE_BRAND };
  return {
    logoUrl: venue.logoUrl?.trim() || null,
    heroImageUrl: venue.heroImageUrl?.trim() || null,
    homeHeroPercent: normalizeHomeHeroPercent(
      venue.homeHeroPercent ?? DEFAULT_HOME_HERO_PERCENT
    ),
    lowerBackgroundImageUrl: venue.lowerBackgroundImageUrl?.trim() || null,
    openPositionsEnabled: venue.openPositionsEnabled === true,
    openPositionsImageUrl: venue.openPositionsImageUrl?.trim() || null,
    billEstimateEnabled: venue.billEstimateEnabled !== false,
    tagline: venue.tagline?.trim() || "",
    accentColor: normalizeHexColor(
      venue.accentColor,
      DEFAULT_VENUE_BRAND.accentColor
    ),
    backgroundColor: normalizeHexColor(
      venue.backgroundColor,
      DEFAULT_VENUE_BRAND.backgroundColor
    ),
    lowerBackgroundColor: normalizeHexColor(
      venue.lowerBackgroundColor || DEFAULT_VENUE_BRAND.lowerBackgroundColor,
      DEFAULT_VENUE_BRAND.lowerBackgroundColor
    ),
    surfaceColor: normalizeHexColor(
      venue.surfaceColor,
      DEFAULT_VENUE_BRAND.surfaceColor
    ),
    textColor: normalizeHexColor(venue.textColor, DEFAULT_VENUE_BRAND.textColor),
    phone: trimOrNull(venue.phone),
    wazeUrl: trimOrNull(venue.wazeUrl),
    instagramUrl: trimOrNull(venue.instagramUrl),
    facebookUrl: trimOrNull(venue.facebookUrl),
    tiktokUrl: trimOrNull(venue.tiktokUrl),
    googleUrl: trimOrNull(venue.googleUrl),
    workingHours: normalizeWorkingHours(venue.workingHours),
    membersClubUrl: trimOrNull(venue.membersClubUrl),
    wifiSsid: trimOrNull(venue.wifiSsid),
    wifiPassword: trimOrNull(venue.wifiPassword),
    wifiNetworks: parseWifiAreas(venue.wifiNetworks),
    geofenceEnabled: venue.geofenceEnabled === true,
    latitude: venue.latitude ?? null,
    longitude: venue.longitude ?? null,
    geofenceRadius: venue.geofenceRadius ?? 150,
    wifiIps: trimOrNull(venue.wifiIps),
    googlePlaceId: trimOrNull(venue.googlePlaceId),
    googleRating:
      typeof venue.googleRating === "number" && venue.googleRating > 0
        ? Math.min(5, venue.googleRating)
        : null,
    googleReviewCount:
      typeof venue.googleReviewCount === "number" && venue.googleReviewCount >= 0
        ? venue.googleReviewCount
        : null,
  };
}

export function venueLogoSrc(brand: VenueBrand | null | undefined): string {
  return brand?.logoUrl?.trim() || "/logo.png";
}

/** Default Photo Stage atmosphere when a venue has not uploaded its own cafe photo. */
export const DEFAULT_VENUE_HERO = "/venue-hero-default.jpg?v=c4";

/** Guest home hero photo — venue upload, else shared Photo Stage default. */
export function venueHeroSrc(brand: VenueBrand | null | undefined): string {
  return brand?.heroImageUrl?.trim() || DEFAULT_VENUE_HERO;
}

/** Lower guest area photo — its own upload, else the guest home photo. */
export function venueLowerBackgroundSrc(
  brand: VenueBrand | null | undefined
): string {
  return brand?.lowerBackgroundImageUrl?.trim() || venueHeroSrc(brand);
}

/** Home-screen / PWA display name when saving the guest main link. */
export function venueHomeScreenName(venueName: string | null | undefined): string {
  const name = venueName?.trim() || "Restaurant";
  return `${name} QikTik`;
}

/** Home-screen name when saving a staff board (admin / kitchen / waiter / pickup). */
export function venueStaffHomeScreenName(
  venueName: string | null | undefined,
  board: "admin" | "pickup" | "alerts" | "kitchen" | "waiter"
): string {
  const name = venueName?.trim() || "Restaurant";
  const label =
    board === "admin"
      ? "Admin"
      : board === "kitchen"
        ? "Kitchen"
        : board === "waiter"
          ? "Waiter"
          : board === "alerts"
            ? "Alerts"
            : "Pickup";
  return `${name} ${label}`;
}

/**
 * Opaque home-screen icon. Phones fill transparent corners of a circular logo
 * with white; this URL serves the same logo on black.
 */
export function venueHomeIconSrc(venueSlug: string, logoSrc: string): string {
  const slug = venueSlug.trim() || "myrestaurant";
  const logo = logoSrc.trim() || "/logo.png";
  return `/api/v1/home-icon?venue=${encodeURIComponent(slug)}&v=${encodeURIComponent(logo)}`;
}

/** Chrome tab / PWA icons for the active restaurant logo. */
export function venueIconsMetadata(
  logoSrc: string,
  venueSlug?: string
): {
  icon: { url: string }[];
  apple: { url: string }[];
  shortcut: string;
} {
  const url = logoSrc.trim() || "/logo.png";
  const apple = venueSlug ? venueHomeIconSrc(venueSlug, url) : url;
  return {
    icon: [{ url }],
    apple: [{ url: apple }],
    shortcut: url,
  };
}

/** Raw <link> tags for SSR HTML boards (pickup / alerts). */
export function venueFaviconLinkTags(logoSrc: string, venueSlug?: string): string {
  const href = escapeAttr(logoSrc.trim() || "/logo.png");
  const apple = escapeAttr(
    venueSlug ? venueHomeIconSrc(venueSlug, logoSrc) : href
  );
  return [
    `<link rel="icon" href="${href}" sizes="32x32" />`,
    `<link rel="icon" href="${href}" sizes="192x192" />`,
    `<link rel="apple-touch-icon" href="${apple}" />`,
    `<link rel="shortcut icon" href="${href}" />`,
  ].join("\n  ");
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

/** Inline style object for themed wrappers (HTML boards / React). */
export function brandCssVars(brand: VenueBrand): Record<string, string> {
  return {
    "--brand-accent": brand.accentColor,
    "--brand-bg": brand.backgroundColor,
    "--brand-lower": brand.lowerBackgroundColor || "#141414",
    "--brand-surface": brand.surfaceColor,
    "--brand-text": brand.textColor,
    "--color-brass": brand.accentColor,
    "--color-ink": brand.textColor,
    "--color-panel": brand.surfaceColor,
  };
}
