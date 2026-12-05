# SEO changelog

Full-site SEO, AEO and GEO pass, 1 December 2026. Run with the
`seo-guru-turnaround` skill in Mode B (direct implementation), against the
218-page local build and against production.

Nothing here was deployed or pushed. See "Still needs a human" at the end.

---

## The finding that matters

**Google is serving the pre-rebuild site.** A search for this domain on
1 Dec 2026 surfaced one page, `/about/`, and the copy returned described
"$250,000 in ad spend across 40+ client accounts" and "based in Dhaka,
Bangladesh". Both were superseded on 30 Nov: `facts.ts` holds $1M+ and
30+ clients, and `identity.location` is "Working globally". A second
search for the medspa positioning returned no medspa content from the
domain at all.

So the site is not losing on page quality or on technical hygiene. It is
losing because almost none of it has been crawled since the rebuild, and
what has been crawled is stale. **The single highest-value action is still
the Search Console Domain property, which only Arshad can create.**
Everything below is worth doing and none of it substitutes for that.

Caveat on method: a `site:` query through a search tool is not a reliable
indexed count. The reliable observation is narrower and still decisive:
what the engine serves for this domain is pre-rebuild copy.

---

## Changed

### Titles: 23 were over 60 characters, now 0
Google truncates around 60 and `Base.astro` appends " | Arshad Hossain"
(17 characters), so `seoTitle` has a 43-character budget. The page-specific
parts were running 44 to 51.

Rewritten across `src/content/cases/*.mdx`, `src/content/posts/*.mdx`,
`src/pages/services/seo/`, `/blog/`, `/cases/`, `/benchmarks/`, both
benchmark pages, `/free-audit/` and the homepage. Longest rendered title
is now exactly 60. No duplicates.

Six of those rewrites initially dropped a real figure ("12,813", "in
Canada", "a month", "organic", "in 7 days", "zero to"). The critique pass
caught it and all six were rewritten to keep every fact. Each dropped
fact was then verified still present in the rendered page body.

Two further fixes fell out of this:
- `/cases/` published "11 case studies", a portfolio total. CLAUDE.md
  forbids counts because the site does not show all of Arshad's work.
- `/cases/gettakaful/` read "canada" lowercase.
- `/about/` rendered "About Arshad Hossain | Arshad Hossain". Now
  "About Arshad Hossain, Meta Ads and SEO specialist".

### Two enforcement changes, so this cannot come back
- `src/content.config.ts`: `seoTitle` cap moved from `max(60)` to
  `max(43)`, which is what actually keeps the rendered title inside 60.
- `tools/check_launch.py`: the title check was a **warning at 70**. It is
  now a **failure at 60**, which is why 23 pages had drifted past it
  unnoticed.

### Schema
- **`Article.image` on all 11 case studies.** They had `headline`,
  `author`, `publisher` and `about` but no image, which forfeits
  rich-result eligibility. Each now points at the receipt screenshot the
  case's number came from, resolved through Astro's image pipeline with
  `getImage()` so the URL is the one actually served. Verified the file
  exists in `dist/` rather than assumed.
- **`Person.image`** added to the sitewide Person node. The brand name is
  contested: searches return a Wikipedia entity of the same name plus
  several unrelated marketers. An image is one of the few entity
  disambiguation signals available from the site itself.
- **`updatedDate`** added to the cases schema as optional, feeding
  `Article.dateModified` when set. Left unset: see below.
- `og:image` deliberately NOT switched to the case screenshots.
  `og-default.png` is drawn at 1200x630 for social cards; an Ads Manager
  screenshot is the wrong shape and would crop badly in a share preview.

### Copy and links
- Two meta descriptions trimmed under 155 (`/services/`, one UAE page).
- Two vague internal anchors replaced: "here" and "this page" told Google
  and a screen reader nothing. Now "how that cost per lead fell" and
  "Meta Ads management".

### New: IndexNow submission (`tools/submit_indexnow.py`)
Google has no push API for ordinary pages, so for Google the answer is
Search Console. IndexNow covers the other half: Bing's index, which feeds
Microsoft Copilot, and Copilot citations are a stated goal of this site.

    python3 tools/submit_indexnow.py --dry-run   # see what would be sent
    python3 tools/submit_indexnow.py             # submit every sitemap URL

The key file in `public/` is public by design, is how IndexNow proves
domain control, and does not need rotating. **Run it only after a deploy**:
the script samples URLs with HEAD and refuses to submit if any is not yet
live, because submitting a 404 teaches the engine the page is dead.

---

## Deliberately not changed

- **Sitemap `lastmod`.** Still absent. Accurate per-page dates do not
  exist for most pages, and a build-date stamp on all 209 would be
  inaccurate, which is exactly when Google ignores the field. The previous
  git-mtime approach caused a two-commit CI dance (recorded in the project
  memory) and is not worth reintroducing for a hint that matters far less
  than the Search Console property.
- **`Article.datePublished` on case studies.** The cases were first
  published on the old hand-written site and those dates were never
  recorded (TODO-ARSHAD.md item 1). Guessing one to win a rich result is
  the invented fact the whole site is built to avoid.
- **`/About/` uppercase returns 404.** Google does not invent case
  variants; a case-insensitivity rule is surface area for no gain.
- **robots.txt.** Already allows every AI crawler deliberately and
  references the sitemap. Left exactly as it is.
- **Empty `alt` on decorative portraits.** My first audit pass reported
  these as missing alt text. That was wrong: Astro renders `alt=""` as a
  bare `alt` attribute, and an empty alt is correct for an image beside a
  visible caption. The auditor was fixed, not the site.

---

## Audited clean, worth protecting

209 indexable pages with: 0 broken internal links, 0 orphans, 0 pages
deeper than 3 clicks, 0 duplicate titles, 0 duplicate descriptions, 0 thin
pages, 0 invalid JSON-LD, 0 dangling schema `@id` references. Every page
has exactly one h1, a self-referencing absolute canonical, viewport, lang,
og:image, twitter:card and GA4. Production canonicalisation is a single
308 hop from http, from the apex and from the non-trailing-slash form. No
file over 200 KB. llms.txt is 1,138 words and carries the CC BY 4.0
citation licence.

---

## Still needs a human

1. **Search Console Domain property, then submit the sitemap.** This is
   the fix for the root cause and it has been open since Aug 2026.
   Everything in this changelog is secondary to it.
2. **Deploy, then run `python3 tools/submit_indexnow.py`.** In that order.
3. **Reciprocal `sameAs`:** make the LinkedIn and Upwork profiles link
   back to `/about/`. That is what turns a schema claim into a confirmed
   entity, and it is the other half of the brand-name disambiguation.
4. **Real dates for the case studies**, or a decision that they stay
   absent. TODO-ARSHAD.md item 1.

---

## Second pass, same day: the `/seo` skill (claude-seo v2.5.0)

Cross-checked the work above with an independent toolchain. It agreed on
the clean bill of technical health and then flagged two things my own pass
had scored as fine, because its thresholds are stricter than the ones I
had written into `check_launch.py`.

### Changed
- `/about/` meta description was 83 characters and was just
  `identity.onelinePosition`, which is also Base's default. Now 146
  characters and specific to the page.
- `/cases/hills-harvest/` description 91 to 154 characters.
- **`Content-Signal` declared in robots.txt** (`search=yes, ai-input=yes,
  ai-train=yes`). The agent-readiness audit flagged it as the one P1 gap
  that is a real declaration. The stance was already in the comments; this
  makes it machine-readable.
- Recorded in CLAUDE.md that **Google retired FAQ rich results for all
  sites on 7 May 2026.** The 182 `FAQPage` nodes stay, because the FAQs are
  real and visible, but the justification for adding more is gone and no
  confirmed AI-citation benefit should be claimed.

### Flagged, not changed: the location pages hit a hard stop
The skill's quality gates put a **WARNING at 30 location pages and a HARD
STOP at 50, requiring explicit justification on three counts.** This build
has **176**. Measured against the three:

| Requirement | This site |
| --- | --- |
| Legitimate business presence in each location | **No.** No premises anywhere, by design |
| Unique content strategy per page | Partly. Tier copy and per-market records |
| Local signals (GBP, local reviews) | **No.** No Google Business Profile |

It also wants **60%+ unique content per location page**. Measured: median
49.2% unique, worst pair 24.7% (Delaware vs New Hampshire SEO). **11,363
of 15,400 location-page pairs fall below 60% unique.**

My own duplicate gate (warn 76%, fail 80% on 8-gram containment) is more
permissive than this standard and passes the same pages. Both numbers are
correct; they measure the same overlap against different thresholds. The
honest reading is that the location set sits inside my gate and outside a
conventional SEO one.

Not acted on unilaterally: Arshad chose this scope twice, on 30 Nov for the
UAE and 1 Dec for the US, each time after the doorway risk was put to him
in writing. The decision is his. The proportionate mitigation, if he wants
one, is in the report: index where there is proof or measured demand,
noindex the rest until Search Console justifies them.

### Unavailable
- **Core Web Vitals.** PageSpeed Insights returned HTTP 429 (shared quota
  exhausted, no API key configured), so no lab or field data was obtained.
  Not estimated. Observed proxies only: no file over 200 KB, static HTML,
  two stylesheets, fonts self-hosted and preloaded.
- Two blog posts fall under the 1,500-word gate: `local-seo-clinic-page-one`
  and `messenger-ads-bangladesh`. Expanding them needs Arshad's material,
  not mine.

---

## Deployed, 1 December 2026

Pushed to `main` as `b27acb4` (US location pages) and `b450fed` (SEO
fixes). Vercel deployed both. Verified live:

- **209 URLs in the sitemap, up from 49.** 161 US, 17 UAE.
- Spot-checked 200s across the new set: `/usa/`, `/usa/wyoming/seo/`,
  `/usa/alaska/meta-ads/`, `/usa/texas/el-paso/meta-ads/`,
  `/uae/dubai/seo/`, `/contact/`, `/about/`.
- `/services/messenger-ads/` still 308s to the Meta Ads page.
- `Content-Signal: search=yes, ai-input=yes, ai-train=yes` serving.
- `/about/` title now "About Arshad Hossain, Meta Ads and SEO specialist",
  and the live page does not contain the superseded $250,000 figure. That
  figure exists only in Google's cached copy, which is the whole problem.

### IndexNow: submitted
`python3 tools/submit_indexnow.py` returned **HTTP 200, 209 URLs
accepted**. The first attempt returned 403 `SiteVerificationNotCompleted`,
which is Bing's asynchronous check of the key file rather than a
misconfiguration: the key file was already serving 200 with the correct
contents. A retry about a minute later succeeded. The script now says that
instead of blaming the key file.

Bing feeds Microsoft Copilot, so this is the AI-citation half of the
indexation problem handled.

### Search Console: NOT done, and not something I can do
No Google credentials are configured on this machine (`google_auth.py
--check` reports tier -1, nothing present), and creating plus verifying a
property requires signing in as Arshad. Steps are in TODO-ARSHAD.md item
9. Until that is done, the Google half of the stale-index problem is
untouched, and it is the larger half.

---

## Search Console: done, 1 December 2026

Done through the browser, in the right account. Correcting two things I
got wrong earlier in the day.

### Correction 1: the property existed all along
I reported "no property exists" after checking Search Console. That check
was in the wrong Google account. Chrome was signed into
`smarshadhossain@gmail.com`; the site lives under
`arshadhossain.work@gmail.com`, which holds a **verified URL-prefix
property for `https://www.arshadhossain.com/`** alongside bravezone.ca,
daag-bd.com, prettypartyplatters.com and quill-bill.com. Nothing needed
creating or verifying.

### Correction 2: "almost nothing is indexed" was wrong
The Page indexing report gives the real figures, as of 27 Nov 2026:

- **Indexed: 32**
- **Not indexed: 2**, and the only reason listed is "Excluded by 'noindex'
  tag", which is `/projects/`, `/thanks/` and `/styleguide/` behaving as
  designed.

My earlier claim rested on a `site:` query through a search tool
surfacing one page, and I had labelled that evidence weak. It was weaker
than I thought: 32 pages are indexed, not one. **The stale-index
diagnosis survives, the magnitude did not.** What is indexed is 32 pages
of the pre-rebuild site, and the report predates both the 30 Nov rebuild
and today's deploy.

### What was actually done
1. **Sitemap submitted**: `/sitemap-index.xml`. The Sitemaps report showed
   "Couldn't fetch" immediately afterwards, which is the queued state, not
   a fault: the file serves 200 as Googlebot with 209 `<loc>` entries, and
   within minutes URL Inspection on `/uae/` was already reporting
   `https://www.arshadhossain.com/sitemap-index.xml` as its referring
   sitemap. Google read it; the report lags.
2. **Indexing requested on five URLs**, each confirmed "added to a priority
   crawl queue": `/about/`, `/`, `/usa/`, `/uae/`,
   `/services/meta-ads-management/`. Stopped at five to stay inside the
   daily manual quota.

### What URL Inspection showed, per URL
| URL | Verdict before the request |
| --- | --- |
| `/about/` | Indexed. This is the one serving the "$250,000" copy |
| `/` | Indexed |
| `/services/meta-ads-management/` | Indexed |
| `/uae/` | **Discovered, currently not indexed**, sitemap already detected |
| `/usa/` | **Unknown to Google.** No referring sitemap, no referring page |

`/usa/` is the clean proof of the diagnosis, in Google's own words: 160
pages deployed today that Google had never heard of.

### Still outstanding
- The property is **URL-prefix**, not Domain. It covers
  `https://www.` only. A Domain property via DNS TXT would also cover the
  apex and http. Worth doing, not urgent, since everything 308s to www.
- No Google API credentials, so I still cannot query this from the CLI.
  `/seo google setup` would let me run `inspect-batch` across all 209 URLs
  instead of five at a time.

---

## 5 December 2026: the first medspa case study, and what it changed

The site has led with medspas since the rebuild while its nearest
published proof was a hair and scalp clinic. Arshad supplied two Meta Ads
Manager screenshots for Before & After Wellness Center (Coral Gables,
Miami), which closes that gap on the ads side.

| Change | Where |
| --- | --- |
| New case study, 1,633 words, one screenshot, three receipts | `/cases/before-after-wellness/` |
| Cost-per-lead benchmark goes five accounts to six, new `$9.74` row, citation redated | `/benchmarks/facebook-ads-cost-per-lead/` |
| Proof section now leads with the medspa; El Paso kept below it | `/services/meta-ads-management/` |
| Meta Ads track default case, so every ads location page shows it, and Miami labels it local proof | `src/data/locations.ts`, `src/data/usa-locations.ts` |
| SEO benchmark's medspa caveat narrowed to "this SEO set", linking the ads case | `/benchmarks/seo-and-ai-visibility/` |

Two things worth recording because they are the sort of error this
changelog exists to catch:

- **A market-level `caseSlug` on Florida and Miami was wrong and the
  duplicate-body gate caught it.** The meta-ads track default was already
  the medspa case, so the override only changed the SEO track, putting an
  ads case on an SEO page and pushing `/usa/florida/seo/` and
  `/usa/florida/meta-ads/` to 76% identical. Reverted; back to 0 warnings.
- **The "and it is not a medspa" caveat is now derived from the case's own
  `industry` field** rather than hard-coded, so Nevada and El Paso keep it
  and the medspa does not carry a false one. Removing it outright, which
  is what I did first, silently dropped a true caveat from four pages.

Deployed and submitted to IndexNow (HTTP 200, 8 URLs). The campaign start
date and the current Google review count are still with Arshad: see
TODO item 10.
