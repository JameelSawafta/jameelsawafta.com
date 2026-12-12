# jameelsawafta.com

Personal site of Jameel Sawafta. Static [Astro](https://astro.build) site in English (`/`) and Arabic (`/ar/`, right-to-left), served by a Cloudflare Worker with static assets. GitHub data is fetched at build time; the site is rebuilt on every push to `main` and once a day.

## Change content

All hand-written content lives in two files. Each text has an English and an Arabic version side by side (`{ en: '…', ar: '…' }`).

| What | Where |
| --- | --- |
| Name, role, tagline, "Now" lines, email, links | `src/content/site.ts` → `profile` |
| About text | `src/content/site.ts` → `bio` |
| neofetch card in About (always English, keep values short) | `src/content/site.ts` → `neofetch` |
| GPUI and dwm open-source cards | `src/content/site.ts` → `openSource` |
| Featured projects (order = display order) | `src/content/site.ts` → `featured` |
| Repos hidden from "More on GitHub", how many to list | `src/content/site.ts` → `hiddenRepos`, `moreReposCount` |
| Skills, experience, education, achievements | `src/content/site.ts` → `skills`, `experience`, `achievements` |
| Headings, buttons, page title and description | `src/content/ui.ts` |
| Photo | replace `src/assets/jameel.jpg` (portrait, about 4:5) |
| CV summary (the rest of the CV comes from the same content as the site) | `src/content/site.ts` → `cvSummary` |
| Social preview image and touch icon | `npm run images` after changing the photo (writes `public/og.png`, `public/apple-touch-icon.png`) |
| Colors, fonts, spacing | `src/styles/global.css` (tokens at the top) |

To feature a new repository, add an entry to `featured` with its `owner/name`: stars, language and last update are filled in from GitHub automatically. Pull requests to the repos listed in `openSource.gpui.repos` appear on their own (open and merged; closed-unmerged ones are hidden).

Keyboard shortcuts (dwm style) live in the script in `src/components/Header.astro`: `1`–`6` jump to the numbered sections, `j` / `k` move to the next / previous section, `g` / `G` go to the top / bottom. The footer shows this hint only on devices with a mouse and keyboard.

The CV lives at `/cv/` (`src/components/CvPage.astro`), in English only; the Arabic site links to it too. It is built from the same content as the home page, so there is no separate PDF to keep in sync: open the page and use **Print / Save as PDF** (A4, the print styles hide everything but the sheet). Experience items with `kind: 'work'` go under Experience, `kind: 'education'` under Education.

`:` (or the **terminal** button in the footer) opens a small fake shell (`src/components/Terminal.astro`) with commands like `help`, `whoami`, `neofetch`, `ls`, `cat <project>`, `oss`, `skills`, `contact`, `cd <section>`, `cv` and `lang`. It prints only data from `src/content/site.ts`, built into the page; nothing is fetched. Add a command by adding an entry to the `commands` object.

`theme <name>` in that terminal switches the colours (`default`, `gruvbox`, `nord`, `catppuccin`, `tokyo-night`) and remembers the choice in the browser. Every colour on the site is a CSS variable at the top of `src/styles/global.css`; each theme is a `:root[data-theme='…']` block there. To add one, copy a block and add its name and background to `src/lib/themes.ts`.

`curl jameelsawafta.com` (also wget and HTTPie, on http or https) prints a coloured plain-text version of the site instead of HTML. It is built from the same content by `src/pages/cli.txt.ts` into `dist/cli.txt`, and the Worker serves it when a terminal client asks for `/`. Try it locally with `npm run build && npx wrangler dev`, then `curl localhost:8787`.

In Arabic text, Latin words such as `C#` or `.NET` are isolated automatically (`src/lib/bidi.ts`), so they read correctly inside right-to-left sentences.

## GitHub data

`scripts/fetch-github.mjs` runs before every build and writes `src/data/github.json` (not committed):

- REST API: public repositories, the featured repos and the pull requests.
- GraphQL (needs a token): pinned repositories and the contribution calendar. In GitHub Actions the built-in `GITHUB_TOKEN` is used. Without a token these two parts are skipped.

Nothing is fetched in the browser and no token reaches the site.

## Develop

Requires Node.js 22.18 or newer.

```sh
npm install
npm run dev          # http://localhost:4321 (fetches GitHub data once if missing)
npm run fetch:github # refresh the data; optional: GH_TOKEN=$(gh auth token) npm run fetch:github
npm run build        # fetch data + build into dist/
npm run preview      # serve dist/ through the Worker locally (wrangler dev)
npm run format       # prettier
```

## Deploy

`.github/workflows/deploy.yml` builds and deploys on every push to `main`, every day at 03:17 UTC, and on demand (Actions → Build and deploy → Run workflow).

The Worker (`worker/index.ts`, configured in `wrangler.jsonc`):

- serves `dist/` as static assets, with `404.html` for unknown paths;
- redirects `www.jameelsawafta.com` and plain `http://` to `https://jameelsawafta.com` (301, path and query kept);
- adds security headers and long-lived caching for the fingerprinted files in `/_astro/`.

`jameelsawafta.com` and `www.jameelsawafta.com` are attached as Workers Custom Domains: Cloudflare creates their DNS records on the first deploy. No other DNS record is touched (MX, SPF, the `cf2024-1._domainkey` DKIM record and the `lifeos` tunnel stay as they are).

### One-time setup

1. In the Cloudflare dashboard, create an API token from the **Edit Cloudflare Workers** template, limited to your account and the `jameelsawafta.com` zone.
2. In the GitHub repository, open **Settings → Secrets and variables → Actions** and add:
   - `CLOUDFLARE_API_TOKEN`: the token from step 1;
   - `CLOUDFLARE_ACCOUNT_ID`: your account ID (shown on the Workers & Pages overview page).
3. Push to `main`, or run the workflow by hand.

No secret is stored in this repository.

### Notes

- GitHub pauses scheduled workflows in a repository with no activity for 60 days. If the daily rebuild stops, re-enable it under Actions (or push any commit).
- If a deploy fails with a conflict on a hostname, an older DNS record for `jameelsawafta.com` or `www` already exists: remove that one record and deploy again.
