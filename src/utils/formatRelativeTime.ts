const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

const SEC = 1;
const MIN = 60 * SEC;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;
const MONTH = 30 * DAY;
const YEAR = 365 * DAY;

export default function formatRelativeTime(dateStr?: string) {
  if (!dateStr) return "";
  const then = new Date(dateStr).getTime();
  const now = Date.now();
  const diffInSeconds = Math.floor((then - now) / 1000);
  const abs = Math.abs(diffInSeconds);

  if (abs < 5) return "just now";
  if (abs < MIN) return rtf.format(Math.round(diffInSeconds), "second");
  if (abs < HOUR) return rtf.format(Math.round(diffInSeconds / MIN), "minute");
  if (abs < DAY) return rtf.format(Math.round(diffInSeconds / HOUR), "hour");
  if (abs < WEEK) return rtf.format(Math.round(diffInSeconds / DAY), "day");
  if (abs < MONTH) return rtf.format(Math.round(diffInSeconds / WEEK), "week");
  if (abs < YEAR) return rtf.format(Math.round(diffInSeconds / MONTH), "month");
  return rtf.format(Math.round(diffInSeconds / YEAR), "year");
}

