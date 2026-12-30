import { useSyncExternalStore } from 'react';
import { NoteTag } from '../components/NoteTag.tsx';
import {
  electionOffice,
  generalDates,
  type KeyDate,
  primaryDates,
  voterLinks,
} from '../content/election.ts';
import { dateStatuses, formatKeyDate, todayInPennsylvania } from '../lib/dates.ts';
import { useStickyFit } from '../lib/useStickyFit.ts';

const subscribe = () => () => {};

/** Null while prerendering, so the built page never carries the build day's date. */
function useToday(): string | null {
  return useSyncExternalStore(
    subscribe,
    () => todayInPennsylvania(),
    () => null,
  );
}

function DateList({ dates, today }: { dates: readonly KeyDate[]; today: string | null }) {
  const statuses = today ? dateStatuses(dates, today) : [];
  return (
    <ul className="dates">
      {dates.map((date, i) => {
        const status = statuses[i];
        return (
          <li key={date.id} data-status={status}>
            <span className="dates__when">{formatKeyDate(date)}</span>
            <span className="dates__what">
              {date.label}
              {status === 'next' && <em>Next up</em>}
              {status === 'now' && <em>Now</em>}
              {status === 'past' && <span className="visually-hidden"> (passed)</span>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export function VotingGuide() {
  const today = useToday();
  const ref = useStickyFit<HTMLDivElement>();

  return (
    <aside className="voting" id="voting" aria-labelledby="voting-title">
      <div className="voting__inner" ref={ref}>
        <div className="voting__day">
          <h2 id="voting-title">Primary day is May 18, 2027</h2>
          <p>Polls are open 7 a.m. to 8 p.m. that Tuesday.</p>
        </div>

        <div className="voting__body">
          <div className="voting__block">
            <h3>Check that you can vote</h3>
            <p>
              Pennsylvania’s primary is closed. To vote for Chris in May, you need to be registered
              as a Republican.
            </p>
            <a className="button button--white" href={voterLinks.checkStatus}>
              Check my registration
            </a>
            <a className="voting__link" href={voterLinks.register}>
              Register or switch party
            </a>
          </div>

          <div className="voting__block">
            <h3>Dates to know</h3>
            <DateList dates={primaryDates} today={today} />
            <details>
              <summary>Dates for November</summary>
              <DateList dates={generalDates} today={today} />
            </details>
            <a className="voting__link" href={voterLinks.mailBallot}>
              Ask for a mail ballot
            </a>
            <a className="voting__link" href={voterLinks.pollingPlace}>
              Find my polling place
            </a>
          </div>

          <div className="voting__block">
            <h3>
              Haven’t voted in a while? <NoteTag id="inactive" />
            </h3>
            <p>
              After five years without voting or updating your record, you may be marked inactive.
              You can still vote and sign petitions, but if you keep missing elections your
              registration can be canceled. It’s worth a quick check.
            </p>
          </div>

          <div className="voting__block">
            <h3>Get help in person</h3>
            <address>
              {electionOffice.name}
              {electionOffice.street.map((line) => (
                <span key={line}>{line}</span>
              ))}
              <a href={`tel:+1-${electionOffice.phone}`}>{electionOffice.phone}</a>
            </address>
            <p>
              {electionOffice.hours} <NoteTag id="office-hours" />
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
