/**
 * Voting facts. People will act on these, so change them only from an official source.
 *
 * Dates:        https://www.pa.gov/agencies/vote/elections/upcoming-elections
 * Office:       https://www.susqco.com/departments/voter-registration
 * Closed primary: https://www.pa.gov/agencies/vote/elections/types-of-elections
 * Inactive voters: https://www.pa.gov/agencies/dos/newsroom/pa-routine-list-maintenance-helps-ensure-accurate-voter-rolls
 *                  and 4 Pa. Code § 183.11(f)(3), which lets inactive voters vote and sign petitions
 *
 * Checked December 30, 2026. The state says its dates can change without notice.
 */
export type KeyDate = {
  id: string;
  /** ISO calendar dates, in Pennsylvania time. */
  start: string;
  end?: string;
  label: string;
};

export const primaryDates = [
  { id: 'petition', start: '2027-02-16', end: '2027-03-09', label: 'Sign Chris’s petition' },
  { id: 'register', start: '2027-05-03', label: 'Last day to register or switch party' },
  { id: 'mail', start: '2027-05-11', label: 'Last day to ask for a mail ballot' },
  { id: 'primary', start: '2027-05-18', label: 'Primary election' },
] as const satisfies readonly KeyDate[];

export const generalDates = [
  { id: 'register-general', start: '2027-10-18', label: 'Last day to register' },
  { id: 'mail-general', start: '2027-10-26', label: 'Last day to ask for a mail ballot' },
  { id: 'general', start: '2027-11-02', label: 'General election' },
] as const satisfies readonly KeyDate[];

export const voterLinks = {
  checkStatus: 'https://www.pa.gov/agencies/vote/voter-registration/check-my-registration-status',
  register: 'https://www.pavoterservices.pa.gov/Pages/VoterRegistrationApplication.aspx',
  mailBallot: 'https://www.pa.gov/services/vote/apply-for-a-mail-in-or-absentee-ballot',
  pollingPlace: 'https://www.pa.gov/services/vote/find-your-local-polling-place',
  county: 'https://www.susqco.com/departments/voter-registration',
} as const;

export const electionOffice = {
  name: 'County Voter Registration Office',
  street: ['County Courthouse', '31 Lake Avenue', 'Montrose, PA 18801'],
  mail: 'PO Box 218, Montrose, PA 18801',
  phone: '570-278-6697',
  hours: 'Mon–Fri, 8:30 a.m. to 4:30 p.m.',
} as const;
