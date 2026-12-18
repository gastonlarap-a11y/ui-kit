/**
 * Arithmetic on calendar dates written `YYYY-MM-DD`: a day with no time and no zone,
 * what `<input type="date">` holds. Everything is computed in UTC, so no reader's zone
 * or daylight-saving change can move a day. Two dates of this form compare as strings.
 */

const DAY_MS = 86_400_000;
const WRITTEN = /^(\d{4})-(\d{2})-(\d{2})$/;

function partsOf(date: string): [number, number, number] {
  const match = WRITTEN.exec(date);
  if (!match)
    throw new Error(`A calendar date is written YYYY-MM-DD; got "${date}".`);
  return [Number(match[1]), Number(match[2]), Number(match[3])];
}

/** The date as the instant its day starts in UTC, for `Intl.DateTimeFormat`. */
export function toUtc(date: string): Date {
  const [year, month, day] = partsOf(date);
  return new Date(Date.UTC(year, month - 1, day));
}

function written(at: Date): string {
  return at.toISOString().slice(0, 10);
}

export function addDays(date: string, days: number): string {
  return written(new Date(toUtc(date).getTime() + days * DAY_MS));
}

/** The same day in another month, or that month's last when it has no such day. */
export function addMonths(date: string, months: number): string {
  const [year, month, day] = partsOf(date);
  const last = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
  return written(
    new Date(Date.UTC(year, month - 1 + months, Math.min(day, last))),
  );
}

export function startOfMonth(date: string): string {
  return `${date.slice(0, 7)}-01`;
}

/** `0` for Sunday to `6` for Saturday. */
export function weekdayOf(date: string): number {
  return toUtc(date).getUTCDay();
}

/** Today where the reader is: their own clock and zone, not UTC. */
export function todayHere(): string {
  const now = new Date();
  return written(
    new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())),
  );
}
