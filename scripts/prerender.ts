/**
 * Last build step: writes the rendered page into dist/index.html, so visitors on slow
 * connections see everything before any JavaScript loads, and search engines and link
 * previews can read it.
 */
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';

type ServerEntry = {
  render: () => string;
  reviewNotes: readonly { title: string }[];
};

const root = new URL('../', import.meta.url);
const { render, reviewNotes }: ServerEntry = await import(
  new URL('.ssr/entry-server.js', root).href
);

const live = process.env.VITE_SITE_STAGE === 'live';
if (live && reviewNotes.length > 0) {
  const open = reviewNotes.map(({ title }) => `  - ${title}`).join('\n');
  console.error(`Can't build the live site. These review notes are still open:\n${open}`);
  process.exit(1);
}

const siteUrl = (process.env.SITE_URL || 'https://electchriswhitney.com').replace(/\/$/, '');
const base = `/${(process.env.BASE_PATH ?? '').replace(/^\/|\/$/g, '')}/`.replace('//', '/');

const assets = await readdir(new URL('dist/assets/', root));
const headlineFont = assets.find((file) => /^archivo-latin-wdth-normal.*\.woff2$/.test(file));
if (!headlineFont) throw new Error('Headline font missing from dist/assets');

const head = [
  live ? '' : '<meta name="robots" content="noindex, nofollow" />',
  `<link rel="canonical" href="${siteUrl}/" />`,
  `<link rel="preload" href="${base}assets/${headlineFont}" as="font" type="font/woff2" crossorigin />`,
  '<meta property="og:type" content="website" />',
  '<meta property="og:title" content="Chris Whitney for Susquehanna County Commissioner" />',
  '<meta property="og:description" content="Transparency. Partnerships. Fiscal responsibility." />',
  `<meta property="og:url" content="${siteUrl}/" />`,
  `<meta property="og:image" content="${siteUrl}/share.png" />`,
  '<meta name="twitter:card" content="summary_large_image" />',
]
  .filter(Boolean)
  .join('\n    ');

const page = new URL('dist/index.html', root);
const html = await readFile(page, 'utf8');
for (const marker of ['<!--head-->', '<!--app-->']) {
  if (!html.includes(marker)) throw new Error(`dist/index.html is missing ${marker}`);
}
await writeFile(
  page,
  html.replace('<!--head-->', () => head).replace('<!--app-->', () => render()),
);
await rm(new URL('.ssr/', root), { recursive: true });
console.log(
  `Rendered dist/index.html (${live ? 'live' : 'preview'}, ${reviewNotes.length} open notes)`,
);
