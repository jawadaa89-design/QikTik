import { prisma } from "@/lib/db";
import { utcDay } from "@/lib/menu-access";

export type MenuVisitorWeekDay = {
  /** UTC calendar day, YYYY-MM-DD */
  day: string;
  visitors: number;
};

export type MenuVisitorWeek = {
  from: string;
  to: string;
  /** Sum of daily unique menu visitors across the last 7 days. */
  totalVisits: number;
  /** Distinct browsers that opened the menu at least once in the last 7 days. */
  uniqueVisitors: number;
  today: number;
  dailyAverage: number;
  peakDay: string | null;
  peakVisitors: number;
  days: MenuVisitorWeekDay[];
};

function dayKey(day: Date): string {
  return day.toISOString().slice(0, 10);
}

function lastSevenDays(today = utcDay()): Date[] {
  return Array.from({ length: 7 }, (_, index) => {
    const day = new Date(today);
    day.setUTCDate(today.getUTCDate() - (6 - index));
    return day;
  });
}

function emptyWeek(days: Date[]): MenuVisitorWeek {
  const keys = days.map(dayKey);
  return {
    from: keys[0] ?? "",
    to: keys[keys.length - 1] ?? "",
    totalVisits: 0,
    uniqueVisitors: 0,
    today: 0,
    dailyAverage: 0,
    peakDay: null,
    peakVisitors: 0,
    days: keys.map((day) => ({ day, visitors: 0 })),
  };
}

function summarize(
  days: Date[],
  counts: Map<string, number>,
  visitors: Set<string>
): MenuVisitorWeek {
  const series = days.map((day) => {
    const key = dayKey(day);
    return { day: key, visitors: counts.get(key) ?? 0 };
  });
  const totalVisits = series.reduce((sum, row) => sum + row.visitors, 0);
  let peakDay: string | null = null;
  let peakVisitors = 0;
  for (const row of series) {
    if (row.visitors > peakVisitors) {
      peakVisitors = row.visitors;
      peakDay = row.day;
    }
  }
  return {
    from: series[0]?.day ?? "",
    to: series[series.length - 1]?.day ?? "",
    totalVisits,
    uniqueVisitors: visitors.size,
    today: series[series.length - 1]?.visitors ?? 0,
    dailyAverage: Math.round((totalVisits / 7) * 10) / 10,
    peakDay: peakVisitors > 0 ? peakDay : null,
    peakVisitors,
    days: series,
  };
}

/** Last 7 UTC days of unique menu visitors, grouped per venue. */
export async function menuVisitorWeeksByVenue(
  venueIds: string[]
): Promise<Map<string, MenuVisitorWeek>> {
  const days = lastSevenDays();
  const result = new Map<string, MenuVisitorWeek>();
  for (const id of venueIds) result.set(id, emptyWeek(days));
  if (venueIds.length === 0) return result;

  const from = days[0]!;
  const to = days[days.length - 1]!;
  const rows = await prisma.menuAccessDay.findMany({
    where: {
      venueId: { in: venueIds },
      day: { gte: from, lte: to },
    },
    select: { venueId: true, visitorId: true, day: true },
  });

  const counts = new Map<string, Map<string, number>>();
  const visitors = new Map<string, Set<string>>();
  for (const id of venueIds) {
    counts.set(id, new Map());
    visitors.set(id, new Set());
  }

  for (const row of rows) {
    const key = dayKey(row.day);
    const byDay = counts.get(row.venueId);
    const seen = visitors.get(row.venueId);
    if (!byDay || !seen) continue;
    byDay.set(key, (byDay.get(key) ?? 0) + 1);
    seen.add(row.visitorId);
  }

  for (const id of venueIds) {
    result.set(id, summarize(days, counts.get(id) ?? new Map(), visitors.get(id) ?? new Set()));
  }
  return result;
}

export async function menuVisitorWeekForVenue(
  venueId: string
): Promise<MenuVisitorWeek> {
  const weeks = await menuVisitorWeeksByVenue([venueId]);
  return weeks.get(venueId) ?? emptyWeek(lastSevenDays());
}
