# realnits

Source for [nithissh7.github.io](https://nithissh7.github.io): security research write-ups and a ledger of disclosed CVEs. Built with [Astro](https://docs.astro.build) on the [AstroPaper](https://github.com/satnaing/astro-paper) theme, deployed to GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`).

## Commands

| Command | What it does |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npx astro dev --background` | Dev server at `localhost:4321` (`astro dev stop` / `status` / `logs` to manage it) |
| `npm run build` | Type-check, build to `dist/`, index with Pagefind and copy the index into `public/pagefind` |
| `npm run preview` | Serve the build locally |

Search and dynamic OG images only work against a build (`npm run build && npm run preview`). After changing how Markdown or Shiki renders (`astro.config.ts`), restart the dev server with `--force`.

## Writing a post

Add `src/content/posts/<slug>.md`. The file name is the URL: `/blog/<slug>/`.

```yaml
---
title: "endsWith Considered Harmful: Reversing CVE-2026-49869 in Kestra"
description: "One or two sentences. Shown under the title, in lists, in search results and link previews."
pubDatetime: 2026-10-01T00:00:00.000Z
modDatetime: 2026-10-05T00:00:00.000Z   # optional: shows "Updated"
tags:                                    # slugs; display names live in src/utils/tags.ts
  - vulnerability-research
  - cve
featured: true                           # optional: pinned under "Featured" on the home page
draft: true                              # optional: keeps the post out of the build
author: Nithissh                         # optional; defaults to the site author
---

```

Dates are formatted in IST (`Asia/Kolkata`). A post is published from the start of its `pubDatetime` day in that timezone.

### Conventions in the body

- **Headings** start at `##`. The table of contents is generated automatically beside the post on wide screens and behind a floating button on smaller ones.
- **Code** always gets a language. Extras go after it on the fence line:
  - `file="directory tree"` puts a label on the block (the old `title="…"` syntax still works).
  - Lines can be highlighted with `// [!code highlight]` and marked with `// [!code ++]` / `// [!code --]`.
  - A copy button is added to every block.
- **Diagrams** are fenced `mermaid` blocks, drawn in the browser as they scroll into view. They must fit the reading column: break long labels with `<br/>`.
- **Callouts** use rehype-callouts syntax: `> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`, etc. Plain blockquotes are styled too.
- **Images** go in `src/content/posts/images/<slug>/` and are referenced relatively (`./images/<slug>/01.png`). Clicking an image opens the built-in lightbox.
- **Footnotes** (`[^1]`) render in place.

## Adding a CVE

Add `src/content/cves/cve-YYYY-NNNNN.md`:

```yaml
---
cveId: "CVE-2026-118504"
title: "Gitea <= 28.2.0 - API Issue Mutation Archive Restriction Bypass"   # "Product and versions - Vulnerability"
severity: "Medium"        # Critical | High | Medium | Low | Informational
cvssScore: 6.5            # optional
cvssVector: "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N"   # optional; drawn as the metric breakdown
cvssSource: "GitHub"      # optional: who assigned the score
affectedProduct: "Gitea"
vendor: "Gitea"           # optional
pubDate: 2026-11-01T00:00:00.000Z
references:
  - "https://nvd.nist.gov/vuln/detail/CVE-2026-118504"
description: "One sentence. Used for search engines and link previews."
---

A short note: how it was reported, what was fixed and where.
```

The title is split at `" - "`: the part after it is the headline, the part before it the product line. When a vendor publishes no score, use `externalCvss: { score, source }` and `vendorRating` instead of `cvssScore`. CVEs appear at `/cves/` and `/cves/<file-slug>/`.

## Where things are

```text
src/
├── content/
│   ├── posts/            blog posts + images/ (schemas in content.config.ts)
│   ├── cves/             one Markdown file per disclosed CVE
│   └── pages/about.md    About page
├── pages/
│   ├── index.astro       home (hero, featured, recent writing)
│   ├── blog/             /blog/ list, /blog/<slug>/ posts, dynamic OG images
│   ├── cves/             /cves/ ledger and /cves/<slug>/ detail pages
│   ├── tags/, archives/, search.astro, 404.astro, rss.xml.ts
├── components/           AstroPaper UI components
├── layouts/              Layout.astro, PostLayout.astro
├── scripts/              theme.ts (light/dark), diagrams.ts (lazy Mermaid)
├── styles/               global.css, theme.css (palette), typography.css
├── utils/                tags.ts (display names), cve.ts (CVSS helpers),
│                         remarkMermaid.js, transformers/fileName.js, …
└── custom/               Head.astro, BodyEnd.astro, PostEnd.astro hooks
astro-paper.config.ts     site title, URL, socials, share links, features
astro.config.ts           Markdown pipeline, Shiki themes, redirects
```

`/certifications` redirects to `/about/`; certifications live in the About page.

## Design rules

- AstroPaper layout, palette tuned to the previous site's warm paper / warm near-black ground with one cool accent (`src/styles/theme.css`).
- Body font is AstroPaper's monospace face, Google Sans Code.
- Severity colours (red/orange/amber/green) are reserved for CVE severity, never used for decoration.
- Dates are written and shown in IST.

Theme: [AstroPaper](https://github.com/satnaing/astro-paper) (MIT, see `LICENSE`).
