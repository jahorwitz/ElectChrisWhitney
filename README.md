# Elect Chris Whitney

Campaign website for Chris Whitney, candidate for Susquehanna County Commissioner in 2027.

It is one static page built with React, TypeScript and Vite. The build renders the page to
plain HTML, so it loads quickly on slow connections and needs no server.

## Run it

You need Node 22.18 or newer and pnpm.

```bash
pnpm install
pnpm dev
```

| Command        | What it does                                              |
| -------------- | --------------------------------------------------------- |
| `pnpm dev`     | Local site that updates as you edit                       |
| `pnpm build`   | Finished site in `dist/`                                  |
| `pnpm preview` | Serves `dist/` locally                                    |
| `pnpm check`   | Lint, types, tests and build; the same checks GitHub runs |

## Change the content

| To change                                          | Edit                                 |
| -------------------------------------------------- | ------------------------------------ |
| Name, email, mailing address, LinkedIn             | `src/content/site.ts`                |
| Opening line, businesses, pillars, petition events | `src/content/campaign.ts`            |
| Voting dates, links, county office                 | `src/content/election.ts`            |
| Questions for Chris                                | `src/content/review-notes.ts`        |
| Everything else                                    | The matching file in `src/sections/` |

Voters act on the information in `election.ts`. Change it only from the official sources listed
at the top of that file.

### Review notes

Yellow numbered tags mark anything Chris needs to confirm or send. To close one, update the
content, delete the note from `review-notes.ts`, and remove the `<NoteTag>` that TypeScript then
reports. When the last note is gone, the tags, list and draft bar disappear.

## Deploy

`.github/workflows/site.yml` checks every push and, once GitHub Pages is on, deploys `main`.

1. GitHub Pages needs a public repository on the Free plan, or GitHub Pro for a private one.
2. In **Settings → Pages**, set the source to **GitHub Actions**.
3. Push to `main`, or run the **Site** workflow by hand.

Drafts tell search engines not to list them, but anyone with the link can open them.

## Launch

1. Close every review note.
2. In **Settings → Pages**, set the custom domain to `electchriswhitney.com`.
3. In GoDaddy's DNS settings, remove the parked records for `@` and `www`, then add:

   | Type  | Name  | Value                 |
   | ----- | ----- | --------------------- |
   | A     | `@`   | `185.199.108.153`     |
   | A     | `@`   | `185.199.109.153`     |
   | A     | `@`   | `185.199.110.153`     |
   | A     | `@`   | `185.199.111.153`     |
   | CNAME | `www` | `jahorwitz.github.io` |

4. When GitHub says the domain is ready, turn on **Enforce HTTPS**.
5. In **Settings → Secrets and variables → Actions → Variables**, set `SITE_STAGE` to `live`, then
   run the **Site** workflow. The build stops if any review note is still open.
