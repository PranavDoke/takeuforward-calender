export function normalizeDate(date: Date): number {
  const normalized = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return normalized.getTime();
}

export function isSameDay(a: Date | null, b: Date): boolean {
  return !!a && normalizeDate(a) === normalizeDate(b);
}

export function isToday(date: Date): boolean {
  return normalizeDate(date) === normalizeDate(new Date());
}

export function isWithinRange(date: Date, start: Date | null, end: Date | null): boolean {
  if (!start || !end) {
    return false;
  }

  const time = normalizeDate(date);
  const startTime = normalizeDate(start);
  const endTime = normalizeDate(end);

  return time > startTime && time < endTime;
}

export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function formatDateLabel(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
