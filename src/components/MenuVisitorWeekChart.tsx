"use client";

export type MenuVisitorWeekView = {
  from: string;
  to: string;
  totalVisits: number;
  uniqueVisitors: number;
  today: number;
  dailyAverage: number;
  peakDay: string | null;
  peakVisitors: number;
  days: { day: string; visitors: number }[];
};

type Labels = {
  title: string;
  hint: string;
  total: string;
  unique: string;
  today: string;
  average: string;
  peak: string;
  peakNone: string;
};

function weekdayLabel(day: string, locale: string) {
  const date = new Date(`${day}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return day;
  return date.toLocaleDateString(locale, { weekday: "short", timeZone: "UTC" });
}

function peakLabel(day: string | null, locale: string, none: string) {
  if (!day) return none;
  const date = new Date(`${day}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return day;
  return date.toLocaleDateString(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });
}

export function MenuVisitorWeekChart({
  stats,
  locale = "en",
  labels,
}: {
  stats: MenuVisitorWeekView;
  locale?: string;
  labels: Labels;
}) {
  const max = Math.max(1, ...stats.days.map((day) => day.visitors));
  const width = 320;
  const height = 148;
  const padX = 8;
  const padTop = 22;
  const padBottom = 28;
  const chartH = height - padTop - padBottom;
  const slot = (width - padX * 2) / Math.max(stats.days.length, 1);
  const barW = Math.min(28, slot * 0.62);

  return (
    <section className="guest-panel mt-5 rounded-2xl p-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-soft/50">
        {labels.title}
      </p>
      <p className="mt-1 text-sm text-ink-soft/55">{labels.hint}</p>

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(
          [
            [labels.total, String(stats.totalVisits)],
            [labels.unique, String(stats.uniqueVisitors)],
            [labels.today, String(stats.today)],
            [labels.average, String(stats.dailyAverage)],
          ] as const
        ).map(([label, value]) => (
          <div key={label} className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5">
            <p className="text-[10px] uppercase tracking-[0.12em] text-ink-soft/45">{label}</p>
            <p className="mt-1 font-display text-xl font-semibold text-brass">{value}</p>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-ink-soft/55">
        {labels.peak}:{" "}
        <span className="font-semibold text-ink">
          {stats.peakDay
            ? `${peakLabel(stats.peakDay, locale, labels.peakNone)} · ${stats.peakVisitors}`
            : labels.peakNone}
        </span>
      </p>

      <svg
        className="mt-3 h-auto w-full"
        direction="ltr"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label={`${labels.title}: ${stats.totalVisits}`}
      >
        {stats.days.map((day, index) => {
          const barH = Math.max(day.visitors > 0 ? 4 : 2, (day.visitors / max) * chartH);
          const x = padX + index * slot + (slot - barW) / 2;
          const y = padTop + chartH - barH;
          return (
            <g key={day.day}>
              <text
                x={x + barW / 2}
                y={y - 6}
                textAnchor="middle"
                fill="#f2efe8"
                fontSize="10"
                fontWeight="600"
              >
                {day.visitors}
              </text>
              <rect
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx="4"
                fill={day.visitors > 0 ? "#c4a35a" : "rgba(255,255,255,0.12)"}
              />
              <text
                x={x + barW / 2}
                y={height - 8}
                textAnchor="middle"
                fill="rgba(242,239,232,0.62)"
                fontSize="10"
              >
                {weekdayLabel(day.day, locale)}
              </text>
            </g>
          );
        })}
      </svg>
    </section>
  );
}
