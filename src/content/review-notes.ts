/**
 * Everything Chris still needs to confirm or supply, in page order.
 *
 * Each note shows as a numbered yellow tag next to the text it is about, and again in the
 * list at the bottom of the page. To close one: fix the content, delete the note here, then
 * remove its <NoteTag>. TypeScript points to the tag, and a "live" build fails until the
 * list is empty.
 */
type ReviewNote = { id: string; title: string; ask: string };

export const reviewNotes = [
  {
    id: 'portrait',
    title: 'Main photo',
    ask: 'A waist-up photo of you, looking at the camera, with a plain background so I can place you in front of the bridge. Navy or purple will look great here.',
  },
  {
    id: 'intro',
    title: 'Opening line',
    ask: 'This is a first try. Is this how you would say it? If your team has a slogan, it can go here.',
  },
  {
    id: 'inactive',
    title: 'People who haven’t voted in a while',
    ask: 'You mentioned two years. The state’s rule is five years without voting or updating your record, and even then people can still vote and sign petitions. I used the state’s version. Does your team agree?',
  },
  {
    id: 'office-hours',
    title: 'Courthouse hours',
    ask: 'These are the county’s general hours. Can someone call to confirm they apply to Voter Registration too?',
  },
  {
    id: 'bio',
    title: 'Your story',
    ask: 'Three or four sentences: where you live, what you have done for work, and why you want this job.',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    ask: 'Send me the link to your profile and I’ll add a button here.',
  },
  {
    id: 'family-photo',
    title: 'Family photo',
    ask: 'You with your family, or at one of the businesses. A wide photo works best.',
  },
  {
    id: 'businesses',
    title: 'Family businesses',
    ask: 'Please check the full, official names. For each one, what does it do, what years, and is it still open?',
  },
  {
    id: 'pillars',
    title: 'Your three pillars',
    ask: 'The three names are yours. I wrote the sentences under them, so change anything that does not sound like you. One real county example for each would make them stronger.',
  },
  {
    id: 'quotes',
    title: 'Recommendations',
    ask: 'Pick two or three from LinkedIn, and ask each person if you can use their words and name on your campaign site.',
  },
  {
    id: 'petition-events',
    title: 'Petition signing events',
    ask: 'Date, time and place for all three. They need to fall between February 16 and March 9. Signatures from before or after do not count.',
  },
  {
    id: 'invite',
    title: 'Inviting you to events',
    ask: 'You asked for better wording. Does this sound right?',
  },
  {
    id: 'email',
    title: 'Email address',
    ask: 'info@electchriswhitney.com has to be set up before launch. Mail sent there can go straight to the campaign Gmail.',
  },
  {
    id: 'donation-rules',
    title: 'Donation rules',
    ask: 'Please have your treasurer check this wording. It is based on the state’s campaign finance law.',
  },
  {
    id: 'disclaimer',
    title: '“Paid for” line',
    ask: 'State law calls for a line like this. Is “Elect Chris Whitney” the exact name of your registered committee?',
  },
] as const satisfies readonly ReviewNote[];

export type NoteId = (typeof reviewNotes)[number]['id'];
