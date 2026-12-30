import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { formatDate, relativeTime } from "./date";

describe("relativeTime", () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: new Date("2026-01-10T12:00:00Z") });
  });

  afterEach(() => vi.useRealTimers());

  it.each([
    ["2026-01-10T11:59:40Z", "a few seconds ago"],
    ["2026-01-10T11:55:00Z", "5 minutes ago"],
    ["2026-01-10T10:00:00Z", "2 hours ago"],
    ["2026-01-09T12:00:00Z", "a day ago"],
    ["2025-01-05T12:00:00Z", "a year ago"],
  ])("describes %s as %s", (date, expected) => {
    expect(relativeTime(date)).toBe(expected);
  });
});

describe("formatDate", () => {
  it("shows the month, day and year", () => {
    expect(formatDate("2026-01-15T12:00:00Z")).toBe("Jan 15, 2026");
  });
});
