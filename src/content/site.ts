export const site = {
  candidate: 'Chris Whitney',
  office: 'Susquehanna County Commissioner',
  /** Also the payee on checks. */
  committee: 'Elect Chris Whitney',
  email: 'info@electchriswhitney.com',
  /** Add the full profile address and the link appears in About. */
  linkedIn: null as string | null,
  mailingAddress: ['PO Box 762', 'New Milford, PA 18834'],
} as const;

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#priorities', label: 'Priorities' },
  { href: '#petition', label: 'Petition' },
  { href: '#invite', label: 'Invite Chris' },
] as const;

export function mailto(subject: string, body = ''): string {
  const query = [`subject=${encodeURIComponent(subject)}`];
  if (body) query.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${site.email}?${query.join('&')}`;
}
