import { NextRequest, after } from "next/server";
import {
  googlePlacesConfigured,
  refreshVenueGoogleRating,
} from "@/lib/google-rating";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { apiError } from "@/lib/validation";
import { requireStaffSession } from "@/lib/staff-auth";
import { resolveVenue } from "@/lib/venue";
import {
  brandFromVenue,
  normalizeHexColor,
  normalizeHomeHeroPercent,
  normalizeWifiAreas,
  DEFAULT_VENUE_BRAND,
} from "@/lib/venue-brand";
import type { Prisma } from "@prisma/client";
import { workingHoursForSave } from "@/lib/working-hours";

export const dynamic = "force-dynamic";

const hex = z
  .string()
  .trim()
  .regex(/^#?[0-9a-fA-F]{6}$/, "Expected hex color like #c4a35a");

const optionalContact = z
  .string()
  .trim()
  .max(500)
  .nullable()
  .optional()
  .transform((v) => (v == null ? v : v === "" ? null : v));

const brandingSchema = z.object({
  accentColor: hex.optional(),
  backgroundColor: hex.optional(),
  lowerBackgroundColor: hex.optional(),
  homeHeroPercent: z.number().int().min(20).max(60).optional(),
  surfaceColor: hex.optional(),
  textColor: hex.optional(),
  billEstimateEnabled: z.boolean().optional(),
  openPositionsEnabled: z.boolean().optional(),
  tagline: z.string().trim().max(80).optional(),
  phone: z
    .string()
    .trim()
    .max(40)
    .nullable()
    .optional()
    .transform((v) => (v == null ? v : v === "" ? null : v)),
  wazeUrl: optionalContact,
  instagramUrl: optionalContact,
  facebookUrl: optionalContact,
  tiktokUrl: optionalContact,
  googleUrl: optionalContact,
  workingHours: z
    .array(
      z.object({
        day: z.enum([
          "sunday",
          "monday",
          "tuesday",
          "wednesday",
          "thursday",
          "friday",
          "saturday",
        ]),
        open: z.boolean(),
        from: z.string().trim().max(5),
        to: z.string().trim().max(5),
      })
    )
    .max(7)
    .nullable()
    .optional(),
  membersClubUrl: optionalContact,
  wifiSsid: z.string().trim().max(64).nullable().optional(),
  wifiPassword: z.string().trim().max(64).nullable().optional(),
  wifiNetworks: z
    .array(
      z.object({
        name: z.string().trim().max(40).optional().nullable(),
        networks: z
          .array(
            z.object({
              ssid: z.string().trim().max(64).optional().nullable(),
              password: z.string().trim().max(64).optional().nullable(),
            })
          )
          .max(8)
          .optional(),
      })
    )
    .max(12)
    .nullable()
    .optional(),
  geofenceEnabled: z.boolean().optional(),
  latitude: z.number().min(-90).max(90).nullable().optional(),
  longitude: z.number().min(-180).max(180).nullable().optional(),
  geofenceRadius: z.number().int().min(25).max(5000).nullable().optional(),
  wifiIps: z.string().trim().max(500).nullable().optional(),
  googlePlaceId: z.string().trim().max(200).nullable().optional(),
  googleRating: z.number().min(0).max(5).nullable().optional(),
  googleReviewCount: z.number().int().min(0).max(10_000_000).nullable().optional(),
  logoUrl: z
    .string()
    .trim()
    .refine(
      (v) =>
        v.startsWith("/") ||
        v.startsWith("http://") ||
        v.startsWith("https://"),
      "Expected absolute URL or /path"
    )
    .nullable()
    .optional(),
  heroImageUrl: z
    .string()
    .trim()
    .refine(
      (v) =>
        v.startsWith("/") ||
        v.startsWith("http://") ||
        v.startsWith("https://"),
      "Expected absolute URL or /path"
    )
    .nullable()
    .optional(),
  lowerBackgroundImageUrl: z
    .string()
    .trim()
    .refine(
      (v) =>
        v.startsWith("/") ||
        v.startsWith("http://") ||
        v.startsWith("https://"),
      "Expected absolute URL or /path"
    )
    .nullable()
    .optional(),
});

/** GET /api/v1/admin/venue/branding — current venue branding. */
export async function GET(req: NextRequest) {
  const { requireStaffVenue } = await import("@/lib/staff-auth");
  const resolved = await requireStaffVenue(req);
  if ("error" in resolved) return resolved.error;
  const venue = resolved.venue;

  const branding = brandFromVenue(venue);
  return Response.json({
    branding,
    venue: {
      id: venue.id,
      name: venue.name,
      slug: venue.slug,
      branding,
    },
  });
}

/** PATCH /api/v1/admin/venue/branding — update colors, contact links, logoUrl. */
export async function PATCH(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return apiError("INVALID_JSON", "Invalid JSON body", 400);
  }

  const parsed = brandingSchema.safeParse(body);
  if (!parsed.success) {
    return apiError("VALIDATION_ERROR", parsed.error.message, 400);
  }

  const { requireStaffVenue } = await import("@/lib/staff-auth");
  const resolved = await requireStaffVenue(req);
  if ("error" in resolved) return resolved.error;
  const venue = resolved.venue;

  const data: {
    accentColor?: string;
    backgroundColor?: string;
    lowerBackgroundColor?: string;
    homeHeroPercent?: number;
    surfaceColor?: string;
    textColor?: string;
    billEstimateEnabled?: boolean;
    openPositionsEnabled?: boolean;
    tagline?: string;
    phone?: string | null;
    wazeUrl?: string | null;
    instagramUrl?: string | null;
    facebookUrl?: string | null;
    tiktokUrl?: string | null;
    googleUrl?: string | null;
    workingHours?: string | null;
    membersClubUrl?: string | null;
    wifiSsid?: string | null;
    wifiPassword?: string | null;
    wifiNetworks?: Prisma.InputJsonValue | typeof Prisma.JsonNull;
    geofenceEnabled?: boolean;
    latitude?: number | null;
    longitude?: number | null;
    geofenceRadius?: number;
    wifiIps?: string | null;
    googlePlaceId?: string | null;
    googleRating?: number | null;
    googleReviewCount?: number | null;
    googleRatingUpdatedAt?: Date;
    logoUrl?: string | null;
    heroImageUrl?: string | null;
    lowerBackgroundImageUrl?: string | null;
  } = {};

  if (parsed.data.accentColor != null) {
    data.accentColor = normalizeHexColor(
      parsed.data.accentColor.startsWith("#")
        ? parsed.data.accentColor
        : `#${parsed.data.accentColor}`,
      DEFAULT_VENUE_BRAND.accentColor
    );
  }
  if (parsed.data.backgroundColor != null) {
    data.backgroundColor = normalizeHexColor(
      parsed.data.backgroundColor.startsWith("#")
        ? parsed.data.backgroundColor
        : `#${parsed.data.backgroundColor}`,
      DEFAULT_VENUE_BRAND.backgroundColor
    );
  }
  if (parsed.data.homeHeroPercent != null) {
    data.homeHeroPercent = normalizeHomeHeroPercent(parsed.data.homeHeroPercent);
  }
  if (parsed.data.lowerBackgroundColor != null) {
    data.lowerBackgroundColor = normalizeHexColor(
      parsed.data.lowerBackgroundColor.startsWith("#")
        ? parsed.data.lowerBackgroundColor
        : `#${parsed.data.lowerBackgroundColor}`,
      DEFAULT_VENUE_BRAND.lowerBackgroundColor
    );
  }
  if (parsed.data.surfaceColor != null) {
    data.surfaceColor = normalizeHexColor(
      parsed.data.surfaceColor.startsWith("#")
        ? parsed.data.surfaceColor
        : `#${parsed.data.surfaceColor}`,
      DEFAULT_VENUE_BRAND.surfaceColor
    );
  }
  if (parsed.data.textColor != null) {
    data.textColor = normalizeHexColor(
      parsed.data.textColor.startsWith("#")
        ? parsed.data.textColor
        : `#${parsed.data.textColor}`,
      DEFAULT_VENUE_BRAND.textColor
    );
  }
  if (parsed.data.logoUrl !== undefined) {
    data.logoUrl = parsed.data.logoUrl;
  }
  if (parsed.data.heroImageUrl !== undefined) {
    data.heroImageUrl = parsed.data.heroImageUrl;
  }
  if (parsed.data.lowerBackgroundImageUrl !== undefined) {
    data.lowerBackgroundImageUrl = parsed.data.lowerBackgroundImageUrl;
  }
  if (parsed.data.phone !== undefined) {
    data.phone = parsed.data.phone;
  }
  if (parsed.data.wazeUrl !== undefined) {
    data.wazeUrl = parsed.data.wazeUrl;
  }
  if (parsed.data.instagramUrl !== undefined) {
    data.instagramUrl = parsed.data.instagramUrl;
  }
  if (parsed.data.facebookUrl !== undefined) {
    data.facebookUrl = parsed.data.facebookUrl;
  }
  if (parsed.data.tiktokUrl !== undefined) {
    data.tiktokUrl = parsed.data.tiktokUrl;
  }
  if (parsed.data.googleUrl !== undefined) {
    data.googleUrl = parsed.data.googleUrl;
  }
  if (parsed.data.workingHours !== undefined) {
    const hours = workingHoursForSave(parsed.data.workingHours);
    data.workingHours = hours ? JSON.stringify(hours) : null;
  }
  if (parsed.data.membersClubUrl !== undefined) {
    data.membersClubUrl = parsed.data.membersClubUrl;
  }
  if (parsed.data.wifiSsid !== undefined) {
    data.wifiSsid = parsed.data.wifiSsid?.trim() || null;
  }
  if (parsed.data.wifiPassword !== undefined) {
    data.wifiPassword = parsed.data.wifiPassword?.trim() || null;
  }
  if (parsed.data.wifiNetworks !== undefined) {
    const areas = normalizeWifiAreas(parsed.data.wifiNetworks ?? []);
    data.wifiNetworks = areas;
    const first =
      areas.flatMap((area) => area.networks).find((n) => n.password) ??
      areas[0]?.networks[0];
    data.wifiSsid = first?.ssid?.trim() || null;
    data.wifiPassword = first?.password?.trim() || null;
  }
  if (parsed.data.geofenceEnabled !== undefined) {
    data.geofenceEnabled = parsed.data.geofenceEnabled;
  }
  if (parsed.data.latitude !== undefined) {
    data.latitude = parsed.data.latitude;
  }
  if (parsed.data.longitude !== undefined) {
    data.longitude = parsed.data.longitude;
  }
  if (parsed.data.geofenceRadius !== undefined) {
    data.geofenceRadius = parsed.data.geofenceRadius ?? 150;
  }
  if (parsed.data.wifiIps !== undefined) {
    data.wifiIps = parsed.data.wifiIps?.trim() || null;
  }
  if (parsed.data.googlePlaceId !== undefined) {
    data.googlePlaceId = parsed.data.googlePlaceId?.trim() || null;
  }
  {
    const nextRating =
      parsed.data.googleRating === undefined
        ? undefined
        : parsed.data.googleRating && parsed.data.googleRating > 0
          ? parsed.data.googleRating
          : null;
    const nextCount = parsed.data.googleReviewCount;
    const ratingChanged =
      nextRating !== undefined && nextRating !== (venue.googleRating ?? null);
    const countChanged =
      nextCount !== undefined && nextCount !== (venue.googleReviewCount ?? null);
    if (ratingChanged) data.googleRating = nextRating;
    if (countChanged) data.googleReviewCount = nextCount;
    // Manual edit counts as a fresh value; unchanged saves keep the refresh clock.
    if (ratingChanged || countChanged) data.googleRatingUpdatedAt = new Date();
  }
  if (parsed.data.billEstimateEnabled !== undefined) {
    data.billEstimateEnabled = parsed.data.billEstimateEnabled;
  }
  if (parsed.data.openPositionsEnabled !== undefined) {
    data.openPositionsEnabled = parsed.data.openPositionsEnabled;
  }
  if (parsed.data.tagline !== undefined) {
    data.tagline = parsed.data.tagline;
  }

  const updated = await prisma.venue.update({
    where: { id: venue.id },
    data,
  });

  // A new Google link means the rating should come from that link.
  if (parsed.data.googleUrl !== undefined && googlePlacesConfigured()) {
    after(() =>
      refreshVenueGoogleRating({
        id: updated.id,
        name: updated.name,
        googleUrl: updated.googleUrl,
        googlePlaceId: updated.googlePlaceId,
        latitude: updated.latitude,
        longitude: updated.longitude,
      }).catch(() => null)
    );
  }

  return Response.json({
    ok: true,
    branding: brandFromVenue(updated),
  });
}
