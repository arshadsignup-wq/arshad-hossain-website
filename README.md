# arshadhossain.com — v3

Rebuild of the personal site, per `BUILD_PROMPT/arshadhossain-rebuild-prompt.md`.

**Status: Phase 1 of 5 complete, awaiting Checkpoint 1 approval.**
Nothing here is live. The current site is still served from the parent repo.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # -> dist/
npm run preview    # serve the built output, closest to production
```

Node 22+. No other setup; fonts and images are committed.

## What exists so far

| Route | State |
| --- | --- |
| `/` | Hero, proof bar, Selected results. The remaining homepage sections are Phase 2 |
| `/styleguide/` | `noindex`. Colour with measured contrast, type scale, buttons, Receipt + drawer, testimonial, form fields, FAQ |

Three of eleven case studies are migrated (`scalp-shop`, `wardrobe-by-syra`,
`pretty-party-platters`) — enough to prove the Receipt pipeline end to end.

---

## The rules that matter

**1. `src/data/facts.ts` is the only place a headline number may live.**
The old site contradicted itself in five places: it claimed both "4 countries" and
"five countries" *on the same About page*, "12 documented case studies" when there
were 11, and two different totals for the same client's ad spend. Import from
`facts.ts`; never retype a number into a page. The case-study count is derived from
the content collection at build time, never hard-coded.

**2. A number without its receipt does not ship.**
`src/content.config.ts` makes `source`, `dateRange` and `sampleSize` **required** on
every receipt. If a value is genuinely unknown, write `[TODO: ...]` — it renders with
a yellow marker so it looks like a problem, not like data. See `TODO-ARSHAD.md`.

**3. Never write a literal `font-size` or colour.**
Both are tokens in `src/styles/global.css` under `@theme`. The previous site
accumulated 34 ad-hoc font sizes, four of them within half a pixel of each other. If
nothing in the scale fits, question the design before adding a value.

**4. Contrast is measured, never estimated.**
`python3 tools/contrast.py` prints the full matrix to `qa/contrast.txt`. The
styleguide computes its own ratios from the tokens at build time, so it cannot drift
from what ships. Two pairs from the brief's palette failed and were replaced — see
`TODO-ARSHAD.md` §3.3.

---

## Adding content

### A case study
Create `src/content/cases/<slug>.mdx`. The schema will reject it if anything required
is missing, which is the point. Minimum:

```yaml
---
title: "Outcome-led, with the number"
description: "<=155 characters"
caseNumber: "04"
order: 4
client: "Client name"
anonymous: false          # true -> never render a logo
industry: "..."
lane: "clinics"           # clinics | home-services | ecommerce | halal | none
market: "City, Country"
services: ["meta-ads"]    # meta-ads | messenger-ads | seo
period: { start: "...", end: "...", status: "completed" }
headlineMetric: "$86 -> $3.91 cost per lead"
oneLiner: "One sentence you can paste into an email."
receipts:
  - label: "Cost per lead"
    before: "$86"         # optional
    after: "$3.91"
    source: "Meta Ads Manager"      # required
    dateRange: "Mar-Aug 2026"       # required
    sampleSize: "35 campaigns"      # required
    screenshot: "cases/file.webp"   # under src/assets/
    screenshotAlt: "Describe the DATA, not 'screenshot'"
    caveat: "What this number does not show."
---
```

Put the image in `src/assets/cases/`. Astro generates responsive WebP at build.

Always fill `caveat`. The "What I'd flag" habit is the most credible thing on the
site and almost no competitor does it.

### A blog post
`src/content/posts/<slug>.mdx`. Keep the slug identical to the live one — all 37
existing URLs must survive (`TODO-ARSHAD.md` §3.2).

### Updating a stat
`src/data/facts.ts`, and nowhere else. Update `updatedAt` in the same edit — it
renders under the proof bar as "Figures as of ...".

---

## Deploying

**Not yet.** The live site is the parent repo, auto-deploying from `main` with no
staging, so a push there is a production release. Switching the domain to this build
is a deliberate step to take after Checkpoint 4, not a side effect of a commit.

When that happens it needs, at minimum:
- all 37 legacy URLs returning 200 at the same path with a trailing slash;
- `vercel.json` redirects carried across for anything renamed;
- `trailingSlash: 'always'` and `build.format: 'directory'` (already set in
  `astro.config.mjs`) so clean URLs keep working;
- the canonical host staying `https://www.arshadhossain.com` (the apex 308s to it).

---

## Layout

```
src/
  assets/cases/      case screenshots (WebP), optimized at build
  components/
    ui/              Button, Receipt (+ drawer)
    sections/        SiteHeader, SiteFooter, Hero, ProofBar
  content/
    cases/           .mdx — 3 of 11 migrated
    posts/           .mdx — 0 of 8 migrated
    testimonials/    .json — 3, quotes verbatim
  content.config.ts  Zod schemas. The receipt contract lives here
  data/facts.ts      single source of truth for every headline number
  lib/contrast.ts    WCAG maths used by the styleguide
  styles/global.css  @theme tokens: colour, type scale, spacing
  pages/
public/fonts/        4 self-hosted WOFF2, 3 families, 120KB
tools/               contrast.py, extract_facts.py
qa/                  contrast matrix, axe report
_migration/          Phase 0 crawl of the old site + facts-check.md
TODO-ARSHAD.md       every placeholder and applied default
```

`_migration/raw/` (37 crawled pages) is gitignored — reference material, not source.

---

## Measured against the brief's budgets

| Budget (brief 13.4) | Limit | Now |
| --- | --- | --- |
| Homepage first load | 900 KB | **129 KB** |
| JS on content pages | 40 KB gz | **~2 KB**, inlined, no framework runtime |
| Font families / files | 3 / 5 | **3 / 4** (120 KB) |
| axe serious+critical | 0 | **0** on both pages |

Lighthouse has not been run yet — that belongs with Phase 5 QA, against the full set
of templates the brief names.
