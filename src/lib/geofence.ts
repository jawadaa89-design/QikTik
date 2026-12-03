import type { NextRequest } from "next/server";
import type { Venue } from "@prisma/client";

/**
 * Presence protection for guest "call waiter" actions.
 *
 * When a venue enables it, a call is accepted only if the guest is:
 *  - inside the venue's GPS radius, OR
 *  - on the venue's network (request IP is in the allowlist),
 * so callers must be physically at (or very near) the venue.
 */

export function haversineMeters(
  latA: number,
  lngA: number,
  latB: number,
  lngB: number
): number {
  const R = 6_371_000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(latB - latA);
  const dLng = toRad(lngB - lngA);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(latA)) * Math.cos(toRad(latB)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export function parseWifiIps(value: string | null | undefined): string[] {
  if (!value) return [];
  return value
    .split(/[\s,;]+/)
    .map((ip) => ip.trim())
    .filter(Boolean);
}

/** First (client) IP from the proxy chain, or the direct peer. */
export function clientIpFromRequest(req: NextRequest | Request): string | null {
  const forwarded =
    req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return null;
}

export type PresenceVenue = Pick<
  Venue,
  "geofenceEnabled" | "latitude" | "longitude" | "geofenceRadius" | "wifiIps"
>;

/**
 * True when this request counts as "at the venue".
 * Disabled protection always passes. Enabled: GPS inside the radius passes,
 * and so does a request from an allowlisted venue-network IP.
 */
export function isPresentAtVenue(
  req: NextRequest | Request,
  venue: PresenceVenue,
  lat?: number | null,
  lng?: number | null
): boolean {
  if (!venue.geofenceEnabled) return true;

  const allowedIps = parseWifiIps(venue.wifiIps);
  if (allowedIps.length > 0) {
    const ip = clientIpFromRequest(req);
    if (ip && allowedIps.includes(ip)) return true;
  }

  const venueLat = venue.latitude;
  const venueLng = venue.longitude;
  if (
    venueLat == null ||
    venueLng == null ||
    lat == null ||
    lng == null ||
    !Number.isFinite(lat) ||
    !Number.isFinite(lng)
  ) {
    return false;
  }

  const radius = venue.geofenceRadius ?? 150;
  const distance = haversineMeters(venueLat, venueLng, lat, lng);
  return distance <= Math.max(radius, 25);
}
