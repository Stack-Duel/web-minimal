const units = [
  ["year", 31_536_000],
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3600],
  ["minute", 60],
] as const;

const formatter = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

export function relativeTime(date: string, now = Date.now()) {
  const seconds = Math.round((Date.parse(date) - now) / 1000);
  const unit = units.find(([, size]) => Math.abs(seconds) >= size);

  return unit
    ? formatter.format(Math.trunc(seconds / unit[1]), unit[0])
    : "just now";
}
