import { describe, expect, it } from 'vitest';
import { generalDates, primaryDates } from '../content/election.ts';
import { dateStatuses, formatKeyDate, todayInPennsylvania } from './dates.ts';

describe('todayInPennsylvania', () => {
  it('uses Pennsylvania’s date, not UTC’s', () => {
    // 11:30 p.m. on May 3 in Pennsylvania is already May 4 in UTC.
    expect(todayInPennsylvania(new Date('2027-05-04T03:30:00Z'))).toBe('2027-05-03');
  });
});

describe('dateStatuses', () => {
  it('points to the first date before anything has started', () => {
    expect(dateStatuses(primaryDates, '2026-12-30')).toEqual(['next', 'later', 'later', 'later']);
  });

  it('includes both the first and last day of the petition window', () => {
    expect(dateStatuses(primaryDates, '2027-02-16')[0]).toBe('now');
    expect(dateStatuses(primaryDates, '2027-03-09')[0]).toBe('now');
    expect(dateStatuses(primaryDates, '2027-03-10')).toEqual(['past', 'next', 'later', 'later']);
  });

  it('counts a deadline day as still open', () => {
    expect(dateStatuses(primaryDates, '2027-05-03')[1]).toBe('now');
  });
});

describe('election dates', () => {
  it('format on the calendar day they name', () => {
    expect(primaryDates.map(formatKeyDate)).toEqual([
      'Feb 16 – Mar 9',
      'May 3',
      'May 11',
      'May 18',
    ]);
    expect(generalDates.map(formatKeyDate)).toEqual(['Oct 18', 'Oct 26', 'Nov 2']);
  });
});
