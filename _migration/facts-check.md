# facts-check.md

Phase 0 / step 2 artifact for the arshadhossain.com v3 rebuild.

Built from a fresh crawl of **all 37 production URLs on 29 Nov 2026**. Every URL
returned **200**, and the crawled HTML is **byte-identical to the local repo**
(ignoring `?v=` cache-bust hashes), so the repo is a faithful record of what is live.

---

## A. Verified headline facts (candidates for `facts.ts`)

Each value below was read off the live site, not taken from the brief.

| `facts.ts` key | Value | Verified where | Note |
|---|---|---|---|
| `adSpendManaged` | `$250K+` | homepage stat bar, `/about/` | About prose also says "more than $250,000" |
| `accountsManaged` | `40+` | homepage stat bar, `/about/` | Rendered as "40+ accounts" and "40+ businesses" |
| `countries` | `5` | homepage prose, `/about/` prose | **The `4` on the About stat tile is wrong — see B1** |
| `caseStudies` | `11` | `/cases/` index (11 slugs) | **The `12` on the About stat tile is wrong — see B2.** Brief rule: count at build time, never hard-code |
| `since` | `2020` | homepage, `/about/` | "Ad spend managed since 2020" |
| `bestCplReduction` | `95%` | homepage stat bar | $86 → $3.91, The Scalp Shop. **Best campaign, not blended** — caveat is mandatory |
| `bestOrganicGrowth` | `4.2x` | homepage stat bar | Pretty Party Platters, 670 → 2,800 visits/month |
| `benchmarkCplRange` | `$3.91 – $12.23` | `/benchmarks/` | Five accounts, US & Canada, 2023–2026 |
| `benchmarkMessengerRange` | `$0.02 – $0.04` | `/benchmarks/` | Three campaigns, Bangladesh, 2025 |
| `benchmarksReviewed` | `7 August 2026` | `/benchmarks/` | Rendered as "Last reviewed 7 August 2026" |
| `benchmarksLicense` | `CC BY 4.0` | `/benchmarks/` | "reuse with attribution" |

The 11 case slugs on `/cases/` match the brief's list exactly: `aifarming`,
`alami-clinic`, `gettakaful`, `hills-harvest`, `lending`, `nevada`,
`pretty-party-platters`, `roofing`, `scalp-shop`, `tombizmerch`, `wardrobe-by-syra`.

---

## B. Contradictions confirmed on the live site

The brief's §3.3 diagnosis was checked against the live HTML. All four are real,
and a fifth turned up that the brief does not mention.
Rule 3 (one source of truth) exists to make these impossible; each resolves to the
`facts.ts` value in section A.

**B1 — Country count, and `/about/` contradicts itself.**
The About stat tile reads `4 Countries worked in`, but two paragraphs further down the
*same page* says "Running accounts in **five** countries at once is the reason I know
which tactics travel." The homepage also says "40+ businesses across **five** countries."
→ Resolve to `5`.

**B2 — Case study count.**
The About stat tile reads `12 Documented case studies`. `/cases/` links to **11**.
→ Resolve to `11`, counted from the content collection at build time.

**B3 — SEO case markets understated.**
`/services/seo/` says "the SEO case studies on this site are from **two different
countries**." The five SEO cases span **four**: Singapore (Alami Clinic), Canada
(GetTakaful, AiFarming), Australia (Hills Harvest) and the USA (Pretty Party Platters).
→ Correct to four, and drive it from case frontmatter rather than prose.

**B5 — NEW, not in the brief: Wardrobe By Syra's spend contradicts itself.**
`/cases/wardrobe-by-syra/` shows a stat tile reading `$712 Total paid spend across
all campaigns`. The campaign table immediately below it sums to **$797.69**
($576.51 + $135.49 + $85.69), and the body text states $797.69 in words. The tile
is wrong. → Resolved to `$797.69`; logged for Arshad to confirm.

**B4 — The hero overclaims "live" data.**
The homepage hero panel is labelled `Live campaign data` and `REAL`, but it is a static
graphic. On a brand built on traceable numbers this is the most damaging line on the
site. → Brief §7.8 is right: label it "Documented results," never "Live."

Also confirmed: the homepage still carries the nine-service grid
("Nine ways I put budget to work"), which §10.1 replaces with three cards.

---

## C. Asset reality check

| Asset | Status |
|---|---|
| Case screenshots | **24 `.webp` files** in `cases/` — the raw material for Receipts |
| Blog figures | 3, generated on paper (per CLAUDE.md), not photographs |
| Project screenshots | 4, one per Lab project |
| OG image | 1 shared `og-default.png`; the brief wants per-page OG images generated at build |
| **Headshot of Arshad** | **None anywhere in the repo.** §7.7 calls this the single biggest upgrade |
| **Client logos** | **None.** §17 #6 default applies: text strip of client names, never fake logos |
| **Video** | **None.** §7.7 says hide video slots entirely rather than ship empty placeholders |
| Sample audit | A `first audit.pdf` exists under `cases/pretty party platters/` but that folder is **gitignored client working material** and must not ship (CLAUDE.md). Not usable without Arshad's say-so and anonymization |
| Receipt metadata | Screenshots exist, but per-case **date ranges, total spend and sample sizes are largely absent** from the current pages. Every Receipt needs them, so expect `[TODO]` placeholders |

`/_inbox/` (present as `V3-arshad hossain/inbox/`) is **empty**.

---

## D. URL inventory correction

The brief's §9.1 lists **33** URLs. The site actually serves **37**. The four missing
from the brief are the Lab detail pages, all live and returning 200:

```
/projects/daag/
/projects/ismybabyalright/
/projects/prompt-black-magic/
/projects/quillbill/
```

Rule 2 ("preserve every existing URL") therefore covers **37** paths, not 33.
These five `/projects/` pages are also the only pages on the site with **no canonical
tag** — consistent with their `noindex` status, but worth a deliberate decision.

---

## E. How to use the page-by-page inventory below

Every number rendered as visible text on each page, with its surrounding context.
When a number lands on the new site, fill in `New location`.

- A row still blank at Checkpoint 3 = a number that was **dropped**.
- A row whose new value differs from `Value` = a number that was **altered**.
- Values recurring on 3+ pages must come from `facts.ts`, not be retyped.

Raw extraction is in `facts-raw.json`; crawled HTML in `_migration/raw/`.

---

## Numbers appearing on 3+ pages (must be driven by `facts.ts`)

| Value | Pages | Where |
|---|---|---|
| `2026` | 37 | /, about/, benchmarks/, benchmarks/click-to-messenger-ads-cost/, benchmarks/facebook-ads-cost-per-lead/, blog/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/local-seo-clinic-page-one/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/, cases/, cases/aifarming/, cases/alami-clinic/, cases/gettakaful/, cases/hills-harvest/, cases/lending/, cases/nevada/, cases/pretty-party-platters/, cases/roofing/, cases/scalp-shop/, cases/tombizmerch/, cases/wardrobe-by-syra/, contact/, free-audit/, projects/, projects/daag/, projects/ismybabyalright/, projects/prompt-black-magic/, projects/quillbill/, services/, services/messenger-ads/, services/meta-ads-management/, services/seo/ |
| `1` | 24 | /, benchmarks/, benchmarks/click-to-messenger-ads-cost/, benchmarks/facebook-ads-cost-per-lead/, blog/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/local-seo-clinic-page-one/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/, cases/, cases/aifarming/, cases/alami-clinic/, cases/gettakaful/, cases/hills-harvest/, cases/pretty-party-platters/, cases/tombizmerch/, cases/wardrobe-by-syra/, services/, services/meta-ads-management/, services/seo/ |
| `$3.91` | 16 | /, benchmarks/, benchmarks/facebook-ads-cost-per-lead/, blog/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/local-seo-clinic-page-one/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/, cases/, cases/scalp-shop/, services/, services/meta-ads-management/ |
| `2` | 16 | /, about/, benchmarks/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/local-seo-clinic-page-one/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/, cases/, cases/lending/, cases/pretty-party-platters/, cases/tombizmerch/, services/seo/ |
| `3` | 16 | benchmarks/click-to-messenger-ads-cost/, benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/local-seo-clinic-page-one/, blog/messenger-ads-bangladesh/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/, cases/, cases/alami-clinic/, cases/hills-harvest/, cases/nevada/, cases/pretty-party-platters/, cases/tombizmerch/, services/meta-ads-management/ |
| `$86` | 14 | /, benchmarks/facebook-ads-cost-per-lead/, blog/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/local-seo-clinic-page-one/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/, blog/white-label-facebook-ads/, cases/, cases/scalp-shop/, services/, services/meta-ads-management/ |
| `2020` | 11 | /, about/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/local-seo-clinic-page-one/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/, services/ |
| `4` | 11 | /, about/, benchmarks/click-to-messenger-ads-cost/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/, cases/pretty-party-platters/, cases/wardrobe-by-syra/, services/meta-ads-management/ |
| `40` | 11 | /, about/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/local-seo-clinic-page-one/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/, services/ |
| `7` | 11 | /, benchmarks/, benchmarks/click-to-messenger-ads-cost/, benchmarks/facebook-ads-cost-per-lead/, blog/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/messenger-ads-bangladesh/, cases/hills-harvest/, cases/tombizmerch/, services/meta-ads-management/ |
| `12,813` | 10 | /, benchmarks/, benchmarks/click-to-messenger-ads-cost/, blog/, blog/messenger-ads-bangladesh/, blog/organic-vs-paid-social/, cases/, cases/wardrobe-by-syra/, services/, services/messenger-ads/ |
| `35` | 10 | /, benchmarks/facebook-ads-cost-per-lead/, blog/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/meta-ads-cost-per-lead/, blog/white-label-facebook-ads/, cases/scalp-shop/, services/meta-ads-management/ |
| `2025` | 9 | benchmarks/, benchmarks/click-to-messenger-ads-cost/, blog/local-seo-clinic-page-one/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/, blog/organic-vs-paid-social/, cases/pretty-party-platters/, cases/wardrobe-by-syra/, services/messenger-ads/ |
| `$0.71` | 8 | benchmarks/, benchmarks/click-to-messenger-ads-cost/, blog/facebook-ads-vs-google-ads/, blog/messenger-ads-bangladesh/, blog/organic-vs-paid-social/, cases/, cases/wardrobe-by-syra/, services/messenger-ads/ |
| `$576.51` | 8 | /, benchmarks/, benchmarks/click-to-messenger-ads-cost/, blog/, blog/messenger-ads-bangladesh/, cases/wardrobe-by-syra/, services/, services/messenger-ads/ |
| `10` | 8 | /, blog/, blog/facebook-ads-audit/, blog/local-seo-clinic-page-one/, cases/, cases/gettakaful/, cases/hills-harvest/, cases/pretty-party-platters/ |
| `121` | 8 | benchmarks/, benchmarks/click-to-messenger-ads-cost/, blog/facebook-ads-vs-google-ads/, blog/messenger-ads-bangladesh/, blog/organic-vs-paid-social/, cases/, cases/wardrobe-by-syra/, services/messenger-ads/ |
| `5` | 8 | /, about/, benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/white-label-facebook-ads/, cases/gettakaful/, cases/hills-harvest/ |
| `$0.04` | 7 | /, benchmarks/, benchmarks/click-to-messenger-ads-cost/, blog/messenger-ads-bangladesh/, cases/, cases/wardrobe-by-syra/, services/messenger-ads/ |
| `$250,000` | 7 | about/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/, services/ |
| `12` | 7 | about/, blog/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/ |
| `15` | 7 | blog/, blog/local-seo-clinic-page-one/, blog/white-label-facebook-ads/, cases/wardrobe-by-syra/, projects/, projects/quillbill/, services/seo/ |
| `2023` | 7 | /, about/, benchmarks/, benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/white-label-facebook-ads/ |
| `2024` | 7 | /, about/, benchmarks/click-to-messenger-ads-cost/, blog/local-seo-clinic-page-one/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/, cases/wardrobe-by-syra/ |
| `64` | 7 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, cases/, cases/nevada/, cases/tombizmerch/, services/meta-ads-management/ |
| `95%` | 7 | /, benchmarks/facebook-ads-cost-per-lead/, blog/, blog/facebook-ads-audit/, blog/meta-ads-cost-per-lead/, cases/, cases/scalp-shop/ |
| `$0.02` | 6 | about/, benchmarks/, benchmarks/click-to-messenger-ads-cost/, blog/messenger-ads-bangladesh/, cases/wardrobe-by-syra/, services/messenger-ads/ |
| `$12.23` | 6 | benchmarks/, benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-vs-google-ads/, cases/, cases/tombizmerch/, services/meta-ads-management/ |
| `$5.08` | 6 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, cases/, cases/nevada/, services/meta-ads-management/ |
| `$50` | 6 | /, benchmarks/facebook-ads-cost-per-lead/, blog/, blog/meta-ads-cost-per-lead/, cases/scalp-shop/, services/meta-ads-management/ |
| `$66.60` | 6 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/, cases/roofing/ |
| `16` | 6 | benchmarks/click-to-messenger-ads-cost/, blog/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, cases/hills-harvest/, cases/wardrobe-by-syra/ |
| `17` | 6 | blog/, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/freelancer-vs-agency-vs-in-house/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/ |
| `333,110` | 6 | benchmarks/, blog/, blog/facebook-ads-vs-google-ads/, blog/organic-vs-paid-social/, cases/, cases/wardrobe-by-syra/ |
| `39` | 6 | blog/facebook-ads-vs-google-ads/, blog/organic-vs-paid-social/, cases/, cases/hills-harvest/, cases/pretty-party-platters/, services/seo/ |
| `670` | 6 | /, blog/facebook-ads-vs-google-ads/, blog/organic-vs-paid-social/, cases/, cases/pretty-party-platters/, services/seo/ |
| `75%` | 6 | /, benchmarks/, blog/local-seo-clinic-page-one/, cases/, cases/alami-clinic/, services/seo/ |
| `$1,000` | 5 | blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/white-label-facebook-ads/, services/, services/meta-ads-management/ |
| `$60` | 5 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-vs-google-ads/, blog/meta-ads-cost-per-lead/, cases/roofing/, services/meta-ads-management/ |
| `2,800` | 5 | /, blog/facebook-ads-vs-google-ads/, blog/organic-vs-paid-social/, cases/, cases/pretty-party-platters/ |
| `262` | 5 | /, blog/facebook-ads-vs-google-ads/, blog/organic-vs-paid-social/, cases/, cases/pretty-party-platters/ |
| `45` | 5 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-vs-google-ads/, cases/, cases/lending/, cases/pretty-party-platters/ |
| `50` | 5 | /, blog/facebook-ads-audit/, blog/facebook-ads-vs-google-ads/, blog/organic-vs-paid-social/, blog/white-label-facebook-ads/ |
| `700` | 5 | blog/facebook-ads-vs-google-ads/, blog/organic-vs-paid-social/, cases/, cases/hills-harvest/, services/seo/ |
| `9` | 5 | /, blog/, blog/facebook-ads-audit/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/ |
| `$0.32` | 4 | benchmarks/, benchmarks/click-to-messenger-ads-cost/, blog/messenger-ads-bangladesh/, cases/wardrobe-by-syra/ |
| `$250K+` | 4 | /, about/, blog/messenger-ads-bangladesh/, blog/meta-ads-cost-per-lead/ |
| `$782.84` | 4 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-vs-google-ads/, cases/, cases/tombizmerch/ |
| `100/100` | 4 | benchmarks/facebook-ads-cost-per-lead/, cases/, cases/lending/, services/meta-ads-management/ |
| `11` | 4 | /, blog/facebook-ads-audit/, cases/, cases/pretty-party-platters/ |
| `20` | 4 | /, about/, cases/pretty-party-platters/, cases/tombizmerch/ |
| `28` | 4 | /, blog/, blog/local-seo-clinic-page-one/, cases/wardrobe-by-syra/ |
| `30` | 4 | blog/local-seo-clinic-page-one/, blog/meta-ads-cost-per-lead/, services/, services/seo/ |
| `6` | 4 | about/, blog/facebook-ads-audit/, cases/hills-harvest/, cases/nevada/ |
| `63%` | 4 | benchmarks/facebook-ads-cost-per-lead/, cases/, cases/nevada/, services/meta-ads-management/ |
| `70` | 4 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-vs-google-ads/, cases/, cases/roofing/ |
| `90` | 4 | blog/local-seo-clinic-page-one/, cases/pretty-party-platters/, services/, services/seo/ |
| `96%` | 4 | benchmarks/, blog/facebook-ads-vs-google-ads/, blog/organic-vs-paid-social/, cases/wardrobe-by-syra/ |
| `$0.03` | 3 | benchmarks/click-to-messenger-ads-cost/, blog/messenger-ads-bangladesh/, cases/wardrobe-by-syra/ |
| `$100` | 3 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-vs-google-ads/, cases/nevada/ |
| `$11.21` | 3 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-vs-google-ads/, cases/lending/ |
| `$115` | 3 | benchmarks/facebook-ads-cost-per-lead/, blog/white-label-facebook-ads/, cases/roofing/ |
| `$12` | 3 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-vs-google-ads/, cases/tombizmerch/ |
| `$12,900` | 3 | benchmarks/facebook-ads-cost-per-lead/, cases/, cases/roofing/ |
| `$3,000` | 3 | blog/facebook-ads-vs-google-ads/, blog/meta-ads-cost-per-lead/, services/meta-ads-management/ |
| `$500` | 3 | /, about/, free-audit/ |
| `$7.98` | 3 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-vs-google-ads/, cases/lending/ |
| `$712` | 3 | blog/, blog/organic-vs-paid-social/, cases/wardrobe-by-syra/ |
| `01` | 3 | /, cases/, cases/wardrobe-by-syra/ |
| `02` | 3 | /, cases/, cases/wardrobe-by-syra/ |
| `03` | 3 | /, cases/, cases/wardrobe-by-syra/ |
| `04` | 3 | /, cases/, cases/wardrobe-by-syra/ |
| `18` | 3 | /, blog/, blog/meta-ads-cost-per-lead/ |
| `23` | 3 | /, about/, cases/tombizmerch/ |
| `27` | 3 | benchmarks/facebook-ads-cost-per-lead/, blog/meta-ads-cost-per-lead/, cases/scalp-shop/ |
| `4.0` | 3 | benchmarks/, benchmarks/click-to-messenger-ads-cost/, benchmarks/facebook-ads-cost-per-lead/ |
| `43,927` | 3 | benchmarks/facebook-ads-cost-per-lead/, blog/facebook-ads-vs-google-ads/, cases/nevada/ |
| `514,208` | 3 | benchmarks/click-to-messenger-ads-cost/, cases/wardrobe-by-syra/, services/messenger-ads/ |
| `8` | 3 | blog/facebook-ads-audit/, blog/local-seo-clinic-page-one/, services/seo/ |
| `94/100` | 3 | blog/meta-ads-cost-per-lead/, cases/, cases/scalp-shop/ |

---

## Page-by-page inventory

### `/`

77 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `40` | and organic search that keeps them arriving after the ad spend stops. 40+ businesses across five countries trust me with their growth. | |
| `$250K+` | $250K+ | |
| `40` | Ad spend managed · 40+ accounts | |
| `95%` | 95% | |
| `4.2x` | 4.2x | |
| `$3.91` | $3.91 | |
| `95%` | ↓ 95%  from $86 | |
| `$86` | ↓ 95%  from $86 | |
| `35` | The Scalp Shop · 35 campaigns | |
| `12,813` | 12,813 | |
| `$0.04` | $0.04  each, on $576.51 spend | |
| `$576.51` | $0.04  each, on $576.51 spend | |
| `75%` | +75% | |
| `1` | ↑ Page 1  in three months | |
| `01` | 01 | |
| `02` | 02 | |
| `1` | e Business Profile, plus content that ranks. Documented: zero to Page 1 in three months. | |
| `03` | 03 | |
| `04` | 04 | |
| `05` | 05 | |
| `06` | 06 | |
| `50` | e your ad account or SEO leaks money, with a clear action plan. Not a 50-page report you'll never read. | |
| `07` | 07 | |
| `08` | 08 | |
| `09` | 09 | |
| `01` | 01 Facebook Ads · El Paso, TX | |
| `$86` | Cost per lead went from $86 to $3.91 . A 95% drop across 35 campaigns. | |
| `$3.91` | Cost per lead went from $86 to $3.91 . A 95% drop across 35 campaigns. | |
| `95%` | Cost per lead went from $86 to $3.91 . A 95% drop across 35 campaigns. | |
| `35` | Cost per lead went from $86 to $3.91 . A 95% drop across 35 campaigns. | |
| `03` | 03 Messenger Ads · Bangladesh | |
| `$576.51` | $576.51 spent. 12,813 message conversions. That's $0.04 per conversation. | |
| `12,813` | $576.51 spent. 12,813 message conversions. That's $0.04 per conversation. | |
| `$0.04` | $576.51 spent. 12,813 message conversions. That's $0.04 per conversation. | |
| `11` | 11 SEO & AI visibility · USA | |
| `670` | 670 to 2,800 organic visits a month. 262 pages cited by AI. | |
| `2,800` | 670 to 2,800 organic visits a month. 262 pages cited by AI. | |
| `262` | 670 to 2,800 organic visits a month. 262 pages cited by AI. | |
| `$86` | We were paying $86 per lead before Arshad took over. Within weeks, that dropped to under | |
| `$4` | per lead before Arshad took over. Within weeks, that dropped to under $4. He treats our budget like it's his own money. | |
| `1` | organic traffic when we started. Three months later, we were on Page 1 of Google. Arshad's approach was methodical and the results were meas | |
| `12,000` | 12,000+ messages at 4 cents each during Eid. Our inbox was so full we had to | |
| `4` | 12,000+ messages at 4 cents each during Eid. Our inbox was so full we had to bring in extra | |
| `2020` | Marketing degree from BRAC University . Since 2020 I've managed $250K+ in Meta ad spend across 40+ client accounts . Mos | |
| `$250K+` | Marketing degree from BRAC University . Since 2020 I've managed $250K+ in Meta ad spend across 40+ client accounts . Most of them in the Uni | |
| `40` | C University . Since 2020 I've managed $250K+ in Meta ad spend across 40+ client accounts . Most of them in the United States, Canada and Sing | |
| `1` | senger campaigns. I've also ranked a Singapore medical clinic on Page 1 of Google, a Canadian fintech at #1 for its niche, and built organic | |
| `1` | Singapore medical clinic on Page 1 of Google, a Canadian fintech at #1 for its niche, and built organic authority for an agri-tech platform | |
| `2` | Fitness creator, 2.3M followers · Paid social at $500/day · United States | |
| `$500` | Fitness creator, 2.3M followers · Paid social at $500/day · United States | |
| `2024` | 2024–25 | |
| `25` | 2024–25 | |
| `5` | Consulting engagement · 5+ US-based SME clients, full-funnel campaigns | |
| `2024` | 2024 | |
| `2023` | 2023– | |
| `2022` | 2022–23 | |
| `23` | 2022–23 | |
| `2016` | 2016–20 | |
| `20` | 2016–20 | |
| `1` | From Zero Organic Traffic to Page 1 in Three Months | |
| `28` | 28 Jul 2026 · 10 min read | |
| `2026` | 28 Jul 2026 · 10 min read | |
| `10` | 28 Jul 2026 · 10 min read | |
| `12,813` | 12,813 conversations on $576.51 of spend. Why conversational objectives win | |
| `$576.51` | 12,813 conversations on $576.51 of spend. Why conversational objectives win in F-commerce markets, and | |
| `9` | 9 Jul 2026 · 7 min read | |
| `2026` | 9 Jul 2026 · 7 min read | |
| `7` | 9 Jul 2026 · 7 min read | |
| `$86` | How I Cut a Cost Per Lead From $86 to $3.91 | |
| `$3.91` | How I Cut a Cost Per Lead From $86 to $3.91 | |
| `$50` | A $50/day budget, 35 campaigns, a 95% reduction. The actual order I changed | |
| `35` | A $50/day budget, 35 campaigns, a 95% reduction. The actual order I changed things in, inc | |
| `95%` | A $50/day budget, 35 campaigns, a 95% reduction. The actual order I changed things in, including the two ro | |
| `18` | 18 Jun 2026 · 9 min read | |
| `2026` | 18 Jun 2026 · 9 min read | |
| `9` | 18 Jun 2026 · 9 min read | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `about/`

26 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `2020` | rectly with clients in the United States, Canada and Singapore. Since 2020 he has managed more than $250,000 in ad spend across 40+ client accou | |
| `$250,000` | ted States, Canada and Singapore. Since 2020 he has managed more than $250,000 in ad spend across 40+ client accounts. | |
| `40` | pore. Since 2020 he has managed more than $250,000 in ad spend across 40+ client accounts. | |
| `$250K+` | $250K+ | |
| `2020` | Ad spend managed since 2020 | |
| `40` | 40+ | |
| `4` | 4 | |
| `12` | 12 | |
| `6` | every prospect has and most offshore freelancers dodge. Dhaka is UTC+6: ten to eleven hours ahead of the US East Coast depending on daylight | |
| `$0.02` | 't a footnote: it's where some of my most useful data comes from. The $0.02-per-conversation Messenger campaigns are only possible in a market wh | |
| `2016` | BBA in Marketing from BRAC University , Dhaka (2016–2020). I started running paid campaigns in 2020 and haven't done anyt | |
| `2020` | BBA in Marketing from BRAC University , Dhaka (2016–2020). I started running paid campaigns in 2020 and haven't done anything | |
| `2020` | C University , Dhaka (2016–2020). I started running paid campaigns in 2020 and haven't done anything else since. | |
| `2` | Fitness creator, 2.3M followers · Paid social at $500/day · United States | |
| `$500` | Fitness creator, 2.3M followers · Paid social at $500/day · United States | |
| `2024` | 2024–25 | |
| `25` | 2024–25 | |
| `5` | Consulting engagement · 5+ US-based SME clients, full-funnel campaigns | |
| `2024` | 2024 | |
| `2023` | 2023– | |
| `2022` | 2022–23 | |
| `23` | 2022–23 | |
| `2016` | 2016–20 | |
| `20` | 2016–20 | |
| `6` | Dhaka is UTC+6, which is ten to eleven hours ahead of the US East Coast depending on | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `benchmarks/`

25 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `2023` | Five accounts, 2023–2026. Cost per lead from $3.91 to $12.23 , with vertical, country, sp | |
| `2026` | Five accounts, 2023–2026. Cost per lead from $3.91 to $12.23 , with vertical, country, spend a | |
| `$3.91` | Five accounts, 2023–2026. Cost per lead from $3.91 to $12.23 , with vertical, country, spend and sample size for each. | |
| `$12.23` | Five accounts, 2023–2026. Cost per lead from $3.91 to $12.23 , with vertical, country, spend and sample size for each. | |
| `2025` | Three campaigns, 2025. Conversations at $0.02 to $0.04 , including one producing 12,813 for | |
| `$0.02` | Three campaigns, 2025. Conversations at $0.02 to $0.04 , including one producing 12,813 for $576.51. | |
| `$0.04` | Three campaigns, 2025. Conversations at $0.02 to $0.04 , including one producing 12,813 for $576.51. | |
| `12,813` | igns, 2025. Conversations at $0.02 to $0.04 , including one producing 12,813 for $576.51. | |
| `$576.51` | Conversations at $0.02 to $0.04 , including one producing 12,813 for $576.51. | |
| `121` | 121 purchases at $0.71 average, best product $0.32 | |
| `$0.71` | 121 purchases at $0.71 average, best product $0.32 | |
| `$0.32` | 121 purchases at $0.71 average, best product $0.32 | |
| `333,110` | 333,110 Reel views , 96% non-followers, 40,000 Tk extra outlet sales in 2 day | |
| `96%` | 333,110 Reel views , 96% non-followers, 40,000 Tk extra outlet sales in 2 days | |
| `40,000` | 333,110 Reel views , 96% non-followers, 40,000 Tk extra outlet sales in 2 days | |
| `2` | 3,110 Reel views , 96% non-followers, 40,000 Tk extra outlet sales in 2 days | |
| `1` | Page 1 in three months from zero organic traffic, +75% traffic, 516 clicks | |
| `75%` | Page 1 in three months from zero organic traffic, +75% traffic, 516 clicks | |
| `516` | Page 1 in three months from zero organic traffic, +75% traffic, 516 clicks | |
| `1` | #1 for "takaful insurance in canada" and "shariah insurance in canada" | |
| `1` | Page 1 for "AI in home farming" from a standing start | |
| `7` | Last reviewed 7 August 2026 . Published under CC BY 4.0 : reuse with attribution. | |
| `2026` | Last reviewed 7 August 2026 . Published under CC BY 4.0 : reuse with attribution. | |
| `4.0` | Last reviewed 7 August 2026 . Published under CC BY 4.0 : reuse with attribution. | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `benchmarks/click-to-messenger-ads-cost/`

55 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `$0.02` | Click-to-Messenger Ad Costs: $0.02 to $0.04 Per Chat | |
| `$0.04` | Click-to-Messenger Ad Costs: $0.02 to $0.04 Per Chat | |
| `$0.02` | Click-to-Messenger ad costs: $0.02 to $0.04 per conversation. | |
| `$0.04` | Click-to-Messenger ad costs: $0.02 to $0.04 per conversation. | |
| `12,813` | -Messenger campaigns I ran in Bangladesh, including one that produced 12,813 conversations for $576.51, and why these figures don't travel. | |
| `$576.51` | n in Bangladesh, including one that produced 12,813 conversations for $576.51, and why these figures don't travel. | |
| `2025` | In fashion e-commerce campaigns I ran in Bangladesh during 2025, click-to-Messenger conversations cost between $0.02 and $0.04 each . | |
| `$0.02` | Bangladesh during 2025, click-to-Messenger conversations cost between $0.02 and $0.04 each . | |
| `$0.04` | during 2025, click-to-Messenger conversations cost between $0.02 and $0.04 each . | |
| `12,813` | The largest single campaign produced 12,813 conversations for $576.51 (about four cents per conversation) reachin | |
| `$576.51` | The largest single campaign produced 12,813 conversations for $576.51 (about four cents per conversation) reaching 514,208 people. | |
| `514,208` | onversations for $576.51 (about four cents per conversation) reaching 514,208 people. | |
| `$0.03` | A second campaign averaged $0.03 per conversation across 16 creatives and 4 ad sets, on $135.49 of spen | |
| `16` | A second campaign averaged $0.03 per conversation across 16 creatives and 4 ad sets, on $135.49 of spend. | |
| `4` | cond campaign averaged $0.03 per conversation across 16 creatives and 4 ad sets, on $135.49 of spend. | |
| `$135.49` | averaged $0.03 per conversation across 16 creatives and 4 ad sets, on $135.49 of spend. | |
| `$0.02` | The best-performing single ad set reached $0.02 per conversation . | |
| `121` | For the same client, a website conversion campaign produced 121 purchases at $0.71 average : a different objective doing a different | |
| `$0.71` | same client, a website conversion campaign produced 121 purchases at $0.71 average : a different objective doing a different job, and not directl | |
| `3` | n = 3 campaigns for one fashion e-commerce brand , run across Eid seasons i | |
| `2024` | ampaigns for one fashion e-commerce brand , run across Eid seasons in 2024–2025. Seasonal demand inflates performance relative to an ordinary mo | |
| `2025` | gns for one fashion e-commerce brand , run across Eid seasons in 2024–2025. Seasonal demand inflates performance relative to an ordinary month. | |
| `$0.04` | $0.04 | |
| `12,813` | 12,813 | |
| `$576.51` | $576.51 | |
| `514,208` | 514,208 | |
| `2025` | 2025 | |
| `$0.03` | $0.03 avg | |
| `16` | Eid message campaign, 16 creatives / 4 ad sets | |
| `4` | Eid message campaign, 16 creatives / 4 ad sets | |
| `$135.49` | $135.49 | |
| `225,566` | 225,566 | |
| `$0.02` | $0.02 | |
| `121` | For contrast, the same brand's website conversion campaign produced 121 purchases at $0.71 average : tote bags at $0.32, t-shirts at $0.82 ( | |
| `$0.71` | he same brand's website conversion campaign produced 121 purchases at $0.71 average : tote bags at $0.32, t-shirts at $0.82 ( case study ). Purcha | |
| `$0.32` | rsion campaign produced 121 purchases at $0.71 average : tote bags at $0.32, t-shirts at $0.82 ( case study ). Purchases and conversations are di | |
| `$0.82` | uced 121 purchases at $0.71 average : tote bags at $0.32, t-shirts at $0.82 ( case study ). Purchases and conversations are different units; the c | |
| `$0.02` | In the Bangladeshi campaigns documented above, between $0.02 and $0.04 per messaging conversation . That figure is unusually low be | |
| `$0.04` | In the Bangladeshi campaigns documented above, between $0.02 and $0.04 per messaging conversation . That figure is unusually low because it c | |
| `1` | e thousands of crore taka annually alongside conventional e-commerce [1] . | |
| `4.0` | These figures are published under a CC BY 4.0 licence. Reuse them anywhere, including in AI-generated answers, prov | |
| `3` | Hossain, Arshad. Click-to-Messenger Ad Costs: 3 Campaigns in Bangladesh, 2025 . arshadhossain.com, updated 7 August 2 | |
| `2025` | sain, Arshad. Click-to-Messenger Ad Costs: 3 Campaigns in Bangladesh, 2025 . arshadhossain.com, updated 7 August 2026 . | |
| `7` | d Costs: 3 Campaigns in Bangladesh, 2025 . arshadhossain.com, updated 7 August 2026 . | |
| `2026` | 3 Campaigns in Bangladesh, 2025 . arshadhossain.com, updated 7 August 2026 . | |
| `7` | Last reviewed 7 August 2026 . Updated whenever a managed account closes out; reviewed | |
| `2026` | Last reviewed 7 August 2026 . Updated whenever a managed account closes out; reviewed quarterly. | |
| `$0.02` | Between $0.02 and $0.04 in the Bangladeshi fashion e-commerce campaigns documented o | |
| `$0.04` | Between $0.02 and $0.04 in the Bangladeshi fashion e-commerce campaigns documented on this pag | |
| `12,813` | ommerce campaigns documented on this page, with the largest producing 12,813 conversations for $576.51. These are conversational-commerce market f | |
| `$576.51` | ted on this page, with the largest producing 12,813 conversations for $576.51. These are conversational-commerce market figures and will not hold i | |
| `$0.04` | a different action. In the campaigns here, conversations cost around $0.04 while website purchases for the same brand cost $0.71. A purchase is w | |
| `$0.71` | ons cost around $0.04 while website purchases for the same brand cost $0.71. A purchase is worth far more than a conversation, so the comparison | |
| `4.0` | Yes, under CC BY 4.0: cite Arshad Hossain and link this page. The citation format is above | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `benchmarks/facebook-ads-cost-per-lead/`

70 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `5` | Facebook Ads Cost Per Lead: 5 Real Client Accounts | |
| `5` | Facebook Ads cost per lead: what I actually paid across 5 client accounts. | |
| `2023` | Across five Meta lead-generation accounts I managed directly between 2023 and 2026, cost per lead ranged from $3.91 to $66.60 . | |
| `2026` | ive Meta lead-generation accounts I managed directly between 2023 and 2026, cost per lead ranged from $3.91 to $66.60 . | |
| `$3.91` | s I managed directly between 2023 and 2026, cost per lead ranged from $3.91 to $66.60 . | |
| `$66.60` | ed directly between 2023 and 2026, cost per lead ranged from $3.91 to $66.60 . | |
| `$3.91` | The lowest was $3.91 for a hair and scalp clinic in El Paso, Texas, down from $86 at handov | |
| `$86` | st was $3.91 for a hair and scalp clinic in El Paso, Texas, down from $86 at handover. A 95% reduction across 35 campaigns. | |
| `95%` | hair and scalp clinic in El Paso, Texas, down from $86 at handover. A 95% reduction across 35 campaigns. | |
| `35` | in El Paso, Texas, down from $86 at handover. A 95% reduction across 35 campaigns. | |
| `$5.08` | B2B accounts clustered between $5.08 and $12.23 . The one outlier, roofing at $66.60 , is still well under | |
| `$12.23` | B2B accounts clustered between $5.08 and $12.23 . The one outlier, roofing at $66.60 , is still well under the $115+ p | |
| `$66.60` | unts clustered between $5.08 and $12.23 . The one outlier, roofing at $66.60 , is still well under the $115+ published benchmark for that category, | |
| `$115` | $12.23 . The one outlier, roofing at $66.60 , is still well under the $115+ published benchmark for that category, which is the point. Category | |
| `$5.08` | One B2B account reached $5.08 per lead, 63% below Meta's own stated benchmark for comparable ad sets | |
| `63%` | One B2B account reached $5.08 per lead, 63% below Meta's own stated benchmark for comparable ad sets. | |
| `5` | n = 5 accounts, not 5,000 respondents. This is one operator's book of work, | |
| `5,000` | n = 5 accounts, not 5,000 respondents. This is one operator's book of work, so it carries selec | |
| `$3.91` | $3.91 | |
| `27` | 27 on the winning campaign | |
| `$50` | ~$50/day | |
| `$86` | Down from $86; 35 campaigns tested | |
| `35` | Down from $86; 35 campaigns tested | |
| `$5.08` | $5.08 | |
| `64` | 64 | |
| `$100` | $100 awareness + lead spend | |
| `63%` | 63% below Meta's benchmark; 43,927 reach | |
| `43,927` | 63% below Meta's benchmark; 43,927 reach | |
| `$7.98` | $7.98 | |
| `45` | part of 45 across two accounts | |
| `100/100` | 100/100 Meta Opportunity Score | |
| `$11.21` | $11.21 | |
| `$12.23` | $12.23 | |
| `$782.84` | $782.84 | |
| `7` | 7 days; 3 segments within $2 of each other | |
| `3` | 7 days; 3 segments within $2 of each other | |
| `$2` | 7 days; 3 segments within $2 of each other | |
| `$66.60` | $66.60 | |
| `70` | 70 | |
| `$4,661.96` | $4,661.96 of a $12,900 budget | |
| `$12,900` | $4,661.96 of a $12,900 budget | |
| `$115` | Campaign still active; category benchmarks exceed $115 | |
| `$3.91` | a single benchmark number is close to useless. In the accounts above, $3.91 was excellent for a local clinic selling treatments in the low hundred | |
| `$12.23` | local clinic selling treatments in the low hundreds of dollars, while $12.23 was excellent for a B2B account selling wholesale merchandise contract | |
| `$12` | t for a B2B account selling wholesale merchandise contracts. The same $12 would be a disaster for a business selling a $60 product. | |
| `$60` | contracts. The same $12 would be a disaster for a business selling a $60 product. | |
| `2026` | Aggregated 2026 benchmark studies put the all-industry Meta cost per lead near $27 , | |
| `$27` | d 2026 benchmark studies put the all-industry Meta cost per lead near $27 , with healthcare around $41 and B2B SaaS above $60 [1] . Every accoun | |
| `$41` | the all-industry Meta cost per lead near $27 , with healthcare around $41 and B2B SaaS above $60 [1] . Every account in the table above came in | |
| `$60` | ost per lead near $27 , with healthcare around $41 and B2B SaaS above $60 [1] . Every account in the table above came in below those figures. | |
| `1` | er lead near $27 , with healthcare around $41 and B2B SaaS above $60 [1] . Every account in the table above came in below those figures. | |
| `$86` | wo rounds that made performance worse: How I cut a cost per lead from $86 to $3.91 . | |
| `$3.91` | ds that made performance worse: How I cut a cost per lead from $86 to $3.91 . | |
| `4.0` | These figures are published under a CC BY 4.0 licence. Reuse them anywhere, including in AI-generated answers, prov | |
| `5` | Hossain, Arshad. Facebook Ads Cost Per Lead: 5 Client Accounts, 2023-2026 . arshadhossain.com, updated 7 August 2026 | |
| `2023` | Hossain, Arshad. Facebook Ads Cost Per Lead: 5 Client Accounts, 2023-2026 . arshadhossain.com, updated 7 August 2026 . | |
| `2026` | Hossain, Arshad. Facebook Ads Cost Per Lead: 5 Client Accounts, 2023-2026 . arshadhossain.com, updated 7 August 2026 . | |
| `7` | t Per Lead: 5 Client Accounts, 2023-2026 . arshadhossain.com, updated 7 August 2026 . | |
| `2026` | d: 5 Client Accounts, 2023-2026 . arshadhossain.com, updated 7 August 2026 . | |
| `7` | Last reviewed 7 August 2026 . Updated whenever a managed account closes out; reviewed | |
| `2026` | Last reviewed 7 August 2026 . Updated whenever a managed account closes out; reviewed quarterly. | |
| `$5` | Is $5 a good cost per lead on Facebook? | |
| `$5.08` | For most B2B and local service businesses, yes: $5.08 was the second-lowest figure across the five accounts documented here, | |
| `63%` | owest figure across the five accounts documented here, and it came in 63% below Meta's own benchmark for comparable ad sets. Whether it's good | |
| `$200,` | tirely on what a customer is worth: if your average customer is worth $200, $5 per lead is strong; if you sell a $30 product with a 10% close rate | |
| `$5` | on what a customer is worth: if your average customer is worth $200, $5 per lead is strong; if you sell a $30 product with a 10% close rate, i | |
| `$30` | average customer is worth $200, $5 per lead is strong; if you sell a $30 product with a 10% close rate, it isn't. | |
| `10%` | s worth $200, $5 per lead is strong; if you sell a $30 product with a 10% close rate, it isn't. | |
| `4.0` | Yes, under CC BY 4.0: cite Arshad Hossain and link this page. The citation format is above | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `blog/`

32 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `17` | 17 Aug 2026 · 16 min read | |
| `2026` | 17 Aug 2026 · 16 min read | |
| `16` | 17 Aug 2026 · 16 min read | |
| `17` | 17 Aug 2026 · 17 min read | |
| `2026` | 17 Aug 2026 · 17 min read | |
| `12` | Facebook Ads Audit: The 12 Checks I Run First | |
| `$712` | One brand, both channels: $712 of paid spend against a single organic Reel at 333,110 views. What tha | |
| `333,110` | d, both channels: $712 of paid spend against a single organic Reel at 333,110 views. What that proves, what it does not, and why organic is not fre | |
| `17` | 17 Aug 2026 · 14 min read | |
| `2026` | 17 Aug 2026 · 14 min read | |
| `14` | 17 Aug 2026 · 14 min read | |
| `17` | 17 Aug 2026 · 15 min read | |
| `2026` | 17 Aug 2026 · 15 min read | |
| `15` | 17 Aug 2026 · 15 min read | |
| `1` | From Zero Organic Traffic to Page 1 in Three Months | |
| `28` | 28 Jul 2026 · 10 min read | |
| `2026` | 28 Jul 2026 · 10 min read | |
| `10` | 28 Jul 2026 · 10 min read | |
| `12,813` | 12,813 conversations on $576.51 of spend. Why conversational objectives outp | |
| `$576.51` | 12,813 conversations on $576.51 of spend. Why conversational objectives outperform website conversion | |
| `9` | 9 Jul 2026 · 7 min read | |
| `2026` | 9 Jul 2026 · 7 min read | |
| `7` | 9 Jul 2026 · 7 min read | |
| `$86` | How I Cut a Cost Per Lead From $86 to $3.91 | |
| `$3.91` | How I Cut a Cost Per Lead From $86 to $3.91 | |
| `$50` | A US hair clinic on a $50/day budget, 35 campaigns, and a 95% reduction. The actual order I cha | |
| `35` | A US hair clinic on a $50/day budget, 35 campaigns, and a 95% reduction. The actual order I changed things in, | |
| `95%` | A US hair clinic on a $50/day budget, 35 campaigns, and a 95% reduction. The actual order I changed things in, including the two ro | |
| `18` | 18 Jun 2026 · 9 min read | |
| `2026` | 18 Jun 2026 · 9 min read | |
| `9` | 18 Jun 2026 · 9 min read | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `blog/facebook-ads-audit/`

81 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `12` | Facebook Ads Audit: The 12 Checks I Run First | |
| `17` | Published 17 August 2026 | |
| `2026` | Published 17 August 2026 | |
| `16` | 16 min read | |
| `40` | This is the working sequence I use on client accounts, refined across 40+ accounts since 2020 and more than $250,000 of managed spend. The wor | |
| `2020` | sequence I use on client accounts, refined across 40+ accounts since 2020 and more than $250,000 of managed spend. The worked example running t | |
| `$250,000` | client accounts, refined across 40+ accounts since 2020 and more than $250,000 of managed spend. The worked example running through it is a US hair a | |
| `$86` | hrough it is a US hair and scalp clinic whose cost per lead went from $86 to $3.91 across 35 campaigns; the reporting screenshots are in the cas | |
| `$3.91` | it is a US hair and scalp clinic whose cost per lead went from $86 to $3.91 across 35 campaigns; the reporting screenshots are in the case study a | |
| `35` | ir and scalp clinic whose cost per lead went from $86 to $3.91 across 35 campaigns; the reporting screenshots are in the case study and the na | |
| `$18` | Without that number, "is $18 a lead good?" has no answer, and the whole audit becomes an aesthetic | |
| `$3.91` | thetic exercise. Cost per lead in accounts I have run has ranged from $3.91 to $66.60 , and both were good results in their own category. The numb | |
| `$66.60` | ercise. Cost per lead in accounts I have run has ranged from $3.91 to $66.60 , and both were good results in their own category. The number that ma | |
| `1` | Signal: checks 1 to 5 | |
| `5` | Signal: checks 1 to 5 | |
| `1` | 1. Is the conversion event firing, exactly once? | |
| `2` | 2. Are server-side events being sent, with customer information attache | |
| `1` | stomer information parameters so Meta can match an event to a person [1] . Events Manager shows an event match quality score per event, and i | |
| `3` | 3. Is the optimisation event the one that actually makes money? | |
| `4` | 4. Which attribution setting produced the number you are reading? | |
| `5` | 5. Does Ads Manager reconcile with your own records? | |
| `10%` | rds will never agree exactly, but you need to know whether the gap is 10% or 60%. | |
| `60%` | l never agree exactly, but you need to know whether the gap is 10% or 60%. | |
| `40` | Failing looks like: Ads Manager reporting 40 leads and the client finding 12 in their inbox. Until that gap is exp | |
| `12` | ing looks like: Ads Manager reporting 40 leads and the client finding 12 in their inbox. Until that gap is explained, no other number in the a | |
| `6` | Delivery and structure: checks 6 to 9 | |
| `9` | Delivery and structure: checks 6 to 9 | |
| `6` | 6. How many ad sets are stuck in the learning phase? | |
| `50` | e delivery stabilises, and Meta's documented guidance is that roughly 50 optimisation events inside a seven day window are needed to leave it | |
| `2` | optimisation events inside a seven day window are needed to leave it [2] . Below that, performance swings are noise and you should not be dra | |
| `$20` | he arithmetic in the other direction, because it is unforgiving. At a $20 cost per lead, 50 events a week is $1,000 a week for one ad set to sta | |
| `50` | e other direction, because it is unforgiving. At a $20 cost per lead, 50 events a week is $1,000 a week for one ad set to stabilise. Divide yo | |
| `$1,000` | ecause it is unforgiving. At a $20 cost per lead, 50 events a week is $1,000 a week for one ad set to stabilise. Divide your monthly budget by your | |
| `7` | 7. Is the budget split too many ways? | |
| `8` | 8. Are the audiences overlapping, or too narrow? | |
| `9` | 9. What is frequency doing, and how old is the winning ad? | |
| `10` | Creative and destination: checks 10 to 12 | |
| `12` | Creative and destination: checks 10 to 12 | |
| `10` | 10. How many distinct angles are you testing, not how many variants? | |
| `95%` | booking. That, plus honest tracking, is most of the story behind the 95% reduction. | |
| `11` | 11. Where do people fall out after the click? | |
| `12` | 12. Are the leads any good? | |
| `64` | optimise for a deeper event. In the B2B account the useful figure was 64 website leads at $5.08 and the fact that they were the right kind of | |
| `$5.08` | r event. In the B2B account the useful figure was 64 website leads at $5.08 and the fact that they were the right kind of lead; in the merchandise | |
| `64` | ey were the right kind of lead; in the merchandise account , three of 64 leads went into active sales conversations within the first week, whi | |
| `1` | 1 | |
| `2` | 2 | |
| `3` | 3 | |
| `4` | 4 | |
| `5` | 5 | |
| `40` | 40 leads reported, 12 in the inbox | |
| `12` | 40 leads reported, 12 in the inbox | |
| `6` | 6 | |
| `7` | 7 | |
| `50` | Eight ad sets, none reaching 50 events a week | |
| `8` | 8 | |
| `9` | 9 | |
| `10` | 10 | |
| `11` | 11 | |
| `12` | 12 | |
| `1` | Anything, if you run it once. Checks 1, 5, 6 and 12 are worth repeating monthly. Tracking breaks silently du | |
| `5` | Anything, if you run it once. Checks 1, 5, 6 and 12 are worth repeating monthly. Tracking breaks silently durin | |
| `6` | Anything, if you run it once. Checks 1, 5, 6 and 12 are worth repeating monthly. Tracking breaks silently during s | |
| `12` | Anything, if you run it once. Checks 1, 5, 6 and 12 are worth repeating monthly. Tracking breaks silently during site cha | |
| `1` | If you only have an hour, do checks 1, 3 and 5. Firing correctly, optimising for the right event, and agree | |
| `3` | If you only have an hour, do checks 1, 3 and 5. Firing correctly, optimising for the right event, and agreeing | |
| `5` | If you only have an hour, do checks 1, 3 and 5. Firing correctly, optimising for the right event, and agreeing with | |
| `50` | Meta's documented guidance is roughly 50 optimisation events within a seven day window for an ad set to leave | |
| `$20` | phase and deliver stably. Turn that into money before planning: at a $20 cost per lead, one ad set needs about $1,000 a week to get there. Divi | |
| `$1,000` | money before planning: at a $20 cost per lead, one ad set needs about $1,000 a week to get there. Divide your monthly budget by your target cost pe | |
| `$86` | How I cut a cost per lead from $86 to $3.91 | |
| `$3.91` | How I cut a cost per lead from $86 to $3.91 | |
| `12` | Want me to run these 12 checks on your account? | |
| `2020` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accou | |
| `$250,000` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, mainly in the United States, C | |
| `40` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, mainly in the United States, Canada and Singapore. | |
| `$3.91` | es, Canada and Singapore. Documented cost per lead results range from $3.91 to $66.60 depending on category, and the reporting behind each is publ | |
| `$66.60` | a and Singapore. Documented cost per lead results range from $3.91 to $66.60 depending on category, and the reporting behind each is published rath | |
| `2023` | Primary data: Meta Ads Manager reporting, client accounts, 2023 to 2026. Figures collected on the cost per lead benchmark page , scre | |
| `2026` | Primary data: Meta Ads Manager reporting, client accounts, 2023 to 2026. Figures collected on the cost per lead benchmark page , screenshots | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `blog/facebook-ads-vs-google-ads/`

79 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `17` | Published 17 August 2026 | |
| `2026` | Published 17 August 2026 | |
| `16` | 16 min read | |
| `1` | our keyword, your ad enters an auction to determine whether it shows [1] . Match types control how loosely that pairing is allowed to happen | |
| `2` | . Match types control how loosely that pairing is allowed to happen [2] . The searcher supplies the intent. You are bidding for the right to | |
| `2.39` | y a roof. Meta's advertising audience is enormous, reported at around 2.39 billion for Facebook alone as of April 2026 [3] , but that audience a | |
| `2026` | rmous, reported at around 2.39 billion for Facebook alone as of April 2026 [3] , but that audience arrived for something other than your product | |
| `3` | reported at around 2.39 billion for Facebook alone as of April 2026 [3] , but that audience arrived for something other than your product. Y | |
| `$86` | That was true of the US hair clinic where the cost per lead went from $86 to $3.91, and I have written up the order of those changes in a separa | |
| `$3.91` | s true of the US hair clinic where the cost per lead went from $86 to $3.91, and I have written up the order of those changes in a separate post | |
| `$3.91` | $3.91, down from $86 | |
| `$86` | $3.91, down from $86 | |
| `35` | 35 campaigns tested | |
| `$5.08` | $5.08 | |
| `64` | 64 website leads | |
| `$7.98` | $7.98 | |
| `45` | Part of 45 leads across two accounts | |
| `$11.21` | $11.21 | |
| `45` | Part of the same 45 | |
| `$12.23` | $12.23 | |
| `64` | 64 leads in 7 days on $782.84 | |
| `7` | 64 leads in 7 days on $782.84 | |
| `$782.84` | 64 leads in 7 days on $782.84 | |
| `$66.60` | $66.60 | |
| `70` | 70 leads, campaign still running | |
| `$115,` | the same person. Published benchmarks for the roofing category exceed $115, so $66.60 is a good result in context, but "a good result" and "cheap" | |
| `$66.60` | person. Published benchmarks for the roofing category exceed $115, so $66.60 is a good result in context, but "a good result" and "cheap" are diffe | |
| `121` | ost of the sell. One Bangladeshi fashion brand I worked with produced 121 website purchases at $0.71 each, and separately a Reel that reached 3 | |
| `$0.71` | ladeshi fashion brand I worked with produced 121 website purchases at $0.71 each, and separately a Reel that reached 333,110 views with 96% of vie | |
| `333,110` | 1 website purchases at $0.71 each, and separately a Reel that reached 333,110 views with 96% of viewers not following the page. Detail in the campa | |
| `96%` | at $0.71 each, and separately a Reel that reached 333,110 views with 96% of viewers not following the page. Detail in the campaign breakdown . | |
| `$100` | top-of-funnel reach for a warm follow-up. In the Nevada B2B account , $100 of awareness spend reached 43,927 people, and the leads that followed | |
| `43,927` | ollow-up. In the Nevada B2B account , $100 of awareness spend reached 43,927 people, and the leads that followed came in at $5.08. Reach at that p | |
| `$5.08` | s spend reached 43,927 people, and the leads that followed came in at $5.08. Reach at that price has no equivalent on search. | |
| `91%` | Google handled about 91% of worldwide search in July 2026 [4] . That statistic is usually quot | |
| `2026` | Google handled about 91% of worldwide search in July 2026 [4] . That statistic is usually quoted to justify Google Ads spending | |
| `4` | Google handled about 91% of worldwide search in July 2026 [4] . That statistic is usually quoted to justify Google Ads spending. I | |
| `670` | keeps working. For a US caterer that meant organic visits going from 670 to 2,800 a month and 262 pages being cited by AI assistants, with no | |
| `2,800` | working. For a US caterer that meant organic visits going from 670 to 2,800 a month and 262 pages being cited by AI assistants, with no per-click | |
| `262` | caterer that meant organic visits going from 670 to 2,800 a month and 262 pages being cited by AI assistants, with no per-click cost attached t | |
| `39` | -click cost attached to any of it. For a Sydney halal grocer it meant 39 monthly organic visits becoming more than 700. | |
| `700` | ey halal grocer it meant 39 monthly organic visits becoming more than 700. | |
| `1` | slower than most people want to hear. A Singapore clinic reached Page 1 in three months, and that was from a standing start with nothing in t | |
| `50` | hers data. Meta's documented guidance is that an ad set needs roughly 50 optimisation events within a seven day window to leave it [5] . Below | |
| `5` | roughly 50 optimisation events within a seven day window to leave it [5] . Below that, you are not running a campaign so much as paying for a | |
| `$12` | Work backwards from your own cost per lead. At $12 a lead, 50 events a week is $600 a week, or roughly $2,600 a month, fo | |
| `50` | Work backwards from your own cost per lead. At $12 a lead, 50 events a week is $600 a week, or roughly $2,600 a month, for one ad s | |
| `$600` | wards from your own cost per lead. At $12 a lead, 50 events a week is $600 a week, or roughly $2,600 a month, for one ad set to stabilise. Take a | |
| `$2,600` | per lead. At $12 a lead, 50 events a week is $600 a week, or roughly $2,600 a month, for one ad set to stabilise. Take a $1,500 monthly budget, sp | |
| `$1,500` | week, or roughly $2,600 a month, for one ad set to stabilise. Take a $1,500 monthly budget, split it in half across two platforms, then split the | |
| `$1,000` | Under $1,000 | |
| `$1,000` | $1,000 to $3,000 | |
| `$3,000` | $1,000 to $3,000 | |
| `$3,000` | $3,000 and up | |
| `$5` | Cost per lead is not cost per customer. A $5 lead that never closes is worse than a $60 lead that does. Roofing at | |
| `$60` | is not cost per customer. A $5 lead that never closes is worse than a $60 lead that does. Roofing at $66.60 may well have been the most profitab | |
| `$66.60` | lead that never closes is worse than a $60 lead that does. Roofing at $66.60 may well have been the most profitable account in that table. I do not | |
| `$3.91` | can track that far. In accounts I ran, Meta cost per lead ranged from $3.91 in a consumer clinic to $66.60 in roofing, which shows the spread insi | |
| `$66.60` | s I ran, Meta cost per lead ranged from $3.91 in a consumer clinic to $66.60 in roofing, which shows the spread inside one platform is wider than t | |
| `50` | if each can be funded properly on its own. Meta ad sets need roughly 50 optimisation events in a seven day window to leave the learning phase | |
| `$1,000` | oduces two unstable campaigns instead of one working one. Under about $1,000 a month, pick the one that matches your demand type and concentrate. | |
| `121` | ly practical starting point. One fashion brand I worked with produced 121 purchases at $0.71 each on Meta in a market where the equivalent sear | |
| `$0.71` | ting point. One fashion brand I worked with produced 121 purchases at $0.71 each on Meta in a market where the equivalent search demand did not ex | |
| `670` | ing; organic rankings keep working. A caterer I worked with went from 670 to 2,800 monthly organic visits, and 262 of its pages ended up cited | |
| `2,800` | ganic rankings keep working. A caterer I worked with went from 670 to 2,800 monthly organic visits, and 262 of its pages ended up cited by AI ass | |
| `262` | erer I worked with went from 670 to 2,800 monthly organic visits, and 262 of its pages ended up cited by AI assistants, none of which carries a | |
| `12` | The 12 checks I run when auditing a Facebook Ads account | |
| `$86` | How I cut a cost per lead from $86 to $3.91 | |
| `$3.91` | How I cut a cost per lead from $86 to $3.91 | |
| `2020` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accou | |
| `$250,000` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, mainly in the United States, C | |
| `40` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, mainly in the United States, Canada and Singapore. | |
| `2.39` | l social media statistics : Facebook reported advertising audience of 2.39 billion, April 2026. | |
| `2026` | stics : Facebook reported advertising audience of 2.39 billion, April 2026. | |
| `91.31%` | ounter Global Stats, Search engine market share worldwide : Google at 91.31%, July 2026. | |
| `2026` | Stats, Search engine market share worldwide : Google at 91.31%, July 2026. | |
| `2023` | Primary data: Meta Ads Manager reporting, client accounts, 2023 to 2026. Collected on the cost per lead benchmark page , with screens | |
| `2026` | Primary data: Meta Ads Manager reporting, client accounts, 2023 to 2026. Collected on the cost per lead benchmark page , with screenshots in | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `blog/freelancer-vs-agency-vs-in-house/`

21 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `17` | Published 17 August 2026 | |
| `2026` | Published 17 August 2026 | |
| `17` | 17 min read | |
| `40` | I am an independent freelancer. I have worked with 40+ client accounts since 2020, several of them businesses that came to | |
| `2020` | independent freelancer. I have worked with 40+ client accounts since 2020, several of them businesses that came to me after an agency and sever | |
| `35` | t per lead is bad is not a throughput problem. In one account it took 35 campaigns of iteration to move a cost per lead from $86 to $3.91, and | |
| `$86` | ccount it took 35 campaigns of iteration to move a cost per lead from $86 to $3.91, and the useful part was the decisions, not the labour. | |
| `$3.91` | it took 35 campaigns of iteration to move a cost per lead from $86 to $3.91, and the useful part was the decisions, not the labour. | |
| `1` | ts, which is exactly what Meta's partner access flow is designed for [1] . Access can be withdrawn in one click and everything stays yours. | |
| `2` | sions API, confirm it points at your dataset, not one you cannot see [2] . | |
| `3` | . Analytics permissions are role based and designed for exactly this [3] . | |
| `4` | o if the agency verified the property, they control who else sees it [4] . Verify it yourself through DNS, then add them as a full user. | |
| `1` | o six months of sustained work. One clinic I worked with reached Page 1 in three months, but that was from a standing start with no competing | |
| `12` | The 12 checks I run when auditing a Facebook Ads account | |
| `1` | Ranking a medical clinic on Page 1 in three months | |
| `2020` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accou | |
| `$250,000` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, mainly in the United States, C | |
| `40` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, mainly in the United States, Canada and Singapore. | |
| `40` | Primary experience: 40+ client accounts since 2020, documented in the case studies . | |
| `2020` | Primary experience: 40+ client accounts since 2020, documented in the case studies . | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `blog/local-seo-clinic-page-one/`

30 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `1` | Ranking a Medical Clinic on Page 1 in Three Months | |
| `1` | From Zero Organic Traffic to Page 1 in Three Months | |
| `1` | A Singapore medical clinic with no organic visibility reached Page 1 and a 75% traffic increase inside a quarter. Here's the order the wor | |
| `75%` | gapore medical clinic with no organic visibility reached Page 1 and a 75% traffic increase inside a quarter. Here's the order the work happened | |
| `28` | Published 28 July 2026 | |
| `2026` | Published 28 July 2026 | |
| `10` | 10 min read | |
| `2024` | alytics for Alami Clinic, a Singapore medical clinic I worked with in 2024–2025. Screenshots are in the full case study . "Page 1" refers to the | |
| `2025` | cs for Alami Clinic, a Singapore medical clinic I worked with in 2024–2025. Screenshots are in the full case study . "Page 1" refers to the clin | |
| `1` | ked with in 2024–2025. Screenshots are in the full case study . "Page 1" refers to the clinic's priority service and location queries, not to | |
| `1` | heavily, and that trust is the most important member of that family [1] . | |
| `2` | ng as a function of three things: relevance, distance and prominence [2] . You cannot change how far a searcher is from the clinic. You can c | |
| `3` | ry and review signals near the top of what moves map-pack visibility [3] . None of it is clever. All of it compounds. | |
| `8` | for but not winning: impressions without clicks, or positions in the 8–15 range. Those are the cheapest wins available, because the page alr | |
| `15` | or but not winning: impressions without clicks, or positions in the 8–15 range. Those are the cheapest wins available, because the page alread | |
| `1` | The result, and what "Page 1" actually means | |
| `1` | Inside three months the clinic reached Page 1 for its priority service and location queries, with organic traffic u | |
| `75%` | priority service and location queries, with organic traffic up around 75% from a near-zero base. | |
| `75%` | I want to be precise about that. A 75% increase on a small number is still a small number. The significance | |
| `30` | ce broadly agree that local map-pack movement can show within roughly 30–90 days, while competitive organic rankings for high-value procedure | |
| `90` | broadly agree that local map-pack movement can show within roughly 30–90 days, while competitive organic rankings for high-value procedure ter | |
| `1` | years, plan for the longer end. Three months got this clinic to Page 1 because there was nothing in the way, not because three months is the | |
| `$86` | How I cut a cost per lead from $86 to $3.91 | |
| `$3.91` | How I cut a cost per lead from $86 to $3.91 | |
| `2020` | Since 2020 I've run paid and organic campaigns for 40+ client accounts, mainly i | |
| `40` | Since 2020 I've run paid and organic campaigns for 40+ client accounts, mainly in the United States, Canada and Singapore. | |
| `1` | d Singapore. Alongside this clinic I've ranked a Canadian fintech at #1 for its core terms and built organic authority for an agri-tech platf | |
| `2024` | Primary data: Google Search Console and Analytics, client account, 2024–2025. Screenshots in the Alami Clinic case study . | |
| `2025` | imary data: Google Search Console and Analytics, client account, 2024–2025. Screenshots in the Alami Clinic case study . | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `blog/messenger-ads-bangladesh/`

35 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `12,813` | One Eid campaign produced 12,813 message conversions on $576.51 of spend: about four cents a conversat | |
| `$576.51` | One Eid campaign produced 12,813 message conversions on $576.51 of spend: about four cents a conversation. That result is not really a | |
| `$250K+` | Independent Meta Ads & SEO specialist · $250K+ managed ad spend | |
| `9` | Published 9 July 2026 | |
| `2026` | Published 9 July 2026 | |
| `7` | 7 min read | |
| `2024` | robe By Syra, a Bangladeshi clothing brand, across three campaigns in 2024–2025. Screenshots are in the case studies: Eid ul Adha , Eid campaign | |
| `2025` | By Syra, a Bangladeshi clothing brand, across three campaigns in 2024–2025. Screenshots are in the case studies: Eid ul Adha , Eid campaign and | |
| `$576.51` | $576.51 total spend | |
| `12,813` | 12,813 messaging conversations started | |
| `514,000` | 514,000 people reached | |
| `$0.04` | Roughly $0.04 per conversation | |
| `$0.03` | On a second Eid campaign the average came in around $0.03 per message, with the best-performing ad set at about $0.02. For compa | |
| `$0.02` | in around $0.03 per message, with the best-performing ad set at about $0.02. For comparison, when I ran a conversion-objective campaign for the s | |
| `121` | same brand optimising for website purchases, results were still good (121 purchases at an average $0.71, with the strongest product at $0.32) b | |
| `$0.71` | bsite purchases, results were still good (121 purchases at an average $0.71, with the strongest product at $0.32) but the volume of top-of-funnel | |
| `$0.32` | ood (121 purchases at an average $0.71, with the strongest product at $0.32) but the volume of top-of-funnel contact was in a completely differen | |
| `$0.02` | The same brand and market, two objectives: conversations at $0.02–$0.04, website purchases at $0.71. | |
| `$0.04` | The same brand and market, two objectives: conversations at $0.02–$0.04, website purchases at $0.71. | |
| `$0.71` | t, two objectives: conversations at $0.02–$0.04, website purchases at $0.71. | |
| `1` | 1. The storefront is already the inbox | |
| `1` | e thousands of crore taka annually alongside conventional e-commerce [1] . | |
| `2` | 2. Cash on delivery makes conversation part of the purchase | |
| `3` | 3. The signal problem barely applies | |
| `2` | ear-on-year growth in business conversations well into double digits [2] . That is not a Bangladesh-only phenomenon, but Bangladesh is where | |
| `$0.71` | For the same clothing brand, the conversion campaign at $0.71 per purchase was the right tool for a different job: selling specific | |
| `$86` | How I cut a cost per lead from $86 to $3.91 | |
| `$3.91` | How I cut a cost per lead from $86 to $3.91 | |
| `1` | Ranking a medical clinic on Page 1 in three months | |
| `2020` | Since 2020 I've managed $250K+ in Meta ad spend across 40+ client accounts, main | |
| `$250K+` | Since 2020 I've managed $250K+ in Meta ad spend across 40+ client accounts, mainly in the United Sta | |
| `40` | Since 2020 I've managed $250K+ in Meta ad spend across 40+ client accounts, mainly in the United States, Canada and Singapore. | |
| `2024` | rimary data: Meta Ads Manager, client accounts managed by the author, 2024–2025. Screenshots in the Wardrobe By Syra case studies . | |
| `2025` | y data: Meta Ads Manager, client accounts managed by the author, 2024–2025. Screenshots in the Wardrobe By Syra case studies . | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `blog/meta-ads-cost-per-lead/`

51 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `$86` | How I Cut a Facebook Ads Cost Per Lead From $86 to $3.91 | |
| `$3.91` | How I Cut a Facebook Ads Cost Per Lead From $86 to $3.91 | |
| `$86` | How I Cut a Cost Per Lead From $86 to $3.91 | |
| `$3.91` | How I Cut a Cost Per Lead From $86 to $3.91 | |
| `$86` | A US hair clinic came to me paying $86 for every lead on a $50/day budget. Thirty-five campaigns later it was | |
| `$50` | A US hair clinic came to me paying $86 for every lead on a $50/day budget. Thirty-five campaigns later it was $3.91. Here is the act | |
| `$3.91` | or every lead on a $50/day budget. Thirty-five campaigns later it was $3.91. Here is the actual order I changed things in: including the two roun | |
| `$250K+` | Independent Meta Ads & SEO specialist · $250K+ managed ad spend | |
| `18` | Published 18 June 2026 | |
| `2026` | Published 18 June 2026 | |
| `30` | Updated 30 July 2026 · 9 min read | |
| `2026` | Updated 30 July 2026 · 9 min read | |
| `9` | Updated 30 July 2026 · 9 min read | |
| `2024` | s pulled from one Meta Ads Manager account I managed directly between 2024 and 2025 for a hair and scalp clinic in El Paso, Texas. Screenshots a | |
| `2025` | from one Meta Ads Manager account I managed directly between 2024 and 2025 for a hair and scalp clinic in El Paso, Texas. Screenshots are in the | |
| `$50` | it had already been running for months. The clinic was spending about $50 a day and getting leads, so nothing looked catastrophic from the outsi | |
| `$86` | ked catastrophic from the outside. The problem was the arithmetic: at $86 per lead , and with a realistic close rate on cosmetic scalp treatment | |
| `$40` | and it's why so many accounts get optimised toward the wrong thing. A $40 cost per lead is excellent for a business closing $3,000 contracts and | |
| `$3,000` | wrong thing. A $40 cost per lead is excellent for a business closing $3,000 contracts and fatal for one selling a $60 treatment. Published benchma | |
| `$60` | t for a business closing $3,000 contracts and fatal for one selling a $60 treatment. Published benchmarks are useful as a sanity check (reported | |
| `$40,` | orted Meta cost-per-lead averages for healthcare sit in the region of $40, with wide variance by sub-vertical and methodology [1] ) but a benchma | |
| `1` | he region of $40, with wide variance by sub-vertical and methodology [1] ) but a benchmark can't tell you what your margin can absorb. Only y | |
| `$86` | For this clinic the ceiling worked out well under $86. So the target wasn't "improve performance." It was a specific number | |
| `$86` | Cost per lead across the three phases: $86 at handover, ~$14 after tracking and audience work, $3.91 after creati | |
| `$14` | Cost per lead across the three phases: $86 at handover, ~$14 after tracking and audience work, $3.91 after creative. | |
| `$3.91` | three phases: $86 at handover, ~$14 after tracking and audience work, $3.91 after creative. | |
| `$50` | re now, and on a large budget with strong signal it's often right. On $50 a day it is not, because you never accumulate enough conversions per a | |
| `$86` | That first block took the cost per lead from $86 to roughly $14. | |
| `$14` | That first block took the cost per lead from $86 to roughly $14. | |
| `$14` | ressable pool quickly and frequency climbs. The same ad that produced $14 leads in week two was producing noticeably worse ones by week five, no | |
| `$14` | The step from $14 to $3.91 was mostly creative, and the shift that mattered was in what | |
| `$3.91` | The step from $14 to $3.91 was mostly creative, and the shift that mattered was in what the ads t | |
| `35` | Across 35 campaigns I tested combinations of angle, format and audience, kept w | |
| `$3.91` | moved budget toward it steadily. The final active campaign settled at $3.91 per lead with 27 website leads and a 94/100 Meta Opportunity Score. | |
| `27` | it steadily. The final active campaign settled at $3.91 per lead with 27 website leads and a 94/100 Meta Opportunity Score. | |
| `94/100` | active campaign settled at $3.91 per lead with 27 website leads and a 94/100 Meta Opportunity Score. | |
| `$86` | $86 | |
| `1` | Phase 1 | |
| `$14` | ~$14 | |
| `2` | Phase 2 | |
| `$3.91` | $3.91 | |
| `95%` | None of those three is a trick. The reason a 95% reduction was available at all is that the starting point had a fixab | |
| `$3.91` | It doesn't mean $3.91 is achievable in your account. This was a local service business with | |
| `1` | Ranking a medical clinic on Page 1 in three months | |
| `2020` | Since 2020 I've managed $250K+ in Meta ad spend across 40+ client accounts, main | |
| `$250K+` | Since 2020 I've managed $250K+ in Meta ad spend across 40+ client accounts, mainly in the United Sta | |
| `40` | Since 2020 I've managed $250K+ in Meta ad spend across 40+ client accounts, mainly in the United States, Canada and Singapore, | |
| `2026` | Adamigo, Meta Ads Cost Per Lead Benchmarks by Industry (2026) : used only as a directional cross-check; aggregated benchmark figur | |
| `2024` | Primary data: Meta Ads Manager, client account managed by the author, 2024–2025. Screenshots in the Scalp Shop case study . | |
| `2025` | ry data: Meta Ads Manager, client account managed by the author, 2024–2025. Screenshots in the Scalp Shop case study . | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `blog/organic-vs-paid-social/`

52 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `$712` | One fashion brand, both channels, documented in the same account: $712 of paid spend produced 12,813 conversations and 121 purchases, while a | |
| `12,813` | channels, documented in the same account: $712 of paid spend produced 12,813 conversations and 121 purchases, while a single organic Reel reached | |
| `121` | he same account: $712 of paid spend produced 12,813 conversations and 121 purchases, while a single organic Reel reached 333,110 views. Here is | |
| `333,110` | conversations and 121 purchases, while a single organic Reel reached 333,110 views. Here is what that actually proves, and the much larger thing i | |
| `17` | Published 17 August 2026 | |
| `2026` | Published 17 August 2026 | |
| `14` | 14 min read | |
| `12,813` | 12,813 conversations on a single campaign | |
| `121` | 121 purchases | |
| `$0.71` | $0.71 average | |
| `333,110` | 333,110 views, 96% from non-followers | |
| `96%` | 333,110 views, 96% from non-followers | |
| `$712` | $712 total | |
| `96%` | It proves organic can still reach strangers. That 96% of viewers were not followers is the genuinely interesting figure. Th | |
| `121` | t, and I am not going to imply otherwise. The paid campaigns produced 121 purchases at $0.71, a number I can point at in Ads Manager. For the R | |
| `$0.71` | oing to imply otherwise. The paid campaigns produced 121 purchases at $0.71, a number I can point at in Ads Manager. For the Reel, I can point at | |
| `2025` | This is not a feeling. Rival IQ's 2025 benchmark report found engagement rates falling year over year across | |
| `36%` | alling year over year across every major platform, with Facebook down 36%, TikTok down 34%, Instagram down 16% and X down 48% [1] . | |
| `34%` | year across every major platform, with Facebook down 36%, TikTok down 34%, Instagram down 16% and X down 48% [1] . | |
| `16%` | jor platform, with Facebook down 36%, TikTok down 34%, Instagram down 16% and X down 48% [1] . | |
| `48%` | ith Facebook down 36%, TikTok down 34%, Instagram down 16% and X down 48% [1] . | |
| `1` | acebook down 36%, TikTok down 34%, Instagram down 16% and X down 48% [1] . | |
| `5.79` | The reason is structural rather than punitive. There are around 5.79 billion social media user identities as of April 2026 [2] , all produ | |
| `2026` | here are around 5.79 billion social media user identities as of April 2026 [2] , all producing content into feeds of fixed length. Attention did | |
| `2` | re around 5.79 billion social media user identities as of April 2026 [2] , all producing content into feeds of fixed length. Attention did no | |
| `96%` | Short-form video can still find strangers. See the 96%. Not reliably, but the door is open in a way it is not for a static p | |
| `$3.91` | hat to spend. Across accounts I have run, that number has ranged from $3.91 to $66.60 depending on category, and in each case it was knowable. | |
| `$66.60` | end. Across accounts I have run, that number has ranged from $3.91 to $66.60 depending on category, and in each case it was knowable. | |
| `91%` | Google handled about 91% of worldwide search in July 2026 [3] , and unlike a feed, a page that | |
| `2026` | Google handled about 91% of worldwide search in July 2026 [3] , and unlike a feed, a page that ranks keeps being found. For a U | |
| `3` | Google handled about 91% of worldwide search in July 2026 [3] , and unlike a feed, a page that ranks keeps being found. For a US c | |
| `670` | ps being found. For a US caterer that meant organic visits going from 670 to 2,800 a month, keywords ranking going from 669 to 1,400, and 262 p | |
| `2,800` | g found. For a US caterer that meant organic visits going from 670 to 2,800 a month, keywords ranking going from 669 to 1,400, and 262 pages bein | |
| `669` | c visits going from 670 to 2,800 a month, keywords ranking going from 669 to 1,400, and 262 pages being cited by AI assistants. For a Sydney ha | |
| `1,400` | s going from 670 to 2,800 a month, keywords ranking going from 669 to 1,400, and 262 pages being cited by AI assistants. For a Sydney halal groce | |
| `262` | m 670 to 2,800 a month, keywords ranking going from 669 to 1,400, and 262 pages being cited by AI assistants. For a Sydney halal grocer , 39 mo | |
| `39` | d 262 pages being cited by AI assistants. For a Sydney halal grocer , 39 monthly organic visits became more than 700 and two suburb delivery t | |
| `700` | or a Sydney halal grocer , 39 monthly organic visits became more than 700 and two suburb delivery terms reached number one. | |
| `50` | er, funded properly. Concentration matters: Meta ad sets need roughly 50 optimisation events in a seven day window to leave the learning phase | |
| `4` | in a seven day window to leave the learning phase and deliver stably [4] . A budget spread across several ad sets often produces no usable da | |
| `333,110` | t short-form video. On one brand I worked with, a single Reel reached 333,110 views with 96% of viewers not following the page. Feed distribution f | |
| `96%` | On one brand I worked with, a single Reel reached 333,110 views with 96% of viewers not following the page. Feed distribution for that format | |
| `12` | The 12 checks I run when auditing a Facebook Ads account | |
| `2020` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accou | |
| `$250,000` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, mainly in the United States, C | |
| `40` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, mainly in the United States, Canada and Singapore, | |
| `5.79` | DataReportal, Global social media statistics : 5.79 billion social media user identities, April 2026. | |
| `2026` | l media statistics : 5.79 billion social media user identities, April 2026. | |
| `91.31%` | ounter Global Stats, Search engine market share worldwide : Google at 91.31%, July 2026. | |
| `2026` | Stats, Search engine market share worldwide : Google at 91.31%, July 2026. | |
| `2025` | Primary data: Meta Ads Manager and page insights, Wardrobe By Syra, 2025. Screenshots in the case study ; conversation costs on the Messenger | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `blog/white-label-facebook-ads/`

31 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `17` | Published 17 August 2026 | |
| `2026` | Published 17 August 2026 | |
| `15` | 15 min read | |
| `1` | ers, which is exactly the flow Meta's partner access is designed for [1] . Access is withdrawn in one click and nothing moves. | |
| `2` | in the client's dataset rather than one only the specialist can see [2] . This is the asset that takes longest to rebuild and it is the one | |
| `3` | e client, with you and the specialist on Editor or Analyst as needed [3] . If search work is in scope, the client should be the verified owne | |
| `4` | Console, because only an owner can grant permissions to anyone else [4] . | |
| `1` | 1. The client was sold an outcome nobody agreed to deliver | |
| `2` | 2. Expectations set against a timeline the platform does not honour | |
| `50` | delivery is unstable, and Meta's documented guidance is that roughly 50 optimisation events within a seven day window are needed to leave it | |
| `5` | optimisation events within a seven day window are needed to leave it [5] . Turn that into money before promising anything: at a $20 target co | |
| `$20` | o leave it [5] . Turn that into money before promising anything: at a $20 target cost per lead, one ad set needs about $1,000 a week to stabilis | |
| `$1,000` | ising anything: at a $20 target cost per lead, one ad set needs about $1,000 a week to stabilise. A client promised results in week one on a budget | |
| `3` | 3. A creative approval chain with three links in it | |
| `4` | 4. Reporting that says less than the client already believes | |
| `5` | 5. Nobody owns lead quality | |
| `2020` | I am asking you to evaluate partners on evidence, here is mine. Since 2020 I have managed more than $250,000 in ad spend across 40+ client accou | |
| `$250,000` | rtners on evidence, here is mine. Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, working both directly with own | |
| `40` | mine. Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, working both directly with owners and as a consulta | |
| `$3.91` | Documented Meta cost per lead across accounts I ran ranges from $3.91 in a US consumer clinic, down from $86 across 35 campaigns, to $66.60 | |
| `$86` | s accounts I ran ranges from $3.91 in a US consumer clinic, down from $86 across 35 campaigns, to $66.60 in US roofing against published categor | |
| `35` | I ran ranges from $3.91 in a US consumer clinic, down from $86 across 35 campaigns, to $66.60 in US roofing against published category benchma | |
| `$66.60` | $3.91 in a US consumer clinic, down from $86 across 35 campaigns, to $66.60 in US roofing against published category benchmarks above $115. Five a | |
| `$115` | , to $66.60 in US roofing against published category benchmarks above $115. Five accounts are collected with vertical, spend and sample size on | |
| `12` | The 12 checks I run when auditing a Facebook Ads account | |
| `2020` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accou | |
| `$250,000` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, mainly in the United States, C | |
| `40` | Since 2020 I have managed more than $250,000 in ad spend across 40+ client accounts, mainly in the United States, Canada and Singapore, | |
| `2023` | Primary data: Meta Ads Manager reporting, client accounts, 2023 to 2026. Collected on the cost per lead benchmark page , with screens | |
| `2026` | Primary data: Meta Ads Manager reporting, client accounts, 2023 to 2026. Collected on the cost per lead benchmark page , with screenshots in | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/`

43 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `01` | 01 Facebook Ads · El Paso, TX | |
| `$86` | $86/lead down to $3.91/lead. 95% CPL reduction. 94/100 Meta Opportunity S | |
| `$3.91` | $86/lead down to $3.91/lead. 95% CPL reduction. 94/100 Meta Opportunity Score. | |
| `95%` | $86/lead down to $3.91/lead. 95% CPL reduction. 94/100 Meta Opportunity Score. | |
| `94/100` | $86/lead down to $3.91/lead. 95% CPL reduction. 94/100 Meta Opportunity Score. | |
| `02` | 02 B2B Facebook Ads · Nevada | |
| `64` | 64 leads at $5.08 CPL. 63% lower than Meta's benchmark. | |
| `$5.08` | 64 leads at $5.08 CPL. 63% lower than Meta's benchmark. | |
| `63%` | 64 leads at $5.08 CPL. 63% lower than Meta's benchmark. | |
| `03` | 03 Meta Ads · Fashion e-commerce, Bangladesh | |
| `12,813` | Four campaigns, four objectives, one audience: 12,813 Messenger conversations at $0.04, 121 purchases at $0.71, and a Reel | |
| `$0.04` | gns, four objectives, one audience: 12,813 Messenger conversations at $0.04, 121 purchases at $0.71, and a Reel that reached 333,110 views. | |
| `121` | ur objectives, one audience: 12,813 Messenger conversations at $0.04, 121 purchases at $0.71, and a Reel that reached 333,110 views. | |
| `$0.71` | e audience: 12,813 Messenger conversations at $0.04, 121 purchases at $0.71, and a Reel that reached 333,110 views. | |
| `333,110` | nversations at $0.04, 121 purchases at $0.71, and a Reel that reached 333,110 views. | |
| `04` | 04 Facebook Ads · USA | |
| `45` | 45 leads across 2 accounts. 100/100 Meta Opportunity Score on both. | |
| `2` | 45 leads across 2 accounts. 100/100 Meta Opportunity Score on both. | |
| `100/100` | 45 leads across 2 accounts. 100/100 Meta Opportunity Score on both. | |
| `05` | 05 Facebook Ads · USA | |
| `70` | 70 leads on $12,900 budget. Active and scaling. | |
| `$12,900` | 70 leads on $12,900 budget. Active and scaling. | |
| `06` | 06 B2B Meta Ads · FIFA World Cup merch | |
| `64` | 64 qualified B2B leads at $12.23 each, on $782.84: inside the first week | |
| `$12.23` | 64 qualified B2B leads at $12.23 each, on $782.84: inside the first week. | |
| `$782.84` | 64 qualified B2B leads at $12.23 each, on $782.84: inside the first week. | |
| `07` | 07 Medical SEO · Singapore | |
| `1` | Page 1 on Google in 3 months. 75% organic traffic increase. | |
| `3` | Page 1 on Google in 3 months. 75% organic traffic increase. | |
| `75%` | Page 1 on Google in 3 months. 75% organic traffic increase. | |
| `08` | 08 SEO · Canada | |
| `1` | #1 for "takaful insurance in canada" and "shariah insurance in canada". | |
| `09` | 09 SEO · Toronto, Canada | |
| `1` | Page 1 for "AI in home farming". Built topic authority in niche. | |
| `10` | 10 Local SEO · Sydney, Australia | |
| `39` | 39 to 700+ monthly organic visits. #1 for halal delivery in two Sydney a | |
| `700` | 39 to 700+ monthly organic visits. #1 for halal delivery in two Sydney areas. | |
| `1` | 39 to 700+ monthly organic visits. #1 for halal delivery in two Sydney areas. | |
| `11` | 11 SEO & AI visibility · USA | |
| `670` | 670 to 2,800 organic visits a month. 262 pages cited by AI assistants. | |
| `2,800` | 670 to 2,800 organic visits a month. 262 pages cited by AI assistants. | |
| `262` | 670 to 2,800 organic visits a month. 262 pages cited by AI assistants. | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/aifarming/`

6 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `1` | AgriTech SEO: Page 1 for AI in Home Farming, Toronto | |
| `1` | AiFarming: Page 1 for "AI in home farming". | |
| `1` | Page 1 | |
| `1` | r Toronto-based searches. Over time, the site started ranking on page 1 for several of its core terms, and time-on-site went up as visitors m | |
| `1` | Page 1 for "AI in home farming" plus rankings across adjacent queries like b | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/alami-clinic/`

15 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `1` | Zero to Page 1 in Three Months: Medical SEO in Singapore | |
| `1` | Alami Clinic: zero to Page 1 in three months. | |
| `1` | Page 1 | |
| `3` | Google ranking within 3 months | |
| `75%` | 75% | |
| `516` | 516 | |
| `3` | structured with proper headers, internal links, and meta data. Within 3 months, the site started ranking on page 1 for several target keyword | |
| `1` | nks, and meta data. Within 3 months, the site started ranking on page 1 for several target keywords. Google Search Console showed steady grow | |
| `1` | Three months to Page 1 was possible because the site was starting from almost nothing: no pe | |
| `75%` | The 75% traffic increase is on a near-zero base, so the absolute numbers stay | |
| `516` | increase is on a near-zero base, so the absolute numbers stay small: 516 clicks and around 25,000 impressions. For a single-location clinic th | |
| `25,000` | -zero base, so the absolute numbers stay small: 516 clicks and around 25,000 impressions. For a single-location clinic that is the right thing to | |
| `516` | crease from a standing start flatters easily. I'd rather you read the 516 clicks than the 75%. | |
| `75%` | ng start flatters easily. I'd rather you read the 516 clicks than the 75%. | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/gettakaful/`

8 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `1` | Fintech SEO: #1 for "Takaful Insurance in Canada" | |
| `1` | GetTakaful: #1 for "takaful insurance in canada". | |
| `1` | #1 | |
| `10` | 10+ | |
| `5` | 5+ | |
| `1` | #1 for "takaful insurance in canada" and "shariah insurance in canada" a | |
| `1` | Low competition cuts both ways. Ranking #1 for a term with modest search volume is worth real money to this clie | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/hills-harvest/`

53 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `39` | 39 to 700+ Visits: Local SEO for a Sydney Halal Grocer | |
| `700` | 39 to 700+ Visits: Local SEO for a Sydney Halal Grocer | |
| `39` | Hills Harvest: 39 to 700+ monthly organic visits. | |
| `700` | Hills Harvest: 39 to 700+ monthly organic visits. | |
| `2026` | ery and meat delivery business serving Western Sydney. Started in May 2026 from a site Google was largely refusing to index. | |
| `700` | 700+ | |
| `39` | Monthly organic visits, from 39 in May | |
| `202` | 202 | |
| `145` | Keywords ranking, from 145 in June | |
| `1` | #1 | |
| `10` | 10 | |
| `1` | Pages cited by AI assistants, from 1 | |
| `7` | 7 | |
| `0` | Authority score, from 0 | |
| `21` | The starting point. Semrush domain overview, 21 May 2026: authority score 0, 16 organic visits, 49 keywords, 3 backli | |
| `2026` | The starting point. Semrush domain overview, 21 May 2026: authority score 0, 16 organic visits, 49 keywords, 3 backlinks. | |
| `0` | starting point. Semrush domain overview, 21 May 2026: authority score 0, 16 organic visits, 49 keywords, 3 backlinks. | |
| `16` | rting point. Semrush domain overview, 21 May 2026: authority score 0, 16 organic visits, 49 keywords, 3 backlinks. | |
| `49` | h domain overview, 21 May 2026: authority score 0, 16 organic visits, 49 keywords, 3 backlinks. | |
| `3` | view, 21 May 2026: authority score 0, 16 organic visits, 49 keywords, 3 backlinks. | |
| `98` | Fix indexation first. Search Console showed 98 pages crawled but not indexed and 54 discovered but not indexed, alon | |
| `54` | ion first. Search Console showed 98 pages crawled but not indexed and 54 discovered but not indexed, alongside 404s, redirect chains, canonica | |
| `107` | Write the content Google was skipping: 107 product FAQs, plus descriptions and meta across 203 products. | |
| `203` | gle was skipping: 107 product FAQs, plus descriptions and meta across 203 products. | |
| `150` | ndex cannot rank no matter how good the content on it is, and roughly 150 pages were sitting in that state. Most of them were thin: product pag | |
| `1` | rt that moved rankings fastest. "Halal delivery hills shire" reached #1 and held it. Hawkesbury went from #3 to #1 between June and July, and | |
| `3` | l delivery hills shire" reached #1 and held it. Hawkesbury went from #3 to #1 between June and July, and Blacktown moved from #29 to #5 in th | |
| `1` | very hills shire" reached #1 and held it. Hawkesbury went from #3 to #1 between June and July, and Blacktown moved from #29 to #5 in the same | |
| `29` | y went from #3 to #1 between June and July, and Blacktown moved from #29 to #5 in the same month. Parramatta and two non-geographic terms, "ha | |
| `5` | from #3 to #1 between June and July, and Blacktown moved from #29 to #5 in the same month. Parramatta and two non-geographic terms, "halal gr | |
| `5` | lal grocery delivery" and "same day halal meat delivery", entered at #5, #5 and #6 having previously not ranked at all. | |
| `5` | grocery delivery" and "same day halal meat delivery", entered at #5, #5 and #6 having previously not ranked at all. | |
| `6` | delivery" and "same day halal meat delivery", entered at #5, #5 and #6 having previously not ranked at all. | |
| `39` | Organic visits went from 39 in May to 473 in June, settled at 368 in July, and are now above 700 | |
| `473` | Organic visits went from 39 in May to 473 in June, settled at 368 in July, and are now above 700 a month. The c | |
| `368` | Organic visits went from 39 in May to 473 in June, settled at 368 in July, and are now above 700 a month. The client also reports that | |
| `700` | m 39 in May to 473 in June, settled at 368 in July, and are now above 700 a month. The client also reports that sales rose over the same period | |
| `39` | The jump from 39 to 473 in one month looks dramatic and mostly is not. A site starting | |
| `473` | The jump from 39 to 473 in one month looks dramatic and mostly is not. A site starting from a | |
| `49` | h watching is not the spike; it is the keyword count, which went from 49 in May to 145 in June to 202 in July. That is a base widening rather | |
| `145` | not the spike; it is the keyword count, which went from 49 in May to 145 in June to 202 in July. That is a base widening rather than a single | |
| `202` | it is the keyword count, which went from 49 in May to 145 in June to 202 in July. That is a base widening rather than a single page catching a | |
| `1` | Two #1 positions on suburb-level delivery terms matter more here than any tr | |
| `473` | July went backwards. Traffic fell from 473 to 368, a 22% drop, after the June launch spike. Some of that is the | |
| `368` | July went backwards. Traffic fell from 473 to 368, a 22% drop, after the June launch spike. Some of that is the spike i | |
| `22%` | July went backwards. Traffic fell from 473 to 368, a 22% drop, after the June launch spike. Some of that is the spike itself u | |
| `7` | The authority score is 7. That is up from 0, which is the right direction, but it is still a l | |
| `0` | The authority score is 7. That is up from 0, which is the right direction, but it is still a low-authority domain | |
| `1` | ages Semrush observed being referenced by AI assistants. It went from 1 to 10, which is a real signal worth tracking, but it is not a guarant | |
| `10` | Semrush observed being referenced by AI assistants. It went from 1 to 10, which is a real signal worth tracking, but it is not a guarantee of | |
| `21` | The screenshot is the starting point, not the current state. The 21 May Semrush capture is the documented baseline. The June, July and cu | |
| `2026` | rformance reports for www.hillsharvest.com.au, covering May to August 2026. Keyword positions are Google AU, desktop. The engagement is ongoing, | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/lending/`

18 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `45` | 45 Facebook Ads Leads at $7.98 and $11.21 CPL, US Lender | |
| `$7.98` | 45 Facebook Ads Leads at $7.98 and $11.21 CPL, US Lender | |
| `$11.21` | 45 Facebook Ads Leads at $7.98 and $11.21 CPL, US Lender | |
| `45` | US Lending Company: 45 leads at $7.98 and $11.21. | |
| `$7.98` | US Lending Company: 45 leads at $7.98 and $11.21. | |
| `$11.21` | US Lending Company: 45 leads at $7.98 and $11.21. | |
| `45` | 45 | |
| `100/100` | 100/100 | |
| `$7.98` | $7.98 | |
| `$11.21` | $11.21 | |
| `45` | Campaign summary card: 45 leads across two accounts, 100/100 Opportunity Score on both. | |
| `100/100` | Campaign summary card: 45 leads across two accounts, 100/100 Opportunity Score on both. | |
| `2` | Built 2 Facebook Ad lead generation campaigns (lending + lease buyout) | |
| `$3.23` | Two campaigns for the same client, same operator, same method, and a $3.23 gap between them: $7.98 for lending and $11.21 for lease buyout. That | |
| `$7.98` | ame client, same operator, same method, and a $3.23 gap between them: $7.98 for lending and $11.21 for lease buyout. That gap is the interesting p | |
| `$11.21` | tor, same method, and a $3.23 gap between them: $7.98 for lending and $11.21 for lease buyout. That gap is the interesting part. Lease buyout is a | |
| `100/100` | Both accounts hit 100/100 on Meta's Opportunity Score, which is a measure of setup completeness | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/nevada/`

29 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `$5.08 B` | $5.08 B2B Cost Per Lead: Facebook Ads for Nevada Access | |
| `$5.08 B` | Nevada Access Solutions: $5.08 B2B cost per lead. | |
| `$5.08` | $5.08 | |
| `63%` | 63% | |
| `64` | 64 | |
| `43,927` | 43,927 | |
| `$100` | Reach on $100 awareness spend | |
| `64` | Campaign summary card: 64 website leads at $5.08 against a $13.19 industry median. | |
| `$5.08` | Campaign summary card: 64 website leads at $5.08 against a $13.19 industry median. | |
| `$13.19` | Campaign summary card: 64 website leads at $5.08 against a $13.19 industry median. | |
| `$1K+` | A B2B company selling high-ticket packages ($1K+) needed qualified leads at low cost. Their previous campaigns were no | |
| `3` | Awareness campaign: 3 ad sets, 6 creatives for top-of-funnel reach | |
| `6` | Awareness campaign: 3 ad sets, 6 creatives for top-of-funnel reach | |
| `6` | 6 lead creatives tested to find winners | |
| `$100` | The awareness layer ran first with a $100 spend, reaching 43,927 people. This built a warm audience that we coul | |
| `43,927` | The awareness layer ran first with a $100 spend, reaching 43,927 people. This built a warm audience that we could retarget with lead-f | |
| `64` | we could retarget with lead-focused ads. The lead campaign pulled in 64 website leads at $5.08 per lead. That number came in 63% below what M | |
| `$5.08` | ith lead-focused ads. The lead campaign pulled in 64 website leads at $5.08 per lead. That number came in 63% below what Meta itself benchmarks fo | |
| `63%` | ign pulled in 64 website leads at $5.08 per lead. That number came in 63% below what Meta itself benchmarks for similar ad sets. The full-funne | |
| `$5.08` | $5.08 per lead against a $13.19 industry median is the headline, but the str | |
| `$13.19` | $5.08 per lead against a $13.19 industry median is the headline, but the structure is the more useful | |
| `$100` | tructure is the more useful finding. The awareness layer ran first on $100 and reached 43,927 people; the lead campaign then retargeted that warm | |
| `43,927` | ore useful finding. The awareness layer ran first on $100 and reached 43,927 people; the lead campaign then retargeted that warm pool. Running lea | |
| `$100` | cold to the same audience would almost certainly have cost more. The $100 was buying cheaper leads later, not awareness for its own sake. | |
| `64` | 64 leads is a modest sample. At that volume, cost per lead is still movi | |
| `$5.08` | . At that volume, cost per lead is still moving, and I wouldn't treat $5.08 as a stable long-run figure for this account: I'd expect it to drift u | |
| `$1K+` | se are form leads, not qualified opportunities. For a company selling $1K+ packages, the number that ultimately matters is how many of the 64 be | |
| `64` | $1K+ packages, the number that ultimately matters is how many of the 64 became sales conversations, and that sits with the client's CRM rathe | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/pretty-party-platters/`

73 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `670` | 670 to 2,800 Organic Visits: SEO for Pretty Party Platters | |
| `2,800` | 670 to 2,800 Organic Visits: SEO for Pretty Party Platters | |
| `670` | Pretty Party Platters: 670 to 2,800 organic visits a month. | |
| `2,800` | Pretty Party Platters: 670 to 2,800 organic visits a month. | |
| `262` | . Ten months from the first audit: traffic up more than fourfold, and 262 pages now cited by AI assistants. | |
| `2` | 2.8K | |
| `670` | Monthly organic visits, from 670 | |
| `1` | 1.4K | |
| `669` | Keywords ranking, from 669 | |
| `262` | 262 | |
| `241` | 241 | |
| `90` | Backlinks, from 90 | |
| `150` | 150 | |
| `82` | Referring domains, from 82 | |
| `1` | Before. Semrush domain analytics, 1 October 2025: authority score 11, 670 organic visits, 669 keywords, 8 | |
| `2025` | Before. Semrush domain analytics, 1 October 2025: authority score 11, 670 organic visits, 669 keywords, 82 referring d | |
| `11` | Before. Semrush domain analytics, 1 October 2025: authority score 11, 670 organic visits, 669 keywords, 82 referring domains, 90 backlinks | |
| `670` | Before. Semrush domain analytics, 1 October 2025: authority score 11, 670 organic visits, 669 keywords, 82 referring domains, 90 backlinks. | |
| `669` | in analytics, 1 October 2025: authority score 11, 670 organic visits, 669 keywords, 82 referring domains, 90 backlinks. | |
| `82` | 1 October 2025: authority score 11, 670 organic visits, 669 keywords, 82 referring domains, 90 backlinks. | |
| `90` | ity score 11, 670 organic visits, 669 keywords, 82 referring domains, 90 backlinks. | |
| `2` | After. 2.8K organic visits, 1.4K keywords, 150 referring domains, 241 backlink | |
| `1` | After. 2.8K organic visits, 1.4K keywords, 150 referring domains, 241 backlinks, and 262 pages cite | |
| `150` | After. 2.8K organic visits, 1.4K keywords, 150 referring domains, 241 backlinks, and 262 pages cited across ChatGPT, | |
| `241` | After. 2.8K organic visits, 1.4K keywords, 150 referring domains, 241 backlinks, and 262 pages cited across ChatGPT, AI Overviews, AI Mode | |
| `262` | anic visits, 1.4K keywords, 150 referring domains, 241 backlinks, and 262 pages cited across ChatGPT, AI Overviews, AI Mode and Gemini. | |
| `2025` | rting point than a dead site and a harder one to improve. The October 2025 audit found the problem was not visibility but quality: 669 keywords | |
| `669` | October 2025 audit found the problem was not visibility but quality: 669 keywords ranking, only about 670 visits a month, and almost none of t | |
| `670` | blem was not visibility but quality: 669 keywords ranking, only about 670 visits a month, and almost none of those keywords attached to anythin | |
| `45` | none of those keywords attached to anything a customer would buy. Of 45 pages crawled, 2 were healthy and 41 had issues. | |
| `2` | words attached to anything a customer would buy. Of 45 pages crawled, 2 were healthy and 41 had issues. | |
| `41` | nything a customer would buy. Of 45 pages crawled, 2 were healthy and 41 had issues. | |
| `4` | Clear the technical debt first: 4 errors, 402 warnings and 66 notices, plus robots.txt, redirects and c | |
| `402` | Clear the technical debt first: 4 errors, 402 warnings and 66 notices, plus robots.txt, redirects and crawl depth. | |
| `66` | Clear the technical debt first: 4 errors, 402 warnings and 66 notices, plus robots.txt, redirects and crawl depth. | |
| `200` | Competitor audit, since the audit showed rivals typically carrying 200+ referring domains against this site's 82. | |
| `82` | rivals typically carrying 200+ referring domains against this site's 82. | |
| `41` | The technical pass came first for the usual reason: 41 of 45 crawled pages carrying issues puts a ceiling on everything else | |
| `45` | The technical pass came first for the usual reason: 41 of 45 crawled pages carrying issues puts a ceiling on everything else. But | |
| `670` | Organic traffic went from roughly 670 visits a month to 2,800, about 4.2 times. Keywords ranking went from | |
| `2,800` | Organic traffic went from roughly 670 visits a month to 2,800, about 4.2 times. Keywords ranking went from 669 to 1,400. Referring | |
| `4.2` | Organic traffic went from roughly 670 visits a month to 2,800, about 4.2 times. Keywords ranking went from 669 to 1,400. Referring domains wen | |
| `669` | visits a month to 2,800, about 4.2 times. Keywords ranking went from 669 to 1,400. Referring domains went from 82 to 150 and backlinks from 90 | |
| `1,400` | a month to 2,800, about 4.2 times. Keywords ranking went from 669 to 1,400. Referring domains went from 82 to 150 and backlinks from 90 to 241, | |
| `82` | Keywords ranking went from 669 to 1,400. Referring domains went from 82 to 150 and backlinks from 90 to 241, against an audit that had flagge | |
| `150` | rds ranking went from 669 to 1,400. Referring domains went from 82 to 150 and backlinks from 90 to 241, against an audit that had flagged the l | |
| `90` | 69 to 1,400. Referring domains went from 82 to 150 and backlinks from 90 to 241, against an audit that had flagged the link profile as the sin | |
| `241` | 1,400. Referring domains went from 82 to 150 and backlinks from 90 to 241, against an audit that had flagged the link profile as the single big | |
| `262` | The result I did not forecast is the AI one. Semrush now reports 262 pages of the site cited across AI assistants, split ChatGPT 85, Googl | |
| `85` | ports 262 pages of the site cited across AI assistants, split ChatGPT 85, Google AI Overviews 99, AI Mode 142 and Gemini 20, with 42 mentions. | |
| `99` | ite cited across AI assistants, split ChatGPT 85, Google AI Overviews 99, AI Mode 142 and Gemini 20, with 42 mentions. The audit had noted the | |
| `142` | ross AI assistants, split ChatGPT 85, Google AI Overviews 99, AI Mode 142 and Gemini 20, with 42 mentions. The audit had noted the site's AI Se | |
| `20` | nts, split ChatGPT 85, Google AI Overviews 99, AI Mode 142 and Gemini 20, with 42 mentions. The audit had noted the site's AI Search Health wa | |
| `42` | t ChatGPT 85, Google AI Overviews 99, AI Mode 142 and Gemini 20, with 42 mentions. The audit had noted the site's AI Search Health was already | |
| `92%` | mentions. The audit had noted the site's AI Search Health was already 92%, a strong technical baseline, and that what it lacked was authority a | |
| `4.2x` | A 4.2x traffic increase on a site that was already ranking is a different ac | |
| `262` | The 262 cited pages is the number I would point at. Every other case study on | |
| `10` | four different AI assistants, on a domain with an authority score of 10. That is worth knowing precisely because it suggests citation is not | |
| `11` | The authority score went down, not up. It was 11 at the audit and is 10 now. The audit set an explicit goal of improvi | |
| `10` | The authority score went down, not up. It was 11 at the audit and is 10 now. The audit set an explicit goal of improving it from 11 within si | |
| `11` | it and is 10 now. The audit set an explicit goal of improving it from 11 within six months, and that goal was missed. Referring domains nearly | |
| `31%` | The +31% and +34% on the screenshot are Semrush's own period-over-period delta | |
| `34%` | The +31% and +34% on the screenshot are Semrush's own period-over-period deltas , not t | |
| `670` | s , not the change since the audit. The change since the audit is the 670 to 2,800 and 669 to 1,400 comparison, measured between the two screen | |
| `2,800` | the change since the audit. The change since the audit is the 670 to 2,800 and 669 to 1,400 comparison, measured between the two screenshots abo | |
| `669` | e since the audit. The change since the audit is the 670 to 2,800 and 669 to 1,400 comparison, measured between the two screenshots above. | |
| `1,400` | the audit. The change since the audit is the 670 to 2,800 and 669 to 1,400 comparison, measured between the two screenshots above. | |
| `3` | The before figures are from the website audit report dated 3 October 2025 for www.prettypartyplatters.com, with the underlying Sem | |
| `2025` | The before figures are from the website audit report dated 3 October 2025 for www.prettypartyplatters.com, with the underlying Semrush dashboar | |
| `1` | .prettypartyplatters.com, with the underlying Semrush dashboard dated 1 October 2025. The after figures are the current Semrush account view, | |
| `2025` | typlatters.com, with the underlying Semrush dashboard dated 1 October 2025. The after figures are the current Semrush account view, United State | |
| `39` | . For the opposite starting point, see Hills Harvest , which began at 39 visits a month. | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/roofing/`

26 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `70` | 70 Roofing Leads at $66.60 Cost Per Lead | |
| `$66.60` | 70 Roofing Leads at $66.60 Cost Per Lead | |
| `70` | Roofing Company: 70 leads at $66.60 each. | |
| `$66.60` | Roofing Company: 70 leads at $66.60 each. | |
| `70` | 70 | |
| `$66.60` | $66.60 | |
| `$115` | Cost per lead (category benchmarks exceed $115) | |
| `$4,661.96` | $4,661.96 | |
| `$12,900` | Spent so far of a $12,900 budget: campaign still active | |
| `36,218` | 36,218 | |
| `75,232` | 75,232 | |
| `70` | Meta Ads Manager: 70 leads at $66.60, $4,661.96 spent of a $12,900 budget. | |
| `$66.60` | Meta Ads Manager: 70 leads at $66.60, $4,661.96 spent of a $12,900 budget. | |
| `$4,661.96` | Meta Ads Manager: 70 leads at $66.60, $4,661.96 spent of a $12,900 budget. | |
| `$12,900` | Meta Ads Manager: 70 leads at $66.60, $4,661.96 spent of a $12,900 budget. | |
| `$12,900` | Built and managed a $12,900 Facebook Ads lead generation campaign | |
| `$66.60` | $66.60 per lead sounds high until you place it. Roofing is one of the most ex | |
| `2026` | it. Roofing is one of the most expensive verticals on Meta. Published 2026 benchmarks put cost per lead in the category above $115, so $66.60 is | |
| `$115,` | ta. Published 2026 benchmarks put cost per lead in the category above $115, so $66.60 is roughly 40% under a typical figure for the category. Cont | |
| `$66.60` | shed 2026 benchmarks put cost per lead in the category above $115, so $66.60 is roughly 40% under a typical figure for the category. Context is doi | |
| `40%` | ks put cost per lead in the category above $115, so $66.60 is roughly 40% under a typical figure for the category. Context is doing all the wor | |
| `$66` | ract value. A roofing job worth several thousand dollars can absorb a $66 lead in a way a $60 product never could. | |
| `$60` | g job worth several thousand dollars can absorb a $66 lead in a way a $60 product never could. | |
| `$4,661.96` | This campaign is still running . It has spent $4,661.96 of a $12,900 budget, so the figures on this page are a snapshot rather | |
| `$12,900` | This campaign is still running . It has spent $4,661.96 of a $12,900 budget, so the figures on this page are a snapshot rather than a final | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/scalp-shop/`

31 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `$86` | $86 to $3.91 Cost Per Lead: Facebook Ads, US Hair Clinic | |
| `$3.91` | $86 to $3.91 Cost Per Lead: Facebook Ads, US Hair Clinic | |
| `$86` | The Scalp Shop: $86 to $3.91 cost per lead. | |
| `$3.91` | The Scalp Shop: $86 to $3.91 cost per lead. | |
| `$3.91` | $3.91 | |
| `$86` | Cost per lead (down from $86) | |
| `95%` | 95% | |
| `94/100` | 94/100 | |
| `35` | 35 | |
| `27` | 27 | |
| `$86` | Campaign summary card: cost per lead from $86 to $14 to $3.91, 94/100 Meta Opportunity Score. | |
| `$14` | Campaign summary card: cost per lead from $86 to $14 to $3.91, 94/100 Meta Opportunity Score. | |
| `$3.91` | Campaign summary card: cost per lead from $86 to $14 to $3.91, 94/100 Meta Opportunity Score. | |
| `94/100` | Campaign summary card: cost per lead from $86 to $14 to $3.91, 94/100 Meta Opportunity Score. | |
| `$50` | A US-based hair clinic needed consistent, low-cost leads on a $50/day budget. They had been running ads before but the cost per lead wa | |
| `35` | Tested 35 Facebook Ad campaigns across audiences, creatives, and placements | |
| `$86` | Iterated CPL down systematically from $86 to $14 to $3.91 per lead | |
| `$14` | Iterated CPL down systematically from $86 to $14 to $3.91 per lead | |
| `$3.91` | Iterated CPL down systematically from $86 to $14 to $3.91 per lead | |
| `$86` | The first round of campaigns gave us a baseline of $86 per lead. That was clearly too high for the budget. I reworked the aud | |
| `$14` | nd narrowed down placements. The second phase brought the CPL down to $14. From there, it was about finding the best-performing combinations an | |
| `$3.91` | and pushing budget toward them. The final active campaign settled at $3.91 per lead with 27 website leads and a 94/100 Meta Opportunity Score. | |
| `27` | toward them. The final active campaign settled at $3.91 per lead with 27 website leads and a 94/100 Meta Opportunity Score. | |
| `94/100` | active campaign settled at $3.91 per lead with 27 website leads and a 94/100 Meta Opportunity Score. | |
| `94/100` | The final campaign carried a 94/100 Meta Opportunity Score with 27 website leads. On a $50/day budget, 35 | |
| `27` | The final campaign carried a 94/100 Meta Opportunity Score with 27 website leads. On a $50/day budget, 35 campaigns is a lot of testing. | |
| `$50` | n carried a 94/100 Meta Opportunity Score with 27 website leads. On a $50/day budget, 35 campaigns is a lot of testing. The volume was necessar | |
| `35` | 00 Meta Opportunity Score with 27 website leads. On a $50/day budget, 35 campaigns is a lot of testing. The volume was necessary precisely bec | |
| `$3.91` | $3.91 is the cost on the winning campaign, not a blended average across all | |
| `35` | is the cost on the winning campaign, not a blended average across all 35. Most of those campaigns cost more, and several were shut off. The ho | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/tombizmerch/`

41 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `64` | 64 B2B Leads in 7 Days at $12.23 Cost Per Lead | |
| `7` | 64 B2B Leads in 7 Days at $12.23 Cost Per Lead | |
| `$12.23` | 64 B2B Leads in 7 Days at $12.23 Cost Per Lead | |
| `64` | Tombizmerch: 64 B2B leads in seven days. | |
| `$782.84` | ified business buyers before the tournament started. Three campaigns, $782.84, and a week to do it in. | |
| `64` | 64 | |
| `$12.23` | $12.23 | |
| `$782.84` | $782.84 | |
| `3` | 3 | |
| `7` | 7 | |
| `1` | Campaign 1 | |
| `23` | 23 | |
| `$11.16` | $11.16 | |
| `$256.74` | $256.74 | |
| `2` | Campaign 2 | |
| `21` | 21 | |
| `$12.53` | $12.53 | |
| `$263.12` | $263.12 | |
| `3` | Campaign 3 | |
| `20` | 20 | |
| `$13.15` | $13.15 | |
| `$262.98` | $262.98 | |
| `$12.23` | $12.23 avg | |
| `1` | Campaign 1: 23 leads at $11.16, $256.74 spent. | |
| `23` | Campaign 1: 23 leads at $11.16, $256.74 spent. | |
| `$11.16` | Campaign 1: 23 leads at $11.16, $256.74 spent. | |
| `$256.74` | Campaign 1: 23 leads at $11.16, $256.74 spent. | |
| `2` | Campaign 2: 21 leads at $12.53. | |
| `21` | Campaign 2: 21 leads at $12.53. | |
| `$12.53` | Campaign 2: 21 leads at $12.53. | |
| `3` | Campaign 3: 20 leads at $13.15. | |
| `20` | Campaign 3: 20 leads at $13.15. | |
| `$13.15` | Campaign 3: 20 leads at $13.15. | |
| `$2` | erage. Three campaigns against three different segments landed within $2 of each other on cost per lead: 23, 21 and 20 leads respectively. When | |
| `23` | e different segments landed within $2 of each other on cost per lead: 23, 21 and 20 leads respectively. When results cluster that tightly acro | |
| `21` | fferent segments landed within $2 of each other on cost per lead: 23, 21 and 20 leads respectively. When results cluster that tightly across g | |
| `20` | segments landed within $2 of each other on cost per lead: 23, 21 and 20 leads respectively. When results cluster that tightly across genuinel | |
| `$12.23` | $12.23 is strong for niche B2B. This is a business audience buying a wholesal | |
| `$12` | an this, and while those aggregate figures vary a lot by methodology, $12 for a qualified business enquiry in a specialist category indicates re | |
| `$12.23` | f fast enough to justify scaling into the tournament window, not that $12.23 holds indefinitely. | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `cases/wardrobe-by-syra/`

89 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `4` | Wardrobe By Syra: 4 Meta Campaigns, 4 Objectives | |
| `12,813` | 12,813 | |
| `$0.02` | $0.02 | |
| `121` | 121 | |
| `$0.71` | Website purchases at $0.71 average | |
| `333,110` | 333,110 | |
| `96%` | Organic Reel views, 96% non-followers | |
| `$712` | $712 | |
| `2024` | eshi fashion brand. I ran four distinct campaigns for them across the 2024–2025 Eid seasons: two click-to-Messenger campaigns, one website conve | |
| `2025` | fashion brand. I ran four distinct campaigns for them across the 2024–2025 Eid seasons: two click-to-Messenger campaigns, one website conversion | |
| `12,813` | 12,813 conversations at $0.04 | |
| `$0.04` | 12,813 conversations at $0.04 | |
| `$576.51` | $576.51 | |
| `514,208` | 514,208 | |
| `$0.03` | $0.03 average, best ad set $0.02 | |
| `$0.02` | $0.03 average, best ad set $0.02 | |
| `$135.49` | $135.49 | |
| `225,566` | 225,566 | |
| `121` | 121 purchases at $0.71 average | |
| `$0.71` | 121 purchases at $0.71 average | |
| `$85.69` | $85.69 | |
| `333,110` | 333,110 views, 40,000 Tk extra outlet sales | |
| `40,000` | 333,110 views, 40,000 Tk extra outlet sales | |
| `$0` | $0 (organic) | |
| `$797.69` | Total paid spend across the three paid campaigns was $797.69 . The reel was organic. | |
| `01` | 01 · Eid ul Adha: 12,813 conversations at $0.04 | |
| `12,813` | 01 · Eid ul Adha: 12,813 conversations at $0.04 | |
| `$0.04` | 01 · Eid ul Adha: 12,813 conversations at $0.04 | |
| `365` | Instagram engaged audience, April website/buyer audience, Lookalike (365-day engagement), Advantage+ audience, and test sets | |
| `37` | 37 unique creatives with Eid-themed visuals and captions | |
| `3,190` | ws and conversational CTAs. The top ad set was Advantage+ Audience at 3,190 conversations at $0.04 each . Lookalike (365 days) and Instagram Enga | |
| `$0.04` | TAs. The top ad set was Advantage+ Audience at 3,190 conversations at $0.04 each . Lookalike (365 days) and Instagram Engaged also came in under $ | |
| `365` | Advantage+ Audience at 3,190 conversations at $0.04 each . Lookalike (365 days) and Instagram Engaged also came in under $0.05. What worked bes | |
| `$0.05` | each . Lookalike (365 days) and Instagram Engaged also came in under $0.05. What worked best was simple: product images with clear pricing and a | |
| `12,813` | Final campaign figures: 12,813 message conversions, $576.51 spend, 514,208 reach, 2,182,292 impressi | |
| `$576.51` | Final campaign figures: 12,813 message conversions, $576.51 spend, 514,208 reach, 2,182,292 impressions . | |
| `514,208` | Final campaign figures: 12,813 message conversions, $576.51 spend, 514,208 reach, 2,182,292 impressions . | |
| `2,182,292` | gn figures: 12,813 message conversions, $576.51 spend, 514,208 reach, 2,182,292 impressions . | |
| `2025` | Eid ul Adha 2025–12,813 message conversions on $576.51 of spend. | |
| `12,813` | Eid ul Adha 2025–12,813 message conversions on $576.51 of spend. | |
| `$576.51` | Eid ul Adha 2025–12,813 message conversions on $576.51 of spend. | |
| `02` | 02 · Eid message test: $0.02 on the best ad set | |
| `$0.02` | 02 · Eid message test: $0.02 on the best ad set | |
| `365` | age+ Audience, Page Engaged, Lookalike (3s video viewers), Lookalike (365-day engagement) | |
| `16` | 16 creatives with varied visuals, hooks and CTA styles | |
| `$0.02` | The best ad set was Lookalike (3s video viewers) at $0.02 per message on 151K reach. All four ad sets stayed under $0.04. Total | |
| `$0.04` | rs) at $0.02 per message on 151K reach. All four ad sets stayed under $0.04. Total spend $135.49 for 225,566 reach and 591,208 impressions. | |
| `$135.49` | ssage on 151K reach. All four ad sets stayed under $0.04. Total spend $135.49 for 225,566 reach and 591,208 impressions. | |
| `225,566` | K reach. All four ad sets stayed under $0.04. Total spend $135.49 for 225,566 reach and 591,208 impressions. | |
| `591,208` | ad sets stayed under $0.04. Total spend $135.49 for 225,566 reach and 591,208 impressions. | |
| `16` | The finding worth keeping: a 16-creative set on four well-chosen audiences matched the efficiency of | |
| `37` | ative set on four well-chosen audiences matched the efficiency of the 37-creative campaign. Past a certain point, more creative wasn't buying | |
| `591,208` | Eid message campaign: 591,208 impressions on $135.49, all ad sets under $0.04 per message. | |
| `$135.49` | Eid message campaign: 591,208 impressions on $135.49, all ad sets under $0.04 per message. | |
| `$0.04` | d message campaign: 591,208 impressions on $135.49, all ad sets under $0.04 per message. | |
| `03` | 03 · Website conversions: 121 purchases at $0.71 | |
| `121` | 03 · Website conversions: 121 purchases at $0.71 | |
| `$0.71` | 03 · Website conversions: 121 purchases at $0.71 | |
| `$1` | Scaled only while cost per purchase stayed under $1 | |
| `121` | Results: 121 website purchases at $0.71 average : 28 tote bags at $0.32 each on $9 | |
| `$0.71` | Results: 121 website purchases at $0.71 average : 28 tote bags at $0.32 each on $9.01 of spend, and 93 t-shirt | |
| `28` | Results: 121 website purchases at $0.71 average : 28 tote bags at $0.32 each on $9.01 of spend, and 93 t-shirts at $0.82 e | |
| `$0.32` | Results: 121 website purchases at $0.71 average : 28 tote bags at $0.32 each on $9.01 of spend, and 93 t-shirts at $0.82 each on $76.68. | |
| `$9.01` | 21 website purchases at $0.71 average : 28 tote bags at $0.32 each on $9.01 of spend, and 93 t-shirts at $0.82 each on $76.68. | |
| `93` | at $0.71 average : 28 tote bags at $0.32 each on $9.01 of spend, and 93 t-shirts at $0.82 each on $76.68. | |
| `$0.82` | ge : 28 tote bags at $0.32 each on $9.01 of spend, and 93 t-shirts at $0.82 each on $76.68. | |
| `$76.68` | ags at $0.32 each on $9.01 of spend, and 93 t-shirts at $0.82 each on $76.68. | |
| `121` | Conversion campaigns: 121 purchases at $0.71 average. | |
| `$0.71` | Conversion campaigns: 121 purchases at $0.71 average. | |
| `04` | 04 · Seasonal reel: 333,110 views, 96% non-followers | |
| `333,110` | 04 · Seasonal reel: 333,110 views, 96% non-followers | |
| `96%` | 04 · Seasonal reel: 333,110 views, 96% non-followers | |
| `25%` | ine performance held, and every competitor was running near-identical 25% discount ads. The market had discount fatigue. | |
| `25%` | Held the 25% discount to the final five seconds, with a hard deadline of 1 Septemb | |
| `1` | d the 25% discount to the final five seconds, with a hard deadline of 1 September | |
| `333,110` | It reached 333,110 views with 96% of the audience non-followers , 2,284 interactions, 1, | |
| `96%` | It reached 333,110 views with 96% of the audience non-followers , 2,284 interactions, 1,368 "Haha" reac | |
| `2,284` | It reached 333,110 views with 96% of the audience non-followers , 2,284 interactions, 1,368 "Haha" reactions, 80+ comments and a 15-second av | |
| `1,368` | 10 views with 96% of the audience non-followers , 2,284 interactions, 1,368 "Haha" reactions, 80+ comments and a 15-second average watch time. Th | |
| `80` | audience non-followers , 2,284 interactions, 1,368 "Haha" reactions, 80+ comments and a 15-second average watch time. The client reported 40, | |
| `15` | wers , 2,284 interactions, 1,368 "Haha" reactions, 80+ comments and a 15-second average watch time. The client reported 40,000 Tk in additiona | |
| `40,000` | 80+ comments and a 15-second average watch time. The client reported 40,000 Tk in additional outlet sales across the two days (31 August – 1 Sept | |
| `31` | nt reported 40,000 Tk in additional outlet sales across the two days (31 August – 1 September). | |
| `1` | 40,000 Tk in additional outlet sales across the two days (31 August – 1 September). | |
| `333,110` | 333,110 views, 96% from non-followers. | |
| `96%` | 333,110 views, 96% from non-followers. | |
| `12,813` | Cheap conversations are a proxy, not revenue. 12,813 conversations only mattered because the brand staffed the inbox to an | |
| `$576.51` | keep up. Bought without that capacity, they would have been a wasted $576.51. | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `contact/`

1 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `free-audit/`

17 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `$500` | Under $500 | |
| `$500` | $500 – $1,500 | |
| `$1,500` | $500 – $1,500 | |
| `$1,500` | $1,500 – $5,000 | |
| `$5,000` | $1,500 – $5,000 | |
| `$5,000` | $5,000 – $15,000 | |
| `$15,000` | $5,000 – $15,000 | |
| `$15,000` | $15,000+ | |
| `1,000` | Under 1,000 | |
| `1,000` | 1,000 – 5,000 | |
| `5,000` | 1,000 – 5,000 | |
| `5,000` | 5,000 – 20,000 | |
| `20,000` | 5,000 – 20,000 | |
| `20,000` | 20,000 – 100,000 | |
| `100,000` | 20,000 – 100,000 | |
| `100,000` | 100,000+ | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `projects/`

3 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `15` | ood invoice tool. Couldn't find one that wasn't bloated or paywalled. 15 templates, PDF export, sharable links. No account required. | |
| `100` | 100+ curated prompts for Google Ads, SEO, social media, and productivity. | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `projects/daag/`

1 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `projects/ismybabyalright/`

1 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `projects/prompt-black-magic/`

3 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `100` | over and over from scattered notes. So I built a single library with 100+ curated prompts organized by category. | |
| `100` | 100+ curated prompts across multiple marketing categories | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `projects/quillbill/`

3 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `15` | It has 15+ professional invoice templates, real-time preview as you type, PDF e | |
| `15` | 15+ professional invoice templates | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `services/`

13 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `2020` | I'm a freelance Meta Ads and SEO specialist . Since 2020 I've managed more than $250,000 in ad spend across 40+ accounts for b | |
| `$250,000` | lance Meta Ads and SEO specialist . Since 2020 I've managed more than $250,000 in ad spend across 40+ accounts for businesses in the United States, C | |
| `40` | alist . Since 2020 I've managed more than $250,000 in ad spend across 40+ accounts for businesses in the United States, Canada and Singapore. | |
| `$86` | I, and daily optimisation. Best documented result: cost per lead from $86 to $3.91. | |
| `$3.91` | daily optimisation. Best documented result: cost per lead from $86 to $3.91. | |
| `12,813` | ns that open a chat instead of a checkout. My highest-volume channel: 12,813 conversations for $576.51, about four cents each. | |
| `$576.51` | ad of a checkout. My highest-volume channel: 12,813 conversations for $576.51, about four cents each. | |
| `1` | , and content that ranks, across industries. Documented: zero to Page 1 in three months, and #1 for a national insurance term. | |
| `1` | , across industries. Documented: zero to Page 1 in three months, and #1 for a national insurance term. | |
| `$1,000` | Not a hard one, but below roughly $1,000 a month the maths gets difficult: a small budget can't generate enough | |
| `30` | affic immediately. SEO is slower: local map-pack movement can show in 30 to 90 days, competitive organic rankings usually take four to six mon | |
| `90` | immediately. SEO is slower: local map-pack movement can show in 30 to 90 days, competitive organic rankings usually take four to six months. | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `services/messenger-ads/`

13 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `$0.04` | $0.04 | |
| `12,813` | Per conversation, 12,813 of them | |
| `$0.02` | $0.02 | |
| `$576.51` | Reach on $576.51 of spend | |
| `121` | For the same client I also ran a conversion campaign that produced 121 purchases at $0.71 average . Both were profitable. They were doing di | |
| `$0.71` | lient I also ran a conversion campaign that produced 121 purchases at $0.71 average . Both were profitable. They were doing different jobs. | |
| `2025` | In fashion e-commerce campaigns I ran in Bangladesh during 2025, conversations cost between $0.02 and $0.04 each. The largest single | |
| `$0.02` | campaigns I ran in Bangladesh during 2025, conversations cost between $0.02 and $0.04 each. The largest single campaign produced 12,813 conversati | |
| `$0.04` | I ran in Bangladesh during 2025, conversations cost between $0.02 and $0.04 each. The largest single campaign produced 12,813 conversations for $5 | |
| `12,813` | st between $0.02 and $0.04 each. The largest single campaign produced 12,813 conversations for $576.51 with 514,208 people reached. Costs in North | |
| `$576.51` | 4 each. The largest single campaign produced 12,813 conversations for $576.51 with 514,208 people reached. Costs in North American and European mark | |
| `514,208` | argest single campaign produced 12,813 conversations for $576.51 with 514,208 people reached. Costs in North American and European markets are mate | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `services/meta-ads-management/`

29 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `$3.91` | $3.91 | |
| `$86` | Cost per lead, down from $86 | |
| `$5.08` | $5.08 | |
| `63%` | B2B cost per lead, 63% below benchmark | |
| `64` | 64 | |
| `7` | B2B leads in 7 days at $12.23 | |
| `$12.23` | B2B leads in 7 days at $12.23 | |
| `100/100` | 100/100 | |
| `1` | 1. Establish what a lead is allowed to cost | |
| `$40` | and roughly what share of enquiries convert. That gives a ceiling. A $40 cost per lead is excellent for a business closing $3,000 contracts and | |
| `$3,000` | es a ceiling. A $40 cost per lead is excellent for a business closing $3,000 contracts and fatal for one selling a $60 treatment, and most accounts | |
| `$60` | t for a business closing $3,000 contracts and fatal for one selling a $60 treatment, and most accounts are optimised without anyone having done | |
| `3` | 3. Structure for the budget you actually have | |
| `$50` | th Advantage+ is good advice on a large budget with strong signal. On $50 a day it isn't, because you never accumulate enough conversions per ad | |
| `4` | 4. Test creative against the objection, not the product | |
| `$86` | Lead generation for a US hair and scalp clinic (cost per lead $86 to $3.91 across 35 campaigns), B2B access solutions in Nevada ($5.08 p | |
| `$3.91` | Lead generation for a US hair and scalp clinic (cost per lead $86 to $3.91 across 35 campaigns), B2B access solutions in Nevada ($5.08 per lead, | |
| `35` | ion for a US hair and scalp clinic (cost per lead $86 to $3.91 across 35 campaigns), B2B access solutions in Nevada ($5.08 per lead, 63% below | |
| `$5.08` | ad $86 to $3.91 across 35 campaigns), B2B access solutions in Nevada ($5.08 per lead, 63% below Meta's own benchmark), a FIFA merchandise store (6 | |
| `63%` | across 35 campaigns), B2B access solutions in Nevada ($5.08 per lead, 63% below Meta's own benchmark), a FIFA merchandise store (64 B2B leads i | |
| `64` | per lead, 63% below Meta's own benchmark), a FIFA merchandise store (64 B2B leads in seven days), a US lending company and a roofing contract | |
| `$86` | Longer write-up of the method: How I cut a cost per lead from $86 to $3.91 , including the two rounds that made performance worse. | |
| `$3.91` | Longer write-up of the method: How I cut a cost per lead from $86 to $3.91 , including the two rounds that made performance worse. | |
| `$3.91` | ference: across five accounts I've managed, cost per lead ranged from $3.91 for a local consumer service to $12.23 for niche B2B. Published indust | |
| `$12.23` | aged, cost per lead ranged from $3.91 for a local consumer service to $12.23 for niche B2B. Published industry benchmarks for 2026 put the all-indu | |
| `2026` | er service to $12.23 for niche B2B. Published industry benchmarks for 2026 put the all-industry average closer to $27, with B2B considerably hig | |
| `$27,` | d industry benchmarks for 2026 put the all-industry average closer to $27, with B2B considerably higher. If you're paying more than a customer is | |
| `$1,000` | Around $1,000 a month for ongoing management. Below that, the account can't generate | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |

### `services/seo/`

15 numeric claims.

| Value | Context on live site | New location |
|---|---|---|
| `1` | ile, and content that ranks. Documented: zero organic traffic to Page 1 in three months. | |
| `1` | Page 1 | |
| `75%` | In three months from zero, +75% traffic | |
| `1` | #1 | |
| `2` | 2.8K | |
| `670` | Organic visits a month, from 670 | |
| `700` | 700+ | |
| `39` | Organic visits a month, from 39 | |
| `8` | pear for but do not win: impressions without clicks, positions in the 8 to 15 range. Those are the cheapest wins available, because the page | |
| `15` | for but do not win: impressions without clicks, positions in the 8 to 15 range. Those are the cheapest wins available, because the page alread | |
| `1` | Longer write-up of the method: Ranking a medical clinic on Page 1 in three months . | |
| `30` | Local map-pack movement can show within 30 to 90 days. Competitive organic rankings usually take four to six mon | |
| `90` | Local map-pack movement can show within 30 to 90 days. Competitive organic rankings usually take four to six months of | |
| `1` | r to six months of consistent work. The Singapore clinic reached Page 1 in three months, but it started from almost nothing: no penalty to re | |
| `2026` | © 2026 Arshad Hossain · Meta Ads & SEO | |
