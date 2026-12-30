import { describe, expect, it } from "vitest";
import { relativeTime } from "./relative-time";

const now = Date.parse("2026-01-10T12:00:00Z");

describe("relativeTime", () => {
  it.each([
    ["2026-01-10T11:59:40Z", "just now"],
    ["2026-01-10T11:55:00Z", "5 minutes ago"],
    ["2026-01-10T10:00:00Z", "2 hours ago"],
    ["2026-01-09T12:00:00Z", "yesterday"],
    ["2025-01-05T12:00:00Z", "last year"],
  ])("describes %s as %s", (date, expected) => {
    expect(relativeTime(date, now)).toBe(expected);
  });
});
