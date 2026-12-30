/** Campaign copy. Wording marked by a review note is a draft for Chris to confirm. */

export const intro =
  'She raised her family here and built businesses here. Now she’s running to make county government open, cooperative and careful with your money.';

export const businesses = [
  'Endless Mtn Learning Center',
  'G&W Trucking',
  '706 Tire & Service',
] as const;

export const pillars = [
  {
    name: 'Transparency',
    text: 'You should be able to see what the county decides, what it spends and why, without having to chase the answer.',
  },
  {
    name: 'Partnerships',
    text: 'Townships, boroughs, schools, farms and small businesses all get further when the county works alongside them.',
  },
  {
    name: 'Fiscal responsibility',
    text: 'County money is your money. Every dollar needs a purpose, and every budget should stand up to questions.',
  },
] as const;

export type PetitionEvent = { when: string | null; where: string | null };

/** Fill in `when` and `where` as each event is set. */
export const petitionEvents: readonly PetitionEvent[] = [
  { when: null, where: null },
  { when: null, where: null },
  { when: null, where: null },
];
