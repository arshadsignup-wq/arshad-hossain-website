# CLAUDE.md

Guidance for Claude Code (claude.ai/code) working in this repository.

## What this is

The personal site of Arshad Hossain, an independent Meta Ads and SEO
specialist working globally, leading with medspas and aesthetic clinics.
It exists to win inbound client enquiries via Google and via AI
assistants.

**Astro 7 + Tailwind CSS v4 + MDX, static output.** Rebuilt from scratch
in November 2026, replacing a hand-written static site. The previous site
is in git history before the "Rebuild the site in Astro" commit, and a
crawl of every page it served is in `_migration/raw/` so any figure can
be traced back to what it actually published.

```
npm install
npm run dev       # localhost:4321
npm run build     # -> dist/
npm run preview
python3 tools/check_launch.py   # pre-deploy gate, run against dist/
```

## Deployment: pushing is publishing

**Live at `https://www.arshadhossain.com`, on Vercel, git-connected to
`arshadsignup-wq/arshad-hossain-website`, auto-deploying from `main`.**
There is no staging. A push to `main` is a production release.

- **Canonical host is `www`.** The apex 308-redirects to it. `astro.config.mjs`
  sets `site`, and every canonical, `og:url` and JSON-LD URL derives from it.
- `vercel.json` holds the redirect map and cache headers. **Any time a page
  is renamed or moved, add a 301 to `vercel.json` in the same commit.** An
  old URL from `_migration/urls.txt` may be retired rather than rebuilt,
  but only behind a literal 301: `check_launch.py` accepts that and fails
  on anything else. Never edit `_migration/urls.txt` to make it pass.
  `/services/messenger-ads/` was the first page retired this way.
- `trailingSlash: 'always'` and `build.format: 'directory'` in the Astro
  config must stay in step with `"trailingSlash": true` in `vercel.json`.
- **After deploying, run `python3 tools/submit_indexnow.py`.** It pushes
  the sitemap's URLs to Bing, which feeds Copilot. Google has no
  equivalent push API, so for Google the only lever is the Search Console
  property. The script refuses to submit if the sampled URLs are not live,
  because submitting a 404 teaches the engine the page is dead. The key
  file in `public/` is public by design and never needs rotating.

### Always run the launch check before pushing

`python3 tools/check_launch.py` reads `dist/` and fails on: a URL the old
site served that no longer resolves, a broken internal link, a noindex
page in the sitemap, a missing or over-long meta description, a duplicate
title, a page without exactly one `<h1>`, invalid JSON-LD, a FAQ schema
marking up an answer that isn't visible, a superseded figure, a form
missing its honeypot or `_next`, an unlabelled field, a missing launch
asset, a redirect pointing at a missing page, GA4 on the wrong pages,
**a title over 60 characters**, or **two indexable pages that are
near-copies of each other**.

It exists because a pre-launch crosscheck once found **34 of 37 URLs
returning 404** while the build reported success. The build cannot tell
you the site is missing most of its pages. This can.

## Rules that are not style preferences

### 1. Every number comes from a real client account

Never invent, round or estimate a figure. No fabricated testimonials, no
invented statistics, no made-up credentials. Where a date or a spend was
never recorded, the page says **"Not published"** rather than guessing.

### 2. `src/data/facts.ts` is the single source of truth

Every headline number, the one-line position, the Formspree endpoints and
the GA4 ID live there and nowhere else. Import them; never retype a value
into a page. The old site contradicted itself in five places because it
didn't do this: it claimed both "4 countries" and "five countries" on the
same About page, and "12 documented case studies" when there were 11.

`unconfirmed` holds claims Arshad has not approved. They are `null`, and
the components that would render them stay hidden. Leave them null.

### 3. Receipts, not claims

`src/components/ui/Receipt.astro` is the signature component. The content
schema makes `source`, `dateRange` and `sampleSize` **required** on every
receipt, so a number cannot be published without saying where it came
from, over what window, and on how large a sample. Do not relax that.

Case studies and posts deliberately include what didn't work. That
limitations section is what makes the rest credible.

### 4. No email address anywhere, deliberately

Everything routes through Formspree. Don't reintroduce a `mailto:`.
`identity.email` is `null` until Arshad decides otherwise.

| Form | Endpoint |
| --- | --- |
| `/free-audit/`, service pages, homepage audit block | `https://formspree.io/f/xppazedk` |
| `/contact/` and the homepage contact block | `https://formspree.io/f/xwlekjoj` |

Every form keeps a real `action`/`method` so it works with JS off, plus a
`_gotcha` honeypot, a `_subject`, and a `_next` pointing at a thank-you
page on this domain. Without `_next` a no-JS submit dumps the visitor on
Formspree's own page.

## Design system

- **Warm paper palette**, adapted from webbplus.se. Tokens are in
  `src/styles/global.css`.
- **`--color-orange` (#ff7f47) is a FILL, not a text colour.** It measures
  2.23:1 as text on paper. `--color-orange-ink` (#bd3900) is the text-safe
  accent at 4.98:1. On the dark surface the roles reverse.
- **Never apply an opacity modifier to a text colour.** `text-muted/70` on
  paper is 3.14:1 and fails AA. This shipped three separate times. The
  tokens are already measured at full opacity; if you need a lighter grey,
  add a measured token. There is a header block in `global.css` recording
  all three incidents.
- **Every contrast value is computed, not estimated.** `tools/contrast.py`
  does the measurement. Re-measure before changing any colour.
- **Fonts: Bricolage Grotesque (display), Figtree (body), Caveat (the hand
  note).** Self-hosted in `public/fonts/` as woff2, with the first two
  preloaded. Caveat is decorative and must not block the critical path.
- **Never write a literal `font-size`.** Every one is a `--text-*` token.
- **Tailwind v4 reads theme namespaces.** `rounded-lg` picks up
  `--radius-lg` automatically. The v3 arbitrary-value syntax
  `rounded-[--radius-pill]` silently produces no radius at all: 26 of
  those across 8 files rendered every corner square before anyone noticed.
  Arbitrary values also break on internal spaces, so `border-white/15`,
  never `border-[rgb(255 255 255 / 0.14)]`.
- **Lightning CSS drops a standalone `rotate` property** when a `transform`
  sits beside it. Put the rotation inside the `transform` shorthand. This
  silently removed the hero phones' tilt.
- **No scroll reveal without the `.js` gate.** `.rv` hidden states apply
  only under the `.js` class, and the backstop rescues only elements
  already on screen. A blanket timer reveals the whole page before the
  reader scrolls there, which defeats the animation.

### The hero animation

`src/components/sections/HeroPhones.astro` reproduces the reference site's
11.8-second loop at its exact timings (`TYPE_START` 730ms, `TYPE_SPEED`
63ms, four steps, out at 11121ms, reset at 11824ms). Two lessons are baked
in: "the classes are changing" is not the same as "the viewer can see
something move", and the dramatic motion belongs on the centre phone, not
a dimmed side one.

## Content

- `src/content/cases/` (11), `src/content/posts/` (8),
  `src/content/testimonials/`. Schemas in `src/content.config.ts`, Zod v4.
- **Every slug from the old site must keep working.** `_migration/urls.txt`
  lists all 37, and `check_launch.py` fails if one stops resolving.
- `tools/migrate_posts.py` converts crawled HTML to MDX. Its callout
  handler converts inline tags **before** the blanket tag strip; the
  original order silently deleted 13 links and 2 emphases, leaving
  sentences ending "the narrative version is here .".
- Tone is plain-spoken and specific: short declarative sentences, numbers
  over adjectives, no agency jargon.
- **Titles have a 43-character budget.** `Base.astro` appends
  " | Arshad Hossain" (17 chars), and Google truncates around 60, so
  `content.config.ts` caps `seoTitle` at 43 and `check_launch.py` fails
  any rendered title over 60. The cap used to be 60 and the gate used to
  warn at 70, which is how 23 titles drifted past both. When a title has
  to lose words, lose the qualifier and keep the figure: six rewrites in
  the 1 Dec pass initially dropped "12,813", "in Canada", "a month",
  "organic", "in 7 days" and "zero to", and all six had to be redone.
- **No em dashes.** The old site used zero across ~16,000 words. Recast the
  sentence with a colon, a comma or a full stop. `check_launch.py` warns.
- **No hard-coded counts** of the portfolio ("all 12 case studies"). Not
  all of Arshad's work is on the site, so a total implies completeness.
- **Don't lead a CTA with "your ad account."** Ads pages say ad account,
  SEO pages say site, shared pages lead with the site and name both.
- Prefer the plain conventional section heading over an invented one, and
  don't pair a headline with a long sub-line that carries no information.

## Location pages

### The UAE pages (Phase 1, 30 Nov 2026)

`/uae/` and `/usa/` are regional hubs. Under the UAE hub, every emirate
plus Al Ain has a Meta Ads page and an SEO page: `/uae/<slug>/<track>/`,
generated by `src/pages/uae/[slug]/[track].astro` from the records in
`src/data/locations.ts`. Sixteen location pages, two hubs.

**There are no district or city pages, and that is a decision, not a gap.**
The brief for this build asked for all 45 UAE districts across both
tracks, about 104 pages. Arshad chose the ~20 page version (30 Nov 2026)
because he has no premises in any of these places, which was already his
standing rule from 10 Aug 2026: city pages for cities you are not in read
as doorway pages. **The districts are still named, inside their emirate's
page**, in the `areas` field, where they earn long-tail relevance without
producing fifty near-identical URLs. Promote one to its own page only
when a real client or real demand is behind it, and only with genuinely
different content.

- **No UAE figures anywhere.** No UAE case study, testimonial or cost
  number is published, because none is documented. `facts.countries`
  naming the UAE among the countries reached is the only UAE claim with a
  source behind it. The case section on every location page says in as
  many words that the proof is not local, and the hub has a "what I can
  and cannot show you" block. Do not soften either one; publish a real
  UAE case study instead.
- **Two claims from the brief are deliberately absent.** "Consultations
  rose from 41 to 126 in 7 weeks" for The Scalp Shop is in no receipt in
  this repo and the published figure is 27 website leads across 35
  campaigns. The BrightLocal 2026 statistics ("97% read reviews", "45%
  use AI") are third-party numbers nobody here can verify. Arshad's call,
  30 Nov 2026: leave both out. The competitor section asks the reader to
  run four free checks instead, which is better than a borrowed statistic.
- **`Service` with `areaServed`, never `LocalBusiness` or
  `ProfessionalService`.** Those assert a place of business. `place()` in
  `src/lib/schema.ts` builds the `AdministrativeArea` node. Do not
  "upgrade" this for rich results.
- **Regulators are named, rules are not.** DHA in Dubai, DoH in Abu Dhabi
  and Al Ain, MOHAP in the Northern Emirates. The copy stops at "your
  approved wording comes first" and never quotes a rule, a fee or a
  turnaround, because those change and none of them is ours to state.
- **Watch the duplication.** The first draft reused `FourSteps`,
  `Testimonials`, `WhoYoullWorkWith` and `PromiseSection` whole, which put
  two same-track pages at 81% textual similarity while the rest of the
  site sits near 20%. They are condensed into `LocationTrust.astro` and an
  inline four-step row instead, and the weight moved into `firstMoves`,
  which is written per location and per track. The worst pair now measures
  about 68% on the 8-gram containment check in `check_launch.py`, which
  warns at 72% and fails at 80%. A find-and-replace district page measures
  91% and fails. **If you add a shared section to these pages, re-run the
  gate.**

### The US pages (Phase 2, 1 Dec 2026)

**All fifty states** have a Meta Ads page and an SEO page at
`/usa/<state>/<track>/`, and **thirty major metros** have their own at
`/usa/<state>/<city>/<track>/`. Eighty locations, 160 pages plus the hub,
generated by two routes from `src/data/usa-locations.ts` (types, tier
copy, the fifty-state index) and `src/data/markets/*.ts` (one file per
region). `/usa/` groups all fifty by region and links every one; the
counts in its copy are derived from the data, so they cannot go stale.

The Phase 2 brief asked for all 50 states plus 214 cities: 528 pages.
Arshad settled it in two steps: the demand-led version first, then "all
the states, 30 of the cities" on 1 Dec 2026. **Every state has a page; a
CITY earns one when there is real search demand or a documented client
behind it, plus a market read defensible to an owner who lives there.**
Search Console impressions are the evidence for the next city, not a list.

Five city pages were written and then removed when the count came down to
thirty: Boulder, Park City, Princeton, Franklin and Cambridge. They were
the smallest markets of the thirty-five, and nothing was pushed before
they went, so no redirects were needed. Their arguments survive on the
parent state pages.

A state with no metros renders a different section 4 ("How this state is
served") instead of the metro directory, so those pages are not missing a
section. The economics block renders on every state page either way.

- **State pages and city pages render different sections, deliberately.**
  When both rendered the same ten, a state page and its own largest city
  measured 78% identical. The comparison table, the first three moves, the
  scope list and the four steps are city sections; the metro directory and
  the state-level economics are state sections. If you unify them, the
  gate will fail the build and it will be right.
- **`tierCopy` and `tierCompare` are written three times, once per market
  tier.** That is what stops a Beverly Hills page and a Boise page arguing
  about the same thing. Across 218 pages and roughly 23,000 pairs nothing
  reaches the 76% warning line, against a fail at 80%.
- **`industry` in `usa-locations.ts` holds the only third-party figures on
  the site**: AmSpa's $527 average spend per visit (2024 report, 2023 data,
  10,488 med spas) and BrightLocal's 97% read reviews / 45% use AI (Local
  Consumer Review Survey 2026, 11 Feb 2026, n=1,002). Both were verified
  before publishing, which is why they are here and the brief's other
  figures are not. Each renders with publisher, period and sample, the
  same standard a Receipt has to meet. Import them; never retype.
- **No state medical board is named.** The names were checked and several
  could not be confirmed, and a wrong regulator name on a page read by the
  people who answer to it is worse than no name. `COMPLIANCE` carries the
  substance instead, and it is true in every state.
- **The HIPAA-aware tracking line is a real differentiator, not a
  flourish.** No treatment or condition in a URL or event parameter,
  server-side Conversions API, hashed identifiers. Keep it accurate.
- **Still not published, from the Phase 2 brief:** "consultations rose
  from 41 to 126 in 7 weeks" (no receipt here, contradicted by the
  published 27 website leads) and a "$40 to $80+" US CPM range (no
  source). Both are in TODO-ARSHAD.md awaiting a screenshot.

## Generated assets

`public/og-default.png` and the favicon set are **generated, not
designed**. Regenerate with `python3 tools/make_og.py` and
`python3 tools/make_icons.py`, which read the fonts out of `public/fonts/`
and the palette out of this file's tokens. If the palette changes and
these are not re-run, the social preview silently reverts to the previous
design. The previous OG image also carried superseded figures for months.

## SEO and structured data

- `Person` and `WebSite` are emitted on every page from `Base.astro`. Pages
  add their own node through the `schema` prop, built with the helpers in
  `src/lib/schema.ts`.
- **FAQ rich results are gone, and the markup stays anyway.** Google
  retired FAQ rich results for every site on 7 May 2026, so the 182
  `FAQPage` nodes on this site earn no SERP feature and never will again.
  They are not removed: the visible FAQs answer real questions, the markup
  describes them accurately, and it costs nothing. What changes is the
  justification. **Do not add `FAQPage` to a new page expecting a rich
  result, and do not claim a confirmed AI citation benefit from it**, which
  is unproven. `QAPage` is the right type for genuine user-submitted Q&A,
  which this site does not have.
- **A `FAQPage` may only describe questions visible on the page.** The
  homepage imports its FAQ array from the component that renders it, so
  the two cannot drift. `check_launch.py` verifies every marked-up answer
  appears in the rendered text.
- **noindex and the sitemap must agree.** The `NOINDEX` list in
  `astro.config.mjs` filters the sitemap; `check_launch.py` cross-checks it
  against the `robots` meta each page actually renders. Currently
  `/projects/` (5 thin pages, no commercial intent), the two `/thanks/`
  pages and `/styleguide/`.
- **Three benchmark sets, registered in `facts.ts`.** Cost per lead,
  click-to-Messenger cost, and SEO and AI visibility (added 5 Dec 2026).
  Adding one means adding it to `benchmarks` in `facts.ts`: the hub page,
  `llms.txt` and the citation caveats all read from there. The SEO set is
  the only page on the site carrying first-party AI-citation counts, which
  is the whole reason it exists.
- `/llms.txt` is generated from the content collections and `facts.ts`, so
  it can never advertise a case study that isn't published. It carries the
  CC BY 4.0 licence and, deliberately, the two caveats that must travel
  with the benchmark figures.
- GA4 is `G-9K49EJGCFB`, loaded async and skipped on noindex pages. The
  Meta Pixel stays disabled until a Pixel ID exists.

## Known hazards

- **A `/*/...` path inside a block comment ends the comment.** `/*/thanks/`
  in `astro.config.mjs` broke the config with a syntax error pointing at
  the wrong line.
- **A `<dl>` group may contain only `<dt>` and `<dd>`.** A `<p>` for a
  caption inside the wrapper fails axe's `definition-list` rule; use a
  second `<dd>` and CSS `order`.
- **`perl -pi` mangles UTF-8** unless the encoding layer is set. Use Python
  with explicit `encoding="utf-8"` for any bulk edit.
- **zsh does not word-split unquoted variables.** Use arrays or explicit
  filenames.
- **Client working folders are gitignored** (`cases/`, `projects/`, `*.zip`,
  `*.pdf`). Raw client material must never ship: one dropped file was a
  1.2GB archive containing another client's work.

## The SEO pass, 1 Dec 2026

`SEO-CHANGELOG.md` records a full-site SEO, AEO and GEO audit and what it
changed. The finding worth carrying forward: **the index holds the
pre-rebuild site.** A search on 1 Dec returned `/about/` with "$250,000"
and "Dhaka", both superseded on 30 Nov. The build is clean, so the
bottleneck is crawling, not quality, and the fix is the Search Console
property rather than anything in this repo.

Two audit lessons worth not relearning:

- **Astro renders `alt=""` as a bare `alt` attribute.** A regex looking
  for `alt="..."` reports ten false "missing alt text" errors. An empty
  alt is correct for a decorative portrait beside a visible caption; do
  not "fix" those.
- **A finding is not a finding until it is checked against the rendered
  HTML.** Both false alarms in that pass (missing alt, and `hreflang`
  appearing only in body copy about Arabic pages) came from grepping
  source intent rather than output.

## Outstanding

`TODO-ARSHAD.md` lists what only Arshad can answer: four case studies with
no date range, the medspa proof gap behind the homepage's "#1 in three
months" tile, and the defaults chosen for email, location, pricing and
capacity.

A vendored `copywriting` skill lives at `.agents/skills/copywriting/`
(symlinked into `.claude/skills/`, pinned in `skills-lock.json`).
