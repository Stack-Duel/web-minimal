import { describe, expect, it } from "vitest";
import {
  buildCalendar,
  currentStreak,
  monthLabels,
} from "./submission-calendar";

const today = new Date("2027-01-01T23:30:00Z");

const calendar = (counts: Record<string, number>) =>
  buildCalendar(
    Object.entries(counts).map(([date, count]) => ({ date, count })),
    today,
  );

describe("buildCalendar", () => {
  it("covers the last year and ends today", () => {
    const days = calendar({});

    expect(days).toHaveLength(365);
    expect(days[0].date).toBe("2026-01-02");
    expect(days.at(-1)).toMatchObject({ date: "2027-01-01", weekday: 5 });
  });

  it("starts a new week on Sunday", () => {
    const days = calendar({});
    const sunday = days.findIndex(({ date }) => date === "2026-01-04");

    expect(days[sunday]).toMatchObject({ week: 1, weekday: 0 });
    expect(days[sunday - 1]).toMatchObject({ week: 0, weekday: 6 });
  });

  it.each([
    [0, 0],
    [1, 1],
    [4, 2],
    [8, 4],
  ])("shades a day with %i submissions at level %i", (count, level) => {
    const days = calendar({ "2026-12-30": 8, "2026-12-31": count });

    expect(days.at(-2)).toMatchObject({ count, level });
  });
});

describe("currentStreak", () => {
  it.each([
    ["nothing", {}, 0],
    ["a streak up to today", { "2026-12-31": 1, "2027-01-01": 2 }, 2],
    ["a streak not continued yet today", { "2026-12-31": 1 }, 1],
    ["a streak that ended", { "2026-12-29": 1, "2026-12-30": 1 }, 0],
  ])("counts %s", (_case, counts, streak) => {
    expect(currentStreak(calendar(counts))).toBe(streak);
  });
});

describe("monthLabels", () => {
  it("names each month once it has room", () => {
    const labels = monthLabels(calendar({}));

    expect(labels[0]).toEqual({ week: 0, label: "Jan" });
    expect(labels.map(({ label }) => label)).toContain("Dec");
  });
});
