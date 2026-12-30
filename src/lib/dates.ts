import type { KeyDate } from '../content/election.ts';

export type DateStatus = 'past' | 'now' | 'next' | 'later';

/** Today's calendar date in Pennsylvania, as YYYY-MM-DD, wherever the visitor is. */
export function todayInPennsylvania(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

/** Marks each date as past, happening now, next up, or later. Expects dates in order. */
export function dateStatuses(dates: readonly KeyDate[], today: string): DateStatus[] {
  let nextTaken = false;
  return dates.map(({ start, end = start }) => {
    if (today > end) return 'past';
    if (today >= start) {
      nextTaken = true;
      return 'now';
    }
    if (nextTaken) return 'later';
    nextTaken = true;
    return 'next';
  });
}

// ISO dates parse as UTC midnight, so they must be formatted in UTC to stay on the same day.
const shortDate = new Intl.DateTimeFormat('en-US', {
  timeZone: 'UTC',
  month: 'short',
  day: 'numeric',
});

export function formatKeyDate({ start, end }: Pick<KeyDate, 'start' | 'end'>): string {
  const first = shortDate.format(new Date(start));
  return end ? `${first} – ${shortDate.format(new Date(end))}` : first;
}
