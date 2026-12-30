/**
 * Last build step: writes the rendered page into dist/index.html, so visitors on slow
 * connections see everything before any JavaScript loads, and search engines and link
 * previews can read it.
 */
import { readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { site } from '../src/content/site.ts';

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

// GitHub reports http:// until HTTPS is enforced; search engines should only ever see https://.
const siteUrl = (process.env.SITE_URL || 'https://electchriswhitney.com')
  .replace(/^http:/, 'https:')
  .replace(/\/$/, '');
const base = `/${(process.env.BASE_PATH ?? '').replace(/^\/|\/$/g, '')}/`.replace('//', '/');

const assets = await readdir(new URL('dist/assets/', root));
const headlineFont = assets.find((file) => /^archivo-latin-wdth-normal.*\.woff2$/.test(file));
if (!headlineFont) throw new Error('Headline font missing from dist/assets');

// Tells search engines the site's name and who it is about.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: site.committee,
      alternateName: `${site.candidate} for ${site.office}`,
      url: `${siteUrl}/`,
    },
    {
      '@type': 'Person',
      name: site.candidate,
      description: `Republican candidate for ${site.office}, Pennsylvania`,
      url: `${siteUrl}/`,
      ...(site.linkedIn && { sameAs: [site.linkedIn] }),
    },
  ],
};

const head = [
  live ? '' : '<meta name="robots" content="noindex, nofollow" />',
  `<link rel="canonical" href="${siteUrl}/" />`,
  `<link rel="preload" href="${base}assets/${headlineFont}" as="font" type="font/woff2" crossorigin />`,
  '<meta property="og:type" content="website" />',
  `<meta property="og:site_name" content="${site.committee}" />`,
  '<meta property="og:locale" content="en_US" />',
  '<meta property="og:title" content="Chris Whitney for Susquehanna County Commissioner" />',
  '<meta property="og:description" content="Transparency. Partnerships. Fiscal responsibility." />',
  `<meta property="og:url" content="${siteUrl}/" />`,
  `<meta property="og:image" content="${siteUrl}/share.png" />`,
  '<meta property="og:image:width" content="1200" />',
  '<meta property="og:image:height" content="630" />',
  '<meta property="og:image:alt" content="Chris Whitney for Susquehanna County Commissioner, above a drawing of the Starrucca Viaduct" />',
  '<meta name="twitter:card" content="summary_large_image" />',
  `<script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>`,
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

// Drafts get neither file: search engines have to be able to open the page to see its noindex tag.
if (live) {
  await writeFile(
    new URL('dist/robots.txt', root),
    `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  );
  await writeFile(
    new URL('dist/sitemap.xml', root),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}/</loc></url></urlset>\n`,
  );
}

await rm(new URL('.ssr/', root), { recursive: true });
console.log(
  `Rendered dist/index.html (${live ? 'live' : 'preview'}, ${reviewNotes.length} open notes)`,
);
