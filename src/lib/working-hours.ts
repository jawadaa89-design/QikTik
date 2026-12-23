export const WEEKDAYS = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;

export type Weekday = (typeof WEEKDAYS)[number];

export type WorkingDayHours = {
  day: Weekday;
  open: boolean;
  from: string;
  to: string;
};

const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const DEFAULT_FROM = "12:00";
const DEFAULT_TO = "23:00";

export function defaultWorkingHours(): WorkingDayHours[] {
  return WEEKDAYS.map((day) => ({
    day,
    open: false,
    from: DEFAULT_FROM,
    to: DEFAULT_TO,
  }));
}

function parseTime(value: unknown, fallback: string): string {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  return TIME_RE.test(trimmed) ? trimmed : fallback;
}

function parseStoredHours(value: unknown): unknown {
  if (typeof value !== "string") return value;
  const trimmed = value.trim();
  if (!trimmed.startsWith("[")) return null;
  try {
    return JSON.parse(trimmed);
  } catch {
    return null;
  }
}

/** Always returns Sunday–Saturday, with closed days left unchecked. */
export function normalizeWorkingHours(value: unknown): WorkingDayHours[] {
  const base = defaultWorkingHours();
  const raw = parseStoredHours(value);
  if (!Array.isArray(raw)) return base;

  const byDay = new Map<string, Record<string, unknown>>();
  for (const item of raw) {
    if (!item || typeof item !== "object") continue;
    const row = item as Record<string, unknown>;
    if (typeof row.day === "string") byDay.set(row.day, row);
  }

  return base.map((slot) => {
    const row = byDay.get(slot.day);
    if (!row) return slot;
    return {
      day: slot.day,
      open: row.open === true,
      from: parseTime(row.from, slot.from),
      to: parseTime(row.to, slot.to),
    };
  });
}

export function hasOpenWorkingDay(hours: WorkingDayHours[]): boolean {
  return hours.some((day) => day.open);
}

/** Null when every day is closed, so the guest clock icon stays hidden. */
export function workingHoursForSave(
  hours: unknown
): WorkingDayHours[] | null {
  const normalized = normalizeWorkingHours(hours);
  return hasOpenWorkingDay(normalized) ? normalized : null;
}
