import type { Schemas } from "@/shared/api/client";

const DAYS_SHOWN = 365;
const DAYS_PER_WEEK = 7;
const MS_PER_DAY = 86_400_000;
const MAX_LEVEL = 4;
const MIN_LABEL_GAP = 3;

export type CalendarDay = {
  date: string;
  count: number;
  level: number;
  week: number;
  weekday: number;
};

const monthName = new Intl.DateTimeFormat("en", {
  month: "short",
  timeZone: "UTC",
});

export function buildCalendar(
  active: Schemas["SubmissionDay"][],
  today: Date,
): CalendarDay[] {
  const counts = new Map(active.map(({ date, count }) => [date, Number(count)]));
  const busiest = Math.max(1, ...counts.values());
  const end = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  const start = end - (DAYS_SHOWN - 1) * MS_PER_DAY;
  const offset = new Date(start).getUTCDay();

  return Array.from({ length: DAYS_SHOWN }, (_, index) => {
    const date = new Date(start + index * MS_PER_DAY).toISOString().slice(0, 10);
    const count = counts.get(date) ?? 0;

    return {
      date,
      count,
      level: Math.ceil((count / busiest) * MAX_LEVEL),
      week: Math.floor((index + offset) / DAYS_PER_WEEK),
      weekday: (index + offset) % DAYS_PER_WEEK,
    };
  });
}

export function monthLabels(days: CalendarDay[]) {
  const labels = days
    .filter(
      ({ date }, index) =>
        index === 0 || date.slice(0, 7) !== days[index - 1].date.slice(0, 7),
    )
    .map(({ date, week }) => ({
      week,
      label: monthName.format(new Date(date)),
    }));

  return labels.filter(
    ({ week }, index) =>
      index === labels.length - 1 ||
      labels[index + 1].week - week >= MIN_LABEL_GAP,
  );
}

export function currentStreak(days: CalendarDay[]) {
  const finished = days.at(-1)?.count === 0 ? days.slice(0, -1) : days;
  const lastGap = finished.findLastIndex(({ count }) => count === 0);
  return finished.length - 1 - lastGap;
}
