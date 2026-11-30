# arshadhossain.com: rebuild brief for Claude Code

---

## READ ME FIRST (for Arshad, not for Claude Code)

**How to use this file**

1. Create an empty folder on your computer (e.g. `arshadhossain-v3`) and save this file inside it as `BUILD_PROMPT.md`.
2. Put any assets you have into a subfolder called `/_inbox/` before you start:
   - A professional headshot (or two). **This is the single biggest upgrade you can make.** Every top agency site in the research shows real people. Yours shows none.
   - Client logos you have written permission to show (SVG or PNG).
   - Original, uncropped screenshots for every case study (Ads Manager, Search Console, GA4, Semrush/Ahrefs), with dates visible.
   - Any client quotes with full names, titles and (ideally) photos or LinkedIn URLs.
   - If you have them: Meta Blueprint / Google certifications, Clutch or Google review links.
   - A 60–90 second vertical or horizontal video of you explaining what you do and who it's for (phone + window light + clip-on mic is enough). Captions will be added.
   - Your booking link (Cal.com or Calendly) for a 20-minute call, if you want one on the site.
   - One anonymized past audit you've sent a prospect (PDF or screenshots). It becomes the "sample audit" on the site.
   - Any 30-second video testimonials from clients.
3. Open the folder in Claude Code and type:
   > Read BUILD_PROMPT.md in full and execute it. Stop at every checkpoint marked 🛑 and wait for my reply.
4. Before you start, fill in Section 17 ("Decisions only Arshad can make", 28 items). Anything you leave blank, Claude Code will use the recommended default and mark with a `TODO(arshad)` comment so you can find it later.

*Version 2 (29 Nov 2026): adds ideas from Khalid Farhan's Agency Masterclass deck: lane pages, offer design, value-first pricing, teardowns, private audit pages, the 60-second check, testimonial and referral helpers, and a brand kit. A separate file, `masterclass-coverage-map.md`, lists every slide and what was used.*

---

# THE PROMPT

You are a senior product designer, conversion copywriter, SEO engineer and front-end engineer working as one person. Your job is to rebuild **arshadhossain.com** from scratch so it competes, visually and strategically, with the best performance-marketing agency websites in the US and Europe, while staying honest about what Arshad is: an independent, senior specialist, not a 100-person agency.

Read this whole document before writing any code. It contains (1) the business brief, (2) a diagnosis of the current site, (3) research on ten top agency websites, (4) positioning and copy direction, (5) the design system, (6) page-by-page specs, (7) technical, SEO and QA requirements, and (8) a phased build plan with review checkpoints.

---

## 1. Non-negotiable rules

1. **Never invent facts.** No made-up metrics, clients, logos, testimonials, awards, certifications, review counts, team members, dates or prices. Every number on the site must come from (a) this document, (b) the live site at https://www.arshadhossain.com, or (c) files Arshad puts in `/_inbox/`. If something is missing, render a clearly visible placeholder in development (`[TODO: total spend]`) and add a `TODO(arshad)` code comment. List every placeholder in `TODO-ARSHAD.md` at the project root.
2. **Preserve every existing URL.** The site already ranks and is cited by AI assistants. All 33 URLs in Section 9.1 (the 32 in today's sitemap plus `/projects/`) must keep working at the exact same path with a trailing slash. New pages get new URLs; renamed pages get 301 redirects.
3. **One source of truth for numbers.** All headline stats live in `src/data/facts.ts` and are imported everywhere. The current site contradicts itself (see 3.3); that must become impossible.
4. **US English** throughout (optimization, not optimisation; math, not maths). The audience is US, Canada and Singapore.
5. **No AI-sounding copy.** Follow the voice rules and banned-phrase list in Section 6.5. Read every paragraph back and cut anything that sounds like a template.
6. **Accessibility is WCAG 2.2 AA minimum.** Performance budgets in Section 13 are hard requirements, not targets.
7. **Ask, don't assume,** at every 🛑 checkpoint. Otherwise keep moving and use the defaults in Section 17.
8. **Every third-party statistic needs a checked source.** If you use an industry stat (e.g. on the SEO & AI page), open the original source, confirm the number and year, link it, and show the date. No source, no stat.
9. **Honest persuasion only.** Scarcity, urgency, guarantees and capacity claims appear only if Arshad confirms they are true in Section 17. No fake countdowns, no invented "spots left," no incentivized reviews.

---

## 2. Business brief: who Arshad is and what he sells

### 2.1 The person

- **Arshad Hossain**, independent Meta Ads and SEO specialist. Works solo: no agency layer, no account managers, no juniors. The person who audits the account is the person who changes it.
- Running paid campaigns since **2020**. Has done nothing else since.
- **$250K+ in ad spend managed across 40+ client accounts.**
- Based in **Dhaka, Bangladesh (UTC+6)**. Clients mainly in the **US, Canada and Singapore**; also Bangladesh and Australia (5 countries total).
- **BBA in Marketing, BRAC University, Dhaka (2016–2020).**
- LinkedIn: https://www.linkedin.com/in/arshad-hossain-8a6241130/
- Builds his own software tools with AI (see 2.6). This is useful proof for the tracking/integrations work.

### 2.2 Working principles (his own, from the current About page; these are the backbone of the brand)

1. Audit before quoting.
2. Fix measurement before optimizing.
3. Report failed tests openly, including weak months.
4. Every number should trace to a screenshot.
5. No guaranteed rankings or lead volume.
6. No agency layer. The person who reads the account makes the changes.
7. Ad spend is paid by the client directly to Meta. No percentage-of-spend fees.

### 2.3 Services (restructured)

The current homepage lists nine services, which dilutes him. The new site leads with **three core services**, supported by two productized one-off offers. Everything else is a footnote.

**Core (each gets its own page and a homepage card):**

| Service | URL | What it is | Best proof |
|---|---|---|---|
| Meta Ads Management | `/services/meta-ads-management/` | Facebook and Instagram lead generation and e-commerce. Targeting, creative testing and direction (he directs, doesn't produce), Pixel + Conversions API, daily optimization, honest reporting. | The Scalp Shop: cost per lead $86 → $3.91 |
| Click-to-Messenger Ads | `/services/messenger-ads/` | Campaigns that open a conversation instead of a checkout. His highest-volume channel. | Wardrobe By Syra: 12,813 conversations for $576.51 (~$0.04 each) |
| SEO & AI Search Visibility | `/services/seo/` | Technical SEO, local SEO and Google Business Profile, e-commerce SEO, content, plus visibility in AI assistants (ChatGPT, Gemini, Perplexity, Google AI Overviews). | Alami Clinic: page 1 in 3 months. Pretty Party Platters: 670 → 2,800 organic visits/month, 262 pages cited by AI assistants |

**Productized one-offs (shown on the Services hub and in engagement options, not as homepage cards):**

- **Free audit** → leads to a quote. (`/free-audit/`)
- **Tracking rebuild:** Pixel + Conversions API with event deduplication, CRM/form event passing. New page `/services/tracking-setup/` (Phase 2, see Section 9).
- **AI Visibility Report** (confirm in §17): what AI assistants say about the business versus competitors, plus fixes. An easy first purchase that leads into SEO work. `/services/ai-visibility-report/`.

**Footnote only (one line on the Services hub, no cards, no homepage mention):** organic social media, integrations and plugins, virtual assistant support. Confirm in Section 17 whether to keep VA at all; it weakens the specialist positioning.

### 2.4 How engagements work (keep, rewrite more clearly)

- **Monthly retainer:** ongoing ads management or SEO, month-to-month, reporting included.
- **One-off project:** audit, tracking rebuild, campaign launch, or fixed-scope content plan.
- Engagement type is recommended after the free audit.
- No hard minimum ad spend, but below roughly **$1,000/month** on Meta results are hard; smaller budgets are better served by an audit or one-off setup.
- **Included:** pre-work audit with tracking verification; campaign structure, audience strategy, budget allocation; creative direction and testing; Pixel and CAPI with deduplication; reporting, including weak months.
- **Not included:** ad spend; design and video production; guaranteed rankings or lead volume.
- Timelines (from current FAQ): paid media shows signals within days and meaningful optimization in 4–6 weeks; local SEO / map pack 30–90 days; competitive organic rankings usually 4–6 months.
- Works with agencies (white-label) as well as direct clients.

### 2.5 Proof inventory (use exactly; pull full detail and screenshots from each live case page)

**Headline stats** (put in `facts.ts`):

- `adSpendManaged`: "$250K+"
- `accountsManaged`: "40+"
- `countries`: 5 (US, Canada, Singapore, Bangladesh, Australia)
- `caseStudies`: 11 (count from the content collection at build time; never hard-code)
- `since`: 2020
- `bestCplReduction`: "95%" ($86 → $3.91, The Scalp Shop, best campaign, not blended; always say so in the tooltip)
- `bestOrganicGrowth`: "4.2x" (Pretty Party Platters, 670 → 2,800 visits/month)

**Case studies (11). Keep every slug:**

| # | Slug | Client | Market | Service | Headline result |
|---|---|---|---|---|---|
| 01 | `/cases/scalp-shop/` | The Scalp Shop (hair & scalp clinic) | El Paso, TX, USA | Facebook Ads | Cost per lead $86 → ~$14 → $3.91 over 35 campaigns; 94/100 Meta Opportunity Score; 27 website leads on the winning campaign; started on a $50/day budget |
| 02 | `/cases/nevada/` | Nevada Access Solutions | Nevada, USA | B2B Facebook Ads | 64 leads at $5.08 CPL |
| 03 | `/cases/wardrobe-by-syra/` | Wardrobe By Syra (fashion e-commerce) | Bangladesh | Meta / Messenger Ads | 12,813 Messenger conversations for $576.51 (~$0.04); 121 purchases at $0.71; organic Reel with 333,110 views |
| 04 | `/cases/lending/` | US lending company (anonymous at client's request) | USA | Facebook Ads | 45 leads across 2 accounts; 100/100 Meta Opportunity Score on both |
| 05 | `/cases/roofing/` | Roofing company (anonymous at client's request) | USA | Facebook Ads | 70 leads on a $12,900 budget; active and scaling |
| 06 | `/cases/tombizmerch/` | Tombizmerch (World Cup merchandise, B2B) | [TODO: market] | B2B Meta Ads | 64 qualified B2B leads at $12.23 on $782.84 spend in the first week |
| 07 | `/cases/alami-clinic/` | Alami Clinic (medical) | Singapore | Local / medical SEO | Zero organic traffic to page 1 in 3 months; +75% organic traffic |
| 08 | `/cases/gettakaful/` | GetTakaful (Shariah-compliant insurance) | Canada | SEO | #1 for "takaful insurance in canada" and "shariah insurance in canada" |
| 09 | `/cases/aifarming/` | AiFarming (AI home farming) | Toronto, Canada | SEO | Page 1 for "AI in home farming"; topical authority built from zero |
| 10 | `/cases/hills-harvest/` | Hills Harvest (halal food delivery) | Sydney, Australia | Local SEO | Organic visits 39 → 700+/month; #1 for halal delivery in two Sydney areas |
| 11 | `/cases/pretty-party-platters/` | Pretty Party Platters | USA | SEO & AI visibility | Organic visits 670 → 2,800/month; 262 pages cited by AI assistants |

Never show logos for cases 04 and 05 (anonymous).

**Testimonials (use exact wording from the live homepage; don't edit the quotes):**

- **Michael R.**, Owner, The Scalp Shop, El Paso, TX: "We were paying $86 per lead before Arshad took over. Within weeks, that dropped to under $4. He treats our budget like it's his own money."
- **Dr. Farhan**, Owner, Alami Clinic, Singapore: "We had zero organic traffic when we started. Three months later, we were on Page 1 of Google. Arshad's approach was methodical and the results were measurable."
- **Syra K.**, Founder, Wardrobe By Syra, Bangladesh: "12,000+ messages at 4 cents each during Eid. Our inbox was so full we had to bring in extra staff to handle orders."

The testimonial component must support optional fields for full name, photo, LinkedIn URL and link to the matching case study, so these can be upgraded later without code changes.

**Background timeline (About page and homepage):**

- David Albanese (fitness creator): paid social at $500/day, 2024–25
- IAH Marketing: consulting engagement, 5+ US SME clients, full-funnel campaigns, 2024
- Sklentr: ongoing engagement, clients in Singapore and Canada, 2023–present
- Munchies: late-night delivery startup, Dhaka, 2022–23
- BRAC University: BBA in Marketing, 2016–20

**Benchmarks (his strongest, most original asset):**

- `/benchmarks/facebook-ads-cost-per-lead/`: Facebook Ads cost per lead, US & Canada, five accounts, 2023–2026, range $3.91–$12.23, each broken down by vertical, country, spend and sample size.
- `/benchmarks/click-to-messenger-ads-cost/`: Click-to-Messenger ads, Bangladesh, three campaigns, 2025, $0.02–$0.04 per conversation.
- Methodology: figures read directly from Meta Ads Manager, Search Console or GA4; nothing modeled or extrapolated; running campaigns flagged rather than calculated; markets not blended; two clients anonymous at their request. Last reviewed 7 Aug 2026. Published under CC BY 4.0.

**Blog posts (8). Keep every slug:**

`/blog/facebook-ads-audit/`, `/blog/facebook-ads-vs-google-ads/`, `/blog/freelancer-vs-agency-vs-in-house/`, `/blog/local-seo-clinic-page-one/`, `/blog/messenger-ads-bangladesh/`, `/blog/meta-ads-cost-per-lead/`, `/blog/organic-vs-paid-social/`, `/blog/white-label-facebook-ads/`

### 2.6 Side projects (the "Lab")

Four tools he built with AI. Live links:
- **Daag (দাগ)**: civic accountability archive documenting misogynistic online commentary in Bangladesh, built with his brother. daag-bd.com
- **Is My Baby Alright?**: parenting companion (milestones, symptom triage, sleep logs, growth charts). ismybabyalright.com
- **QuillBill**: invoice and proposal generator, 15 templates, PDF export, no account needed. quill-bill.com
- **Prompt Black Magic**: library of 100+ AI prompts for Google Ads, SEO, social and productivity. promptblackmagic.com

### 2.7 Who the site is for (ICP)

1. **Owner-led service businesses** (clinics, home services, B2B services, lending, insurance) in the US, Canada and Singapore spending roughly $1,000–$15,000/month on Meta, who need cheaper, better leads and trustworthy tracking.
2. **E-commerce brands** (fashion, food, merch) who want purchases or conversations at a lower cost, plus organic growth.
3. **Agencies** that need a senior Meta Ads or SEO operator to white-label.

What they fear: being one of 50 accounts at an agency, paying for reports they can't read, numbers that don't match their bank account, long contracts, being upsold. Arshad's answer to every one of those fears already exists in his principles. The site's job is to prove it.

### 2.8 Lanes (industry + country + service)

A specialist gets replies; a generalist gets deleted. The main site stays broad enough for all three audiences above, but each **lane** gets its own landing page with its own one-line position, its own cases and its own FAQ. Start with the two lanes where Arshad already has proof:

| Lane | One-line position (default) | Proof on the page |
|---|---|---|
| **Clinics** (hair/scalp, medical, dental, aesthetics) | "I help clinics in the US, Canada and Singapore get more booked patients from Meta Ads and Google." | The Scalp Shop, Alami Clinic |
| **Home & B2B services** (roofing, access solutions, lending, trades) | "I help US service businesses get more qualified leads at a lower cost with Meta Ads." | Roofing (anonymous), Nevada Access Solutions, US lending (anonymous) |

Optional later lanes, only once there are 2+ cases each: e-commerce brands (Wardrobe By Syra, Pretty Party Platters, Tombizmerch) and Shariah-compliant/halal businesses (GetTakaful, Hills Harvest).

### 2.9 What one new customer is worth (value framing)

Clinic and home-service owners judge a fee against what one customer is worth to them. A $1,000/month fee feels expensive in isolation and cheap next to one roof replacement or one long-term patient. The site should let visitors **work out their own customer value and break-even cost per lead** (see the calculator in 10.6) and should show that value **before** any price (anchoring). Never quote industry customer-value averages without a checked source (rule 8); the calculator uses the visitor's own numbers.

### 2.10 Signs a business is a good fit (use on lane pages and the audit page)

- Already running ads (the budget exists and can usually work harder)
- Sells a high-value service or product, so one extra customer covers the fee
- Owner-run, in business a few years, but weak online next to a competitor
- Spends roughly $1,000+/month on Meta, or has a site with real traffic for SEO

Not a fit: businesses with no budget for ad spend, anyone wanting guaranteed rankings, or anyone who needs design and video production as the main service.

---

## 3. Diagnosis of the current site (what you are fixing)

Inspect the live site yourself before you start (homepage, `/services/`, one case study, `/benchmarks/`, `/about/`, `/free-audit/`). Here is what the review found.

### 3.1 Design

- **It looks like a default AI-generated site:** warm cream background (`#F7F4EF`), Fraunces serif headlines, Inter Tight body, a terracotta accent, dashed-border service cards with pastel icon tiles, and a "LIVE CAMPAIGN DATA / REAL" device mockup in the hero. This exact combination is now everywhere. It reads as "template," not "senior specialist."
- **No human presence.** No headshot, no photos, nothing that says a real person stands behind it. For a solo consultant this is the biggest trust gap.
- The hero mock says "LIVE" and "REAL" but it's a static graphic. That small overclaim undermines a brand built on honesty.
- Very long homepage (~7,000px) with nine equal-weight service cards, so nothing stands out.
- Proof screenshots are dropped in raw at different crops and styles; no consistent "evidence" treatment.
- Section headlines all end in periods and use the same size and rhythm, so the page feels flat.

### 3.2 Structure and conversion

- Nine services on the homepage but only three have proof. The Services page itself admits the others have "no case studies yet."
- "Get a free audit" appears 3–4 times per page, but the audit page never says what you actually receive (format, length, turnaround time zone, whether a call follows).
- The audit form asks for screenshots and ad account details but has no field for either.
- No pricing signal anywhere. Two of the ten benchmark agencies publish one; it pre-qualifies leads.
- No direct email, phone or WhatsApp. The only contact path is a form.
- Testimonials use first name + initial only; no photos, no links.
- `/projects/` is set to `noindex` and is disconnected from the brand.
- Benchmarks, the most original and linkable thing on the site, is buried in the footer.

### 3.3 Copy

- Generic lines: "done properly," "Proof, not promises," "reporting you can actually read," "Marketing insights, straight from the field."
- A formulaic, AI-like rhythm: tidy contrasts and punchy closers everywhere.
- British spellings for a North American audience.
- **Contradictions:** the homepage says "five countries," the About stats say "4 countries worked in," the About page also says "twelve case studies" (there are 11), and the SEO page says results come from "two different countries" (they come from four).
- Undefined jargon: "Meta Opportunity Score," "Meta's benchmark."
- Case studies lack dates, total spend and lead counts per phase, so the results are hard to believe and impossible to compare.

### 3.4 What is genuinely good (keep and amplify)

- Real, specific, documented numbers with screenshots.
- The "What I'd flag" caveats section on case studies. Almost nobody does this; it builds trust.
- Original benchmark data with a methodology and an open license.
- Honest positioning: no guarantees, no percentage of spend, says when he can't help.
- Clean static build, fast, with schema already in place.

---

## 4. Competitive research: ten top agency websites (US + Europe)

These were reviewed in November 2026 for structure, proof, conversion and design. Use them for patterns, not for copying. Do not reuse their copy, layouts pixel-for-pixel, trademarks or imagery.

| # | Agency | Region | What their site does best | Steal this for Arshad |
|---|---|---|---|---|
| 1 | **NoGood** (nogood.io) | New York, US | Dark UI, very heavy display type, client logo wall directly under the hero, a long FAQ that handles objections (cost, timelines, AI use, replacing an in-house team) and discloses a retainer floor. Irreverent voice. | A blunt FAQ that answers price, timelines and "why not an agency" directly. Confident voice with personality. |
| 2 | **Power Digital** (powerdigitalmarketing.com) | US | Giant wordmark hero, a named proprietary AI system (Omega), testimonials from named executives with titles, free marketing audit as the main offer, one repeated brand word ("undeniable"). | Free audit as the core offer, framed with a clear deliverable. One brand word repeated everywhere (for Arshad: **receipts**). |
| 3 | **Tinuiti** (tinuiti.com) | US | One opinionated tagline, "Love Growth. Hate Waste.", carried through hero, form and service copy. Case cards lead with the metric. Lead form qualifies on ad spend bands and start date. | Name one enemy and repeat it (for Arshad: **numbers you can't trace**). Metric-first case cards. Budget and timing fields on the form. |
| 4 | **Directive** (directiveconsulting.com) | US (B2B) | Stat bar right under the hero (strategists / brands / revenue). A named five-stage methodology. Downloadable RFP templates for procurement-minded buyers. | Hero stat bar. A named, staged method (see 6.4). |
| 5 | **Common Thread Collective** (commonthreadco.com) | US (e-commerce, Meta) | Profit-first framing (contribution margin, not revenue). A concrete, time-boxed promise (a 12-month forecast in 30 days). Huge content engine: podcast, YouTube, membership. | A concrete promise with a timeframe (the audit). Reframe success as qualified leads and cost, not clicks and impressions. |
| 6 | **Rise at Seven** (riseatseven.com) | UK / NY | "Category leaders on every searchable platform," with ChatGPT, Gemini, TikTok and Google logos in the hero. Case cards with metrics. Builds linkable data assets (Category Leaderboard, search report). | Position SEO as **search + AI visibility**. Turn Benchmarks into a flagship, citable data asset. |
| 7 | **Hallam** (hallam.agency) | UK | Video case-study cards, a named diagnostic framework, five named testimonials, a 5-star Google rating with review count, partner badges, phone number in the header. | Third-party review rating and real platform badges (only if earned). Visible direct contact. |
| 8 | **Wolfgang Digital** (wolfgangdigital.com) | Ireland | Awards grouped by year, one human differentiator story (employee ownership) told prominently, named client testimonials, rotating service labels in the hero. | Tell one differentiator story well: **the person who audits your account is the one who changes it.** |
| 9 | **Impression** (impressiondigital.com) | UK | "Evidence into Action." A case carousel where every card leads with a quantified outcome and carries client / service / sector tags. Brief-based contact form. | Outcome-first case cards with consistent tags. Evidence as the brand. |
| 10 | **JudeLuxe** (judeluxe.com) | UK (6-person PPC agency) | **The closest model for Arshad.** Small size presented as a strength ("Six people," named founders, "no junior handoff"). A two-step qualifying form. A "from £2,000" fee shown publicly. A promise that the fee doesn't change if they recommend spending less. A downloadable anonymized client report. Candid case studies that admit when things looked worse before they got better. A section titled "Maybe you don't need a PPC agency." Won Best Small PPC Agency at the 2026 UK and European Search Awards. | Almost everything: small-is-better framing, two-step form, a public starting price, a sample report, candid storytelling, pre-emptive honesty. |

### 4.1 Patterns every top site shares (apply all of them)

1. **The first screen answers three questions:** what you get, who it's for, why believe it. Proof (logos, a stat bar or awards) appears within the first viewport or immediately below.
2. **Proof is metric-first and tagged.** Every case card leads with a number, then client, service, sector, market.
3. **A named method.** Buyers trust a process they can see.
4. **One idea, repeated.** Waste, gut feelings, vanity metrics, evidence. Each site picks one enemy and never lets go.
5. **Real people.** Founders, team photos, named testimonial authors with titles.
6. **Third-party trust:** review ratings, awards, partner badges. (Arshad has few today; build the slots, show only what is real.)
7. **Qualifying forms** with budget bands, plus some price signal.
8. **Objection-handling FAQ** on the homepage and every service page.
9. **Linkable research assets** that earn citations and backlinks.
10. **Strong visual rhythm:** alternating dark and light sections, very large confident type, generous white space, motion used sparingly with a clear purpose.

### 4.2 Where Arshad can beat them

Big agencies show logos and round numbers. Arshad can show **the actual report behind every number**, with dates, spend and sample size. No agency in the research does this site-wide. Build the whole design around that.

---

## 5. Brand concept: "Receipts"

**Core idea:** every claim on this site comes with its receipt.

**Enemy:** numbers you can't trace (inflated dashboards, broken tracking, reports that don't match revenue).

**Positioning statement (internal, not for the page):**
For owner-led service businesses and e-commerce brands in the US, Canada and Singapore that are tired of agency reports they can't verify, Arshad Hossain is an independent Meta Ads and SEO specialist who fixes measurement first, lowers cost per lead, and shows the report behind every result. Unlike agencies, the person who audits your account is the one who runs it.

**The signature component** that makes the concept real is the **Receipt** (spec in 7.6): every metric on the site can be clicked to open the original screenshot, date range, spend, sample size and data source.

---

## 6. Messaging and copy

### 6.1 Homepage hero (pick the strongest; default is A)

- **A (default):** H1 "Meta Ads and SEO, with receipts." Sub: "I'm Arshad Hossain, an independent specialist. I've managed $250K+ in ad spend across 40+ accounts since 2020, and every result on this site links to the report it came from."
- **B:** H1 "Lower cost per lead. More organic traffic. A receipt for every number."
- **C:** keep the current H1, "Your ads should make money. Your SEO should keep it coming." It's the best line on the current site; pair it with the new subhead.
- **D (one-line position, the "I help [who] get [result] with [service]" formula):** H1 "I help service businesses get more leads for less with Meta Ads and SEO." Sub: the same proof sentence as A. This is the clearest option for a cold visitor and should match the LinkedIn headline word for word.

Whichever is chosen, the **one-line position** (formula D) must also appear: in the hero eyebrow or subhead, the meta description, the footer, the About page, the `Person` schema `description`, and `llms.txt`. Same sentence everywhere, copied, never reworded (see 14.1, identity consistency).

Primary CTA: **Get a free audit**. Secondary CTA: **See the receipts** (scrolls to proof). If Arshad provides a booking link (§17), add a tertiary text link under the buttons: "Prefer to talk? Book a 20-minute call."

### 6.2 Proof bar (directly under the hero, data from `facts.ts`)

$250K+ ad spend managed · 40+ accounts · 11 documented case studies · 5 countries · Since 2020

Under the bar, in small mono type: "Figures as of [facts.updatedAt]." Every stat tile on the site follows the same pattern: big number, one-line explanation, source or date line underneath.

### 6.3 Key messages (repeat across pages in different words)

1. **Measurement first.** "If the tracking is wrong, every decision after it is wrong. I fix that before I touch your budget."
2. **One person, start to finish.** "No account manager. No junior. The person who audits your account is the one who changes it."
3. **Receipts.** "Every number links to the screenshot it came from, including the campaigns that didn't work."
4. **No percentage of spend.** "Your ad money goes straight to Meta. My fee doesn't grow when your budget does."
5. **Honest exits.** "If I can't beat your current setup, the audit will say so."

### 6.4 The named method: "Measure, Find, Fix, Scale" (built from his own principles)

1. **Measure:** verify Pixel, Conversions API, GA4 and Search Console before any change. Most accounts are optimizing against bad data.
2. **Find:** audit where budget or rankings are leaking. A short, plain-language action list, not a 50-page report.
3. **Fix:** rebuild targeting, creative tests, structure, technical SEO and pages. Test in stages; keep what works.
4. **Scale:** move budget to winners, expand what ranks, report monthly, including the weak months.

Show this as a four-step horizontal track on the homepage and services hub, each step with one real example from a case study (e.g. Measure → "The Scalp Shop's first drop came from fixing Pixel + CAPI attribution").

### 6.5 Voice rules

- Write like a senior operator talking to a business owner across a table. First person singular ("I"), never "we." But say **"you" more than "I"**: every section is about the reader's business, not about Arshad.
- Talk in the client's words, not marketer words. A clinic owner cares about "more people booking," not "CTR." Use "cost per lead," "booked patients," "calls," "messages," "sales"; explain any metric they wouldn't use themselves.
- Sell the result, not a task list. Lead with the outcome sentence ("more of the people searching for you end up calling you"); deliverables come second.
- Short sentences. Concrete nouns. Numbers instead of adjectives.
- Every claim either has a number or is cut.
- Admit limits plainly.
- No headline ends with a period unless it's a full sentence that needs one. Vary headline length and form.
- **Banned words and patterns:** "done properly," "proof, not promises," "unlock," "supercharge," "game-changer," "seamless," "leverage," "elevate," "empower," "robust," "cutting-edge," "in today's fast-paced world," "straight from the field," "results-driven," "data-driven" (show data instead), "quietly," "actually" used for emphasis, "not X, it's Y" more than once per page, groups of three adjectives, rhetorical one-line closers, em dashes used as decoration, exclamation marks.
- Explain jargon on first use. **Meta Opportunity Score** gets a tooltip: "A 0–100 score in Meta Ads Manager that rates how closely an account follows Meta's recommended setup. Useful, but not a result in itself."

### 6.6 Copy migration

Pull all existing copy from the live site into the content files, then rewrite it to these rules **while keeping every fact, number, date and quote identical.** Where a fact is missing from a case study (dates, total spend, leads per phase), add a `[TODO: …]` placeholder rather than writing around the gap.

### 6.7 Turn each service into an offer

A service is what Arshad does; an offer is why someone says yes today. Every core service page (and each lane page) is written as an offer using four levers:

| Lever | Push it this way | Example for Meta Ads |
|---|---|---|
| Dream outcome ↑ | Name the result in the client's words, with a number where proof exists | "More booked patients at a lower cost per lead" + Scalp Shop receipt |
| Likelihood it works ↑ | Same-industry case, receipts, a named method, honest caveats | Lane case studies, Receipt drawer, "Measure, Find, Fix, Scale" |
| Time to result ↓ | Concrete early milestones, never vague "results take time" | "Tracking checked in week one. First signals within days. Meaningful optimization in 4–6 weeks." |
| Effort for them ↓ | Done for you; one access request; one short monthly call | "You approve; I do the rest. One access request, then I stop chasing you." |

**"Your worry → What I do" table.** Each service page includes a table that turns objections, written in the client's voice, into the part of the offer that removes them. Draft for Meta Ads (Arshad confirms each row is true):

| Your worry | What I do |
|---|---|
| "We've been burned by an agency before." | Month-to-month, no contract. A monthly report showing what I changed and what it did, including weak months. |
| "I don't know if the numbers are real." | Tracking (Pixel + Conversions API) verified before I touch budget. Every result links to its screenshot. |
| "I don't have time for marketing." | Done for you. One access request at the start, one short check-in a month. |
| "Our cost per lead is too high to keep going." | Staged testing on audiences, creative and placements, then budget moved to what works (how The Scalp Shop went from $86 to $3.91). |
| "I'll be handed to a junior." | No juniors. The person who audits the account is the one who runs it. |

**Offer names.** Name the productized offers so they're easy to remember and repeat: who + result + timeframe + container. Defaults (Arshad can change them in §17):
- Free audit → **"The Lead Leak Audit"**: where your budget or rankings are leaking, and what to fix first, within one business day.
- Tracking rebuild → **"The 7-Day Tracking Fix"** (only if Arshad confirms 7 days is realistic).
- AI visibility one-off → **"AI Visibility Report"**: what ChatGPT, Gemini and Perplexity say about your business versus your top competitors.

**Simple terms block.** Three tiles, used on the homepage, services hub, every service page and the audit page:
`Month-to-month · No contract` · `No % of ad spend · Your budget goes straight to Meta` · `One person · The one who audits is the one who runs it`

**First 30 days.** Buyers fear the unknown. Each service page shows week by week what happens. Default draft built from Arshad's stated process (he confirms at Checkpoint 2):
- Week 1: access request; tracking and account audit (Measure); the 3 fixes that matter most named in writing.
- Week 2: fixes shipped; campaign structure and tests set up (Find → Fix).
- Weeks 3–4: first test readouts; budget starts moving to winners; first monthly report.
SEO version: month 1 foundations (technical, schema, speed, Business Profile, measurement), month 2 pages, month 3 iteration (from the current SEO page).

**How the work runs each week and month** (show on the Meta Ads page as a simple "Weekly / Monthly" table; Arshad confirms): weekly read of spend, CPM, CTR and cost per lead by ad set; creative fatigue check (rising frequency, falling CTR) and fresh creative requested; ads ranked, with pause/scale recommendations; monthly full account audit ranked by severity; monthly plain-language report.

**AI, honestly.** Add an FAQ "Do you use AI?" Default answer: "Yes, for pulling data, first drafts of ad copy and spotting patterns faster. I check every number against the ad platform before it goes in a report, I read every word before it goes to you, and nothing that spends your money changes without my approval."

**Pricing display rules** (apply only if Arshad chooses to show prices in §17):
- Show value first, then price: the break-even calculator or one sentence ("one extra customer a month usually covers the fee") sits above the price.
- Round numbers for retainers ($750, $1,500), never $497-style retail pricing.
- If tiers are used: three tiers, the middle one labeled "Most clients start here," each tier a clear step up. Lower price always means less work, never the same work for less.
- Say what's not included and that ad spend is paid directly to Meta.

**Risk reversal without guarantees.** Arshad does not guarantee rankings or lead volume, and the site must not either. Use: no contract; the honest exit ("if I can't beat your current setup, the audit says so"); reporting that includes bad months; and, only if Arshad confirms in §17, a process guarantee such as "If the tracking setup doesn't pass the test plan, I fix it at no charge."

**Capacity (honest scarcity).** A solo specialist has limited capacity, and saying so answers "how many clients can one person handle?" If Arshad confirms a real number in §17, show it near the audit CTA: "I take on up to [N] new accounts a month. Next opening: [month]." Store it in `facts.ts` so it's updated in one place. If not confirmed, show nothing.

---

## 7. Design system

Use the `frontend-design` skill if it is available. The direction below is decisive; follow it unless you find a WCAG or performance problem, in which case flag it.

### 7.1 Concept

**Editorial meets analyst's report.** Think the clarity of a financial broadsheet combined with the precision of an analytics dashboard. Lots of white, dense ink-black type, sharp grid lines, monospace metadata, and one high-signal accent. Real dashboards and screenshots are the imagery, framed consistently like exhibits in a report. Absolutely no cream background, no Fraunces, no terracotta, no pastel icon tiles, no generic 3D blobs, no stock photos of people pointing at laptops.

### 7.2 Color tokens

Define as CSS custom properties and Tailwind theme tokens. Check every text/background pair for ≥ 4.5:1 contrast (≥ 3:1 for large text and UI) and adjust lightness if any pair fails.

| Token | Value | Use |
|---|---|---|
| `--ink-950` | `#0B0C0E` | Primary text; dark section background |
| `--ink-800` | `#1C1E22` | Cards on dark sections |
| `--ink-600` | `#4A4E55` | Secondary text |
| `--ink-400` | `#676C74` | Metadata, captions (5.3:1 on white, 4.8:1 on paper) |
| `--line` | `#E3E4E0` | Hairlines, grid rules |
| `--paper` | `#F4F5F2` | Alternate light section (cool neutral, not cream) |
| `--white` | `#FFFFFF` | Main background |
| `--signal-600` | `#087A55` | Primary buttons, links, positive deltas (white text on it must pass AA) |
| `--signal-400` | `#34D399` | Positive deltas and accents on dark backgrounds |
| `--highlight` | `#FFE45C` | Marker highlight behind key numbers only; never a text color |
| `--before` | `#C2410C` | "Before" values shown struck through in receipts |

Rhythm: light hero → dark proof section → light → paper → dark CTA band. Never two dark sections in a row.

### 7.3 Typography

- **Display (H1–H3):** Cabinet Grotesk (Fontshare, free for commercial use), weights 700/800, tight tracking (-0.02em to -0.035em), line-height 0.95–1.05.
- **Body and UI:** Inter (variable), 400/500/600, with `font-feature-settings: "tnum" 1, "cv11" 1` on numbers.
- **Data and metadata:** JetBrains Mono 400/500, uppercase with +0.06em tracking for labels; normal case in receipts.
- Self-host all fonts as WOFF2 subsets, preload the display font and Inter, `font-display: swap`, and set metric-matched fallbacks to prevent layout shift.
- Fluid scale with `clamp()`: H1 44→88px, H2 32→56px, H3 22→30px, body 17→19px, small 14px, mono labels 12–13px.
- Big numbers (metrics) use the display font at 56–120px with tabular figures.

### 7.4 Layout

- 12-column grid, max content width 1240px, 24px gutters (16px mobile), visible hairline rules (`--line`) between major regions, the way a report uses table rules.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Section padding: 96–160px desktop, 64–96px mobile.
- Border radius: 0–6px. Sharp, not bubbly.

### 7.5 Components (build as Astro components with typed props)

Header (sticky, condenses on scroll; logo wordmark "arshad hossain" in display font; nav; "Get a free audit" button) · Mobile nav (full-screen sheet) · Mobile sticky bottom CTA bar (appears after the hero) · Button (primary / secondary / ghost / link-arrow) · Proof bar · Receipt card (7.6) · Receipt drawer (7.6) · Before→after metric · Mini trend chart (inline SVG, no chart library) · Case card · Service card · Method track (4 steps) · Testimonial card (with optional photo, full name, LinkedIn, case link) · Logo strip (only permitted logos; grayscale, color on hover) · FAQ accordion (native `<details>`) · Timeline (background) · Data table (benchmarks, sortable, keyboard accessible) · Callout / "What I'd flag" box · Key-takeaways box (blog, for AEO) · Author box · Breadcrumbs · Two-step form · Toast · CTA band · Footer · 404.

### 7.6 Signature component: the Receipt

A **Receipt card** shows one result:

```
COST PER LEAD · META ADS · THE SCALP SHOP · EL PASO, TX        [mono label]
$86  →  $3.91                                                  [$86 struck through in --before; $3.91 with --highlight marker]
−95% on the winning campaign (not blended)                     [small, ink-600]
Source: Meta Ads Manager · [date range] · 35 campaigns tested · 27 leads   [mono, ink-400]
[ View receipt ↗ ]
```

Clicking **View receipt** opens a **Receipt drawer** (right-side sheet on desktop, bottom sheet on mobile; accessible dialog with focus trap, Esc to close, returns focus) containing: the original screenshot (zoomable), caption, data source, date range, spend, sample size, a "What this doesn't show" caveat line, and a link to the full case study.

Every headline number on the homepage, services pages and case studies uses this pattern. Receipt data lives in the case study's frontmatter, so it's written once and reused everywhere.

### 7.7 Imagery

- **Arshad's headshot:** large on the homepage "Who you'll work with" section and About; small in the author box and header of the audit page. Natural light, neutral background, not a corporate stock look. If no photo is in `/_inbox/`, render a tasteful placeholder block labeled `[TODO: headshot]`.
- **Screenshots as exhibits:** every screenshot sits in a consistent frame (1px `--line` border, white mat, mono caption underneath "Exhibit 03 · Meta Ads Manager · Apr 2026"). Blur client-identifying data where the client is anonymous.
- **No stock photos.** No AI-generated people. AI clean-up of a photo background is fine; changing how Arshad looks is not (clients will see him on a video call).
- Generate unique Open Graph images per page at build time (title + key metric + name, on brand colors).
- **Video slots.** A visitor who hears Arshad explain something before the call treats the call as a second meeting. Build a `VideoEmbed` component (lite-YouTube facade or self-hosted MP4 with poster image; nothing loads until clicked; captions required, since most social video is watched muted) and use it for: the intro video in "Who you'll work with," 30-second video testimonials, teardown videos, and blog posts. If no video exists yet, hide the slot entirely (no empty placeholder in production).

### 7.8 Motion

- Metrics count up once when they enter the viewport (≤ 800ms).
- Mini charts draw their line once.
- Receipt drawer slides in (200–250ms, ease-out).
- Hero: a stack of three Receipt cards that gently cycles every 5s (pause on hover and focus; stops entirely with `prefers-reduced-motion`). Label it "Documented results," never "Live."
- No scroll-jacking, no parallax, no cursor effects, no page-load animations that delay content.

---

## 8. Information architecture

### 8.1 Primary navigation

`Services ▾` (Meta Ads · Messenger Ads · SEO & AI Search · Tracking setup · How engagements work) · `Who I help ▾` (Clinics · Home & B2B services · Agencies) · `Results ▾` (Case studies · Teardowns · Benchmarks) · `Blog` · `About` · **[Get a free audit]**

The "Case studies" item keeps the URL `/cases/`. Menus that only have pages from a later phase show only what exists.

### 8.2 Footer

Four columns: **Services** (all service pages + lane pages) · **Proof** (Case studies, Teardowns, Benchmarks, individual benchmark pages) · **Learn** (Blog, latest 3 posts, newsletter signup if enabled) · **About** (About, Lab, Contact, Privacy). Bottom row: the one-line position, email address (on the arshadhossain.com domain, never Gmail), LinkedIn and any other active profiles, location line "Dhaka, Bangladesh · working with US, Canada & Singapore (UTC+6)," © year, and "Benchmarks published under CC BY 4.0."

---

## 9. Sitemap and URL map

### 9.1 Existing URLs (all must be preserved exactly)

```
/
/about/
/benchmarks/
/benchmarks/click-to-messenger-ads-cost/
/benchmarks/facebook-ads-cost-per-lead/
/blog/
/blog/facebook-ads-audit/
/blog/facebook-ads-vs-google-ads/
/blog/freelancer-vs-agency-vs-in-house/
/blog/local-seo-clinic-page-one/
/blog/messenger-ads-bangladesh/
/blog/meta-ads-cost-per-lead/
/blog/organic-vs-paid-social/
/blog/white-label-facebook-ads/
/cases/
/cases/aifarming/
/cases/alami-clinic/
/cases/gettakaful/
/cases/hills-harvest/
/cases/lending/
/cases/nevada/
/cases/pretty-party-platters/
/cases/roofing/
/cases/scalp-shop/
/cases/tombizmerch/
/cases/wardrobe-by-syra/
/contact/
/free-audit/
/services/
/services/messenger-ads/
/services/meta-ads-management/
/services/seo/
/projects/          (not in the sitemap today because it's noindex; keep the URL)
```

Also preserve any in-page anchors that are linked today (e.g. `/cases/wardrobe-by-syra/#eid-ul-adha`, `/services/#more`).

### 9.2 New pages

| URL | Phase | Purpose |
|---|---|---|
| `/free-audit/thanks/` | 1 | Thank-you page: what happens next, timeline, 3 case links, `generate_lead` event |
| `/privacy/` | 1 | Privacy policy (form data, analytics, Pixel). Plain English. Mark as `TODO(arshad)` for review |
| `/404` | 1 | Useful 404: search-free, links to Services, Results, Audit |
| `/services/tracking-setup/` | 2 | Productized Pixel + CAPI + GA4 rebuild |
| `/for-agencies/` | 2 (confirm in §17) | White-label Meta Ads and SEO for agencies |
| `/llms.txt` | 1 | Plain-text site summary for AI crawlers (see 12) |
| `/links/` | 1 | Link-in-bio page on his own domain (replaces any Linktree): one-line position, audit CTA, booking link, latest post, top 3 cases, profiles. `noindex` |
| `/who-i-help/clinics/` | 2 | Lane page (10.13) |
| `/who-i-help/home-services/` | 2 | Lane page (10.13) |
| `/teardowns/` + `/teardowns/[slug]/` | 2 | Public spec audits of real businesses, names blurred (10.14) |
| `/services/ai-visibility-report/` | 2 (confirm in §17) | One-off AI Visibility Report offer (10.12) |
| `/audit/[private-slug]/` | 4 | Private, personalized audit reports for prospects. `noindex`, `nofollow`, excluded from sitemap, disallowed in robots.txt (10.15) |
| `/lp/[slug]/` | 4 | Distraction-free landing pages for Arshad's own paid ads (10.16). `noindex` |
| `/testimonial/` | 3 | Client testimonial submission form (10.17). `noindex` |
| `/refer/` | 3 | Ready-to-forward intro message for referrals (10.17). `noindex` |

`/projects/` is renamed "Lab" in the UI and linked from the footer and About page. Make it indexable unless Arshad says otherwise in §17.

---

## 10. Page-by-page specifications

For every page: unique `<title>` (≤ 60 chars) and meta description (≤ 155 chars), one H1, breadcrumbs (except home), JSON-LD (Section 12), OG image, and a closing CTA band.

### 10.1 Homepage `/`

Order:

1. **Header.**
2. **Hero** (light). Left 7 columns: small mono eyebrow "INDEPENDENT META ADS & SEO SPECIALIST · US · CANADA · SINGAPORE," H1 (6.1), subhead, two CTAs, and a one-line reassurance under the buttons: "Free. No account access needed for the first pass. Reply within one business day." Right 5 columns: cycling stack of three Receipt cards (The Scalp Shop CPL, Wardrobe By Syra conversations, Pretty Party Platters organic traffic).
3. **Proof bar** (6.2), full width with hairline rules above and below.
4. **Logo strip** "Clients I've worked with," permitted logos only. If none are permitted yet, render client names set in the display font as a text strip instead, never fake logos.
4b. **Sound familiar?** (light). Three problems in the client's own words, as three short cards, each answered by one line and a link. Defaults: "We're paying too much per lead and can't tell what's working." → Meta Ads. "Our reports say one thing and our bank account says another." → tracking. "Competitors show up on Google and ChatGPT. We don't." → SEO & AI search.
5. **Selected results** (dark section). H2 e.g. "Results, with the receipts." Three large Receipt cards (Scalp Shop, Wardrobe By Syra, Alami Clinic or Pretty Party Platters), each opening the drawer, plus a "See all 11 case studies" link.
6. **Services** (light). Three cards only: Meta Ads, Messenger Ads, SEO & AI Search. Each card: one-line outcome, three bullets of what's included, its best Receipt in compact form, link to the service page. Below: one line, "Also: tracking rebuilds, audits and one-off launches →".
7. **Method track** (paper). "Measure, Find, Fix, Scale," four steps, each with a real example (6.4). Directly under it, the **Simple terms** tiles (6.7).
8. **Who you'll work with** (light). Large headshot left (or the intro video, if provided, with the headshot as its poster), right side: short first-person bio (3–4 sentences), where he works from and the time zones he covers, the 7 principles as a compact numbered list, the timeline condensed to 4 rows, LinkedIn link. This replaces the current "Let's talk about my experience" section.
9. **Testimonials** (light). Three cards, each linked to its case study. No carousel on desktop (show all three); horizontal scroll-snap on mobile.
10. **Benchmarks teaser** (dark). "Open benchmarks: what leads and conversations actually cost." Two cards (Facebook CPL US & Canada, Messenger cost Bangladesh) with the range shown big, "Last reviewed 7 Aug 2026," and a CTA "Compare your cost per lead" that links to the interactive checker (10.6).
11. **FAQ** (light). 8–10 questions covering price, contracts, time to results, communication, time zones and working with someone abroad, plus the objections buyers raise most:
    - What do you charge? (§17; give a range or "from" price if allowed, and say the audit tells you which option fits)
    - Is there a contract or minimum term? ("No. Month-to-month. I'd still suggest 3–6 months for SEO, because search takes a while to compound.")
    - How fast will I see results? (2.4 timelines)
    - We tried an agency before and it didn't work. Why would this be different? (no contract, one person, monthly report showing what changed, receipts)
    - How do we communicate, and you're in Bangladesh? (time zones: async overnight work for US clients, overlap with Singapore; email, scheduled calls, WhatsApp if enabled; reply within one business day)
    - Why a freelancer and not an agency? (link to `/blog/freelancer-vs-agency-vs-in-house/`)
    - Is there a minimum ad spend?
    - Do you use AI? (6.7)
    - What if you can't help? / Do you guarantee results?
    Answers come from Section 2.4 and 6.7.
12. **Latest from the blog.** Three most recent posts as text-forward cards (category, title, date, read time).
13. **Final CTA band** (dark, full width). H2 "Send me your account. I'll show you where the money's going." Short line about what they'll receive and the time zone. Button: Get a free audit. Beside it, every other way to reach him: email (mailto), WhatsApp (if enabled), and the booking calendar (if a link is provided; load the embed only when clicked, to protect performance).
14. **Footer.**

Remove from the homepage: the nine-service grid, the "Follow on LinkedIn" mid-page block, and the inline contact form (the audit page is the single conversion path; keep a small email link).

### 10.2 Services hub `/services/`

Hero (H1 e.g. "Three services. One person doing the work.") → three detailed service blocks with Receipt cards → Method track → "How engagements work" (retainer vs one-off as two side-by-side cards, with the starting price per §17) → "What's included / What's not included" as two clean columns → "Also available" one-liner list → FAQ → CTA band.

### 10.3 Service page template (`/services/meta-ads-management/`, `/services/messenger-ads/`, `/services/seo/`)

Each service page reads like an **offer one-pager**: the result, for whom, by when → the problem → what's included → the first 30 days → proof → price → risk reversal → one next step.

1. Hero: H1 = the outcome + service name, subhead naming who it's for and the time to first result, primary CTA, one Receipt card.
2. "Who this is for / Who it isn't for" two-column block (honest; e.g. Meta Ads: "Not for budgets under ~$1,000/month; start with an audit"). Use the fit signals in 2.10.
3. The problem, in the client's words (3 short bullets of symptoms).
4. **Your worry → What I do** table (6.7).
5. What I do, broken into the Method steps specific to this service (Meta: tracking → audience → creative testing → placements → budget concentration; SEO: foundations month 1 → pages month 2 → iteration month 3, from the current SEO page). Lead with the outcome sentence, then the tasks.
6. **Your first 30 days**, week by week (6.7).
7. Results: every relevant case as a compact Receipt row (SEO page: all five SEO cases in a table with market, baseline, result, timeframe).
8. Deliverables and reporting: what arrives, how often, in what format, including the weekly/monthly table (6.7) and a link to a sample report if Arshad provides one.
9. Timelines (realistic, from 2.4).
10. Value, then price: break-even line or calculator link first, then the pricing signal (§17, display rules in 6.7).
11. Simple terms tiles + risk reversal (6.7).
12. Service-specific FAQ (6–10 questions; reuse and improve current ones; include the objections from 10.1).
13. Related blog posts, teardown and benchmark.
14. CTA band.

SEO page: rename the H1 and title to include **AI search visibility** and add a section explaining how pages get cited by ChatGPT, Gemini, Perplexity and Google AI Overviews, using Pretty Party Platters (262 pages cited) as the proof. Keep the URL `/services/seo/`. If you add an industry statistic about how many consumers now use AI tools to find local businesses, take it from the original survey (e.g. BrightLocal's 2026 Local Consumer Review Survey), confirm the figure and link it (rule 8).

### 10.4 Results index `/cases/`

H1 e.g. "11 case studies. Every number has a receipt." Filter chips (All · Meta Ads · Messenger · SEO · by market: US · Canada · Singapore · Australia · Bangladesh), client-side, no reload, URL-synced (`?service=seo`). Grid of case cards: metric first (big), then client, market, service, period, and a "Read the case" link that names the client (no generic "Read case study"). Anonymous cases are labeled "Client anonymous at their request."

### 10.5 Case study template `/cases/[slug]/`

Inspired by JudeLuxe's "show the decision" format. Required frontmatter fields (validated by the content schema; missing values render as `[TODO]` in dev and fail the production build only if `strict: true` is set, so the site can ship with placeholders):

`client, anonymous, industry, lane, market, services[], period {start, end, status: "completed"|"running"}, budget/spend, headlineMetric, oneLiner, freeWork (boolean), receipts[] (label, before, after, unit, source, dateRange, sampleSize, screenshot, beforeScreenshot, afterScreenshot, caveat), testimonialRef, relatedBenchmark, relatedPosts[]`

- `oneLiner`: one exact sentence Arshad can paste into emails and proposals ("Cut a US hair clinic's cost per lead from $86 to $3.91 across 35 campaigns."). Shown in a copyable box at the bottom of the page in dev mode, and used in `llms.txt`.
- `freeWork: true` displays "Project done free of charge" under the fact sheet and next to any testimonial from that client (required disclosure in the US).
- Be exact: include the time period for every result, never round up.

Page layout:

1. Breadcrumbs → H1 (outcome-led, with the number and the time period where known, e.g. "Cutting cost per lead from $86 to $3.91 for a US hair clinic") → fact sheet strip (client · industry · market · service · period · spend) in mono.
2. Receipt row (3–4 Receipt cards).
3. **The situation:** where they started, budget, what had been tried. Include the "before" screenshot.
3b. **What it was costing them:** wasted spend, missed leads, invisibility on Google, in plain words and numbers they had (no invented loss figures).
4. **What I found:** the audit findings.
5. **What I changed and why:** decisions in order, each with the reasoning. Phases shown on a simple horizontal timeline (e.g. $86 → $14 → $3.91).
6. **What happened:** chart (inline SVG) + exhibits (framed screenshots, zoomable) + a before/after comparison slider when both screenshots exist.
7. **What I'd flag:** keep this section on every case. It's a trust asset. (e.g. "$3.91 is the best campaign, not the blended average. The headline rests on 27 leads.")
8. Client quote if available (name, business, photo; video if provided).
9. Related benchmark + related service + next case from the same lane.
10. CTA band: "Want a read on your account like this one?"

**One case, five formats.** Generate from the same frontmatter at build time (Phase 4):
- the web page (above);
- a one-page **case study PDF** (`/cases/[slug]/one-pager.pdf`) for LinkedIn Featured, proposals and emails;
- a **6–8 slide LinkedIn carousel** (PDF, 1080×1350) built from the headline, situation, 3 steps, result and quote;
- the `oneLiner` sentence for emails;
- a single **sales-call slide** (PNG, 1920×1080) with the before/after receipt.
Use Playwright to render HTML templates to PDF/PNG so the formats always match the site's design.

### 10.6 Benchmarks hub `/benchmarks/` and data pages

Make this a flagship, citable research asset.

- Hub: H1 e.g. "Open benchmarks from accounts I managed myself." Explainer of why these exist, the two datasets as large cards, the "Other documented results" table, methodology, license (CC BY 4.0), last-reviewed date, and an invitation to report any figure that can't be traced to a screenshot.
- Each data page: summary range up top, sortable accessible data table (vertical, country, period, spend, leads/conversations, cost, link to case), a simple dot/range chart, methodology, **"Cite this"** box (pre-formatted citation + copy button), **Download CSV** (generate the CSV from the same data file at build time), Dataset JSON-LD, and FAQ (e.g. "What's a good cost per lead on Facebook Ads in the US?" answered with these numbers and caveats).
- **Interactive CPL checker and break-even calculator** (Phase 2, one island component on `/benchmarks/facebook-ads-cost-per-lead/`, also embedded on lane pages and the Meta Ads page). Two tabs:
  1. *Where do I stand?* User enters monthly spend and leads (or CPL) and picks a vertical; the tool shows where they sit against Arshad's documented range.
  2. *What can I afford to pay per lead?* User enters what one new customer is worth to them and roughly what share of leads become customers; the tool shows their break-even cost per lead and how many extra customers a month would cover a given monthly fee (if a price is published in §17; otherwise the fee field is blank for them to fill).
  Plain-language result, then "Get a free audit." All calculation client-side; no data sent anywhere unless they submit the audit form. Fires `cpl_checker_used` with the tab name only, never the values.

### 10.7 Blog index `/blog/` and post template

- Index: featured latest post + list with category, title, date, read time, excerpt. Category filters (Meta Ads, Messenger, SEO, Strategy).
- Post template: breadcrumbs, H1, author box (headshot, name, one-line credential, LinkedIn), published and updated dates, read time, **Key takeaways** box at the top (3–5 bullets, for skimmers and AI answers), table of contents for posts over 1,200 words, body with good typographic defaults (68–75ch measure), framed exhibits, inline Receipt cards where the post cites his results, FAQ section where useful, related case + related service, inline CTA after ~60% of the post and a CTA band at the end.
- Migrate all 8 posts with identical slugs. Rewrite only for US spelling and banned phrases; keep arguments and data. Add `updatedDate` when changed.

### 10.8 About `/about/`

Hero with large headshot + H1 (e.g. "I'm Arshad. I run your account myself.") → short story (why he works solo, Dhaka/time zone as an advantage: async overnight work for US clients, near real-time for Singapore) → the 7 principles → timeline (2.5) → industries worked in → tools and platforms (Meta Ads Manager, Events Manager, Pixel, Conversions API, GA4, Search Console, Google Business Profile, plus SEO tools Arshad confirms in §17) → "Things I build" (Lab teaser, 4 projects) → FAQ → CTA. Fix the country count using `facts.ts`.

### 10.9 Free audit `/free-audit/` (the money page)

1. Hero: H1 e.g. "Get a free audit of your ads or SEO." Subhead stating the deliverable precisely (from §17; default: "A short written action list: what's costing you money and what I'd change first. Within one business day."). Small headshot + "Reviewed by me, not a template." Under it, a short promise in quote style with his name: "If I can't beat your current setup, I'll tell you. — Arshad Hossain."
2. **What you'll get** (3 items with icons drawn as simple line glyphs): personal review; findings specific to your campaigns, keywords and tracking; a plain-language list of what to change first. Name the structure so it feels concrete: **three problems, not thirty**: one problem with a number, one thing a competitor is doing better, and one quick win you could fix this week. Plus "If I can't improve on your current setup, I'll tell you why."
3. **What I check** (compact checklist): tracking setup (Pixel, Conversions API, GA4), account structure and audiences, creative fatigue, cost per lead against benchmarks, site speed on mobile, Google Business Profile and reviews against your top competitors, what you rank for, whether competitors are running ads (Meta Ad Library, Google Ads Transparency Center), and whether ChatGPT recommends you. Only list checks Arshad confirms he does.
4. **Sample**: an excerpt of an anonymized past audit (image or PDF), if Arshad provides one in `/_inbox/`, plus a link to the public teardowns (10.14). Otherwise `[TODO: sample audit]`.
5. **The form** (two steps, see 11.2).
6. **What happens next** as a 3-step timeline: you submit → I review (time zone note) → you get the action list; a call only if you want one. Then the call, described as an upfront agreement: "If we talk, I'll ask a few questions about where the business is now, show you what I found, and if I can help, tell you exactly what I'd do and what it costs. If I can't, I'll say so." Booking link here if provided.
7. Two Receipt cards and one testimonial, picked from the same lane as the visitor's chosen service where possible.
8. Mini FAQ: Do you need access to my account? (No for the first pass; screenshots and a URL are enough. If we work together, one access request for partner access through Meta Business Manager, then no more requests.) Is it really free? What if I'm not running ads yet? What do you do with my data? I already have an agency. (Then treat it as a free second opinion.)

### 10.10 Contact `/contact/`

Simple: email (mailto), LinkedIn, optional WhatsApp (§17), a short general form (name, email, message) posting to the same Formspree endpoint with a `form_type=contact` field, response time with time zone, and a nudge to the audit for anything performance-related.

### 10.11 Lab `/projects/`

H1 "Things I built because they didn't exist." Four project cards with screenshot, one-paragraph story, what it does, built with (stack/AI), and live link. A short intro tying it back: "Building software is how I learned to wire up tracking, forms and CRMs properly for clients."

### 10.12 Phase 2: `/services/tracking-setup/` and `/for-agencies/`

- Tracking setup: who needs it (reports don't match sales, iOS signal loss, duplicate events), what's included (Pixel, CAPI with deduplication, GA4, form/CRM event passing, test plan, handover doc), timeline, price signal, FAQ, CTA.
- For agencies: white-label Meta Ads and SEO, how communication works, NDA and white-label reporting, time-zone coverage, relevant results, and a link to the existing post `/blog/white-label-facebook-ads/`.
- AI Visibility Report (`/services/ai-visibility-report/`, confirm in §17): a one-off report on what ChatGPT, Gemini, Perplexity and Google AI Overviews say about the business versus its top 2–3 competitors, with the fixes. A low-commitment first purchase that leads into SEO & AI search work. Proof: Pretty Party Platters. Also offered as a checkbox option in the audit form.

### 10.13 Lane pages `/who-i-help/[lane]/` (Phase 2)

One page per lane in 2.8, built from one template:
1. Hero: the lane's one-line position as H1, subhead with the lane's best Receipt, audit CTA.
2. "Signs you need this" in that industry's words (e.g. clinics: "Leads come in but don't book," "The clinic down the road has 5x your reviews," "Ads stopped working after iOS changes").
3. Only that lane's case studies and testimonials.
4. The break-even calculator (10.6) pre-set for the lane.
5. The lane-specific offer (6.7 levers applied), first 30 days, simple terms.
6. Lane FAQ (6–8 questions in the owner's language).
7. CTA band.
These pages are also where Arshad sends cold-email prospects and paid traffic from that industry, so the message matches what they were told.

### 10.14 Teardowns `/teardowns/` (Phase 2)

Public spec audits: a short, factual review of a real business's ads, Google profile or site, with names and logos blurred unless the owner gave permission. They prove the audit before anyone requests one, they feed LinkedIn and Shorts content, and they're a natural sample for the audit page.

Template: the business type and market (not the name) → what was checked → three findings, each with a screenshot (one with a number, one comparison against a top competitor, one quick win) → how to fix each → "Want this for your business?" CTA. Optional embedded teardown video.

A **comparison table** component is the centerpiece:

| | This business | Top competitor |
|---|---|---|
| Google reviews | [n] | [n] |
| Running Meta or Google ads | [yes/no] | [yes/no] |
| Last social post | [date] | [date] |
| Page-one keywords | [n] | [n] |

Rules (enforce in the content schema and a review checklist): facts only, every problem has a screenshot, every problem comes with a fix, respectful tone, never mock, never invent loss figures ("you're losing $10,000 a month") unless the math is shown. Arshad writes or approves each one; ship the template with zero teardowns and a `TODO(arshad)` rather than fake examples.

### 10.15 Private audit reports `/audit/[private-slug]/` (Phase 4)

When a prospect says "yes, send it" (from the site or from Arshad's outreach), he can send a link to a page on his own domain instead of a Drive file. Same structure as a teardown, but personalized: their name, their numbers next to their top competitor's, three problems, the fixes, then one clear ask ("If you're free later this week or next, can we have a quick call?") with the booking link.

- One MDX file per prospect in `src/content/audits/`, slug = company name + random suffix (e.g. `smile-dental-k7q2`), never sequential.
- `noindex, nofollow`, excluded from the sitemap and `llms.txt`, disallowed in robots.txt, no links to it from anywhere on the site. Note in the README that "unlisted" is not "private": never put sensitive client data on these pages.
- Track `audit_report_view` (slug only) so Arshad knows when a prospect opened it.

### 10.16 Paid-traffic landing pages `/lp/[slug]/` (Phase 4)

For when Arshad runs Meta or Google Ads to his own offer. No main navigation, one offer, proof, one form or booking button, fast. Built from the lane-page components. `noindex`. Tracks form fills and calls as conversions. One default page: the free audit for clinics.

### 10.17 Testimonial and referral helpers (Phase 3)

- `/testimonial/` (noindex): a short form Arshad sends happy clients, posting to Formspree with `form_type=testimonial`. Six questions that produce believable testimonials: (1) What almost stopped you from working with me? (2) What changed as a result? (3) What part did you like most? (4) What other benefits did you notice? (5) Would you recommend me, and why? (6) Anything to add? Plus name, business, role, optional photo link, optional LinkedIn, and a required permission checkbox for publishing name and quote. The first question matters most: a testimonial that starts with a doubt answers the next client's doubt.
- `/refer/` (noindex): a one-screen page with a pre-written intro message a client can copy and forward ("I've been working with Arshad on our Meta Ads…"), a copy button, and the audit link. Arshad links it in monthly reports right after a visible win.

---

## 11. Conversion system

### 11.1 CTA hierarchy

- **Primary everywhere:** Get a free audit → `/free-audit/`.
- **Secondary:** See the receipts / Read the case / Compare your cost per lead.
- **Tertiary:** email link, LinkedIn, "Book a 20-minute call" (only if a booking link is provided in §17).
- Max one primary CTA per viewport. The header button plus one in-section CTA is fine; four identical buttons on one screen is not.

### 11.2 Audit form (two steps, progressive)

Keep the existing **Formspree** endpoint: `https://formspree.io/f/xppazedk` (POST). Submit with `fetch` and progressively enhance; the form must still work with JavaScript disabled (plain POST + redirect to `/free-audit/thanks/` via Formspree's `_next` field).

**Step 1: "What should I look at?"**
- Services to review (multi-select chips): Meta Ads · Messenger Ads · SEO & AI search · AI visibility (what ChatGPT says about you) · Tracking · Not sure, advise me
- Monthly ad budget (chips): Not running ads yet · Under $500 · $500–$1,500 · $1,500–$5,000 · $5,000–$15,000 · $15,000+
- Monthly website visitors (chips): Under 1,000 · 1,000–5,000 · 5,000–20,000 · 20,000–100,000 · 100,000+
- Website URL

**Step 2: "Where should I send it?"**
- Full name (required) · Email (required) · Company · Phone / WhatsApp (optional)
- "What are you trying to achieve?" with placeholder examples: "e.g. Lower cost per lead below $20" / "Rank for 'dentist in Toronto'"
- Optional link to screenshots or a Loom (Google Drive, Dropbox, Loom); Formspree free plans don't accept file uploads, so use a URL field
- Optional Meta ad account ID
- Hidden: honeypot (`_gotcha`), `form_type=audit`, UTM params and referrer captured from the URL/sessionStorage, page path

Behavior: inline validation on blur, clear error messages, preserves values between steps, progress indicator "Step 1 of 2," step change announced to screen readers, submit button shows a loading state, success redirects to `/free-audit/thanks/`. Show "Nothing is sent until you finish step 2" under step 1. Step 1 is the "small yes": easy taps, no personal details yet.

**Speed to reply.** Most buyers go with whoever answers first, so the experience after submitting matters as much as the form:
- The thanks page states exactly when they'll hear back, in their time zone if detectable (`Intl.DateTimeFormat().resolvedOptions().timeZone`), e.g. "You'll have it by tomorrow morning, your time."
- An instant confirmation email to the prospect (Formspree autoresponse, which needs a paid plan, or a small serverless function with a transactional email provider; flag the choice in `TODO-ARSHAD.md`): what happens next, when, the booking link if any, and two case-study links. Plain text, signed by Arshad.
- A notification to Arshad that includes the budget band and services chosen in the subject line so he can prioritize.

### 11.2b Newsletter (optional, §17)

If enabled: one compact signup ("What I'm seeing in live ad accounts: one short email a [week/month]") in the footer, at the end of blog posts and on the thanks page. Name, cadence and provider come from §17. Double opt-in. No popups.

### 11.3 Mobile sticky CTA

After the hero scrolls out of view, show a slim bottom bar: "Free audit · reply in 1 business day [Get audit]". Hide on `/free-audit/` and when the footer is visible.

### 11.4 Analytics and tracking (his own site should be a showcase of correct tracking)

- Keep GA4 property **G-9K49EJGCFB**. Load with Partytown or `requestIdleCallback`, never render-blocking.
- **Meta Pixel** `[TODO: pixel ID]` loaded after consent, with events: `PageView`, `ViewContent` (case and service pages), `Lead` (thank-you page). Note in `TODO-ARSHAD.md` that a server-side CAPI via a serverless function is a Phase 3 option.
- GA4 events: `cta_click` (with `cta_location`), `audit_step_1_complete`, `generate_lead`, `book_call_click`, `receipt_open` (with case slug), `video_play`, `benchmark_csv_download`, `cpl_checker_used`, `audit_report_view`, `newsletter_signup`, `outbound_click`.
- Connect Google Search Console (verify via DNS or an HTML tag placeholder) and Bing Webmaster Tools.
- Lightweight consent banner (Consent Mode v2 defaults: analytics and ads denied until accepted for EU/UK visitors; granted by default elsewhere if Arshad confirms in §17). The banner must not cover the CTA on mobile and must have equal-weight Accept / Reject buttons.

---

## 12. SEO, AEO and GEO requirements

- **Titles and meta:** rewrite per page; keep primary keywords already ranking (pull current titles from the live site first and keep the core terms).
- **Canonical** on every page, trailing slash, `https://www.arshadhossain.com` as the canonical host (redirect apex → www if hosting allows).
- **JSON-LD** (single `@graph` per page):
  - Site-wide: `WebSite`, `Person` (Arshad: name, jobTitle, image, alumniOf BRAC University, address locality Dhaka, `sameAs` LinkedIn, `knowsAbout` Meta Ads, SEO, Conversions API…), `ProfessionalService` (name, areaServed US/CA/SG, founder → Person, url, priceRange if §17 provides one).
  - Service pages: `Service` with provider → Person.
  - Case studies: `Article` (author Person, datePublished/dateModified) + `BreadcrumbList`.
  - Blog posts: `BlogPosting` + `BreadcrumbList`.
  - Benchmarks data pages: `Dataset` (name, description, creator, license CC BY 4.0, temporalCoverage, distribution → CSV).
  - FAQ sections: `FAQPage` markup is fine to include but don't depend on it for rich results.
  - Do **not** add `Review`/`AggregateRating` markup for self-hosted testimonials.
- **Sitemap** (`@astrojs/sitemap`) with lastmod, **robots.txt** allowing all major search and AI crawlers (Googlebot, Bingbot, GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended) unless Arshad opts out.
- **`/llms.txt`:** a plain-text summary: who Arshad is, services, key facts from `facts.ts`, links to every case study, benchmark and service page. Generate it from the content collections at build time so it never goes stale.
- **AEO patterns:** question-style H2s where natural, a direct 40–60 word answer immediately under each, key takeaways boxes, dated and sourced statistics, consistent entity naming ("Arshad Hossain, independent Meta Ads and SEO specialist").
- **Internal linking:** every case links to its service and benchmark; every service links to its cases and 2+ posts; every post links to one case and one service. Build a small "related content" helper from frontmatter instead of hand-linking.
- **Images:** descriptive alt text, explicit width/height, AVIF/WebP via `astro:assets`, lazy loading below the fold, hero image `fetchpriority="high"`.
- **Redirects:** `_redirects` (Netlify/Cloudflare) or `vercel.json` for anything that changes, plus apex/www and http→https if the host doesn't do it.

---

## 13. Technical stack and architecture

### 13.1 Stack

- **Astro 5** (static output), TypeScript strict, **Tailwind CSS v4** with the tokens in Section 7 defined in CSS (`@theme`), **MDX** for case studies, posts and benchmark narratives, Astro **content collections** with Zod schemas.
- Interactive islands (form, receipt drawer, filters, CPL checker) as small vanilla TS or Preact components with `client:visible`/`client:idle`. No React runtime on content pages.
- No CSS framework beyond Tailwind, no UI kit, no jQuery, no animation library (CSS + a few lines of IntersectionObserver).
- `astro.config`: `trailingSlash: "always"`, `build.format: "directory"`, `site: "https://www.arshadhossain.com"`.
- Hosting: ask at 🛑 Checkpoint 0 where the site is hosted today; default to Cloudflare Pages or Netlify (both support `_redirects` and headers files). Add security headers (CSP allowing GA4, Pixel and Formspree; HSTS; Referrer-Policy; Permissions-Policy).

### 13.2 Suggested structure

```
src/
  assets/            images (incl. /legacy downloaded from the live site), fonts
  components/        ui/ (Button, Receipt, Drawer…), sections/ (Hero, ProofBar…)
  content/
    cases/           11 .mdx files
    posts/           8 .mdx files
    benchmarks/      2 .mdx + data/*.json
    services/        .mdx
    lanes/           .mdx (clinics, home-services)
    teardowns/       .mdx (empty at launch)
    audits/          .mdx (private, unlisted)
    testimonials/    .json
  data/facts.ts      single source of truth for headline numbers
  layouts/           Base, Page, Case, Post, Benchmark
  lib/               seo.ts (JSON-LD builders), related.ts, analytics.ts, format.ts
  pages/             routes mirroring Section 9
public/              robots.txt, _redirects, _headers, favicons
TODO-ARSHAD.md
README.md            how to run, add a case study, add a post, update facts, deploy
```

### 13.3 Content migration

1. Crawl every URL in 9.1 on the live site. Save raw HTML to `/_migration/raw/` for reference (git-ignored).
2. Extract text, numbers, quotes, tables and images into the content collections. Download every image into `src/assets/legacy/`; never hotlink.
3. Diff: produce `/_migration/facts-check.md` listing every number on the old site and where it appears on the new site, so nothing gets lost or altered.

### 13.4 Performance budgets (hard)

- Lighthouse (mobile, simulated throttling) ≥ 95 for Performance, Accessibility, Best Practices and SEO on Home, a service page, a case study, a blog post and the audit page.
- LCP ≤ 1.8s, CLS ≤ 0.05, INP ≤ 200ms (lab, mobile).
- JavaScript shipped on content pages ≤ 40 KB gzipped (excluding GA4/Pixel); audit page ≤ 60 KB.
- Homepage total transfer ≤ 900 KB on first load.
- Fonts: ≤ 3 families, ≤ 5 files, all subset WOFF2.

### 13.5 Accessibility

WCAG 2.2 AA: semantic landmarks, skip link, visible focus styles (2px `--signal-600` outline with offset), full keyboard support for drawer/filters/form/accordion, `aria-live` for form errors and step changes, labels on every input, minimum 24×24px targets (44px on mobile), `prefers-reduced-motion` honored, color never the only signal (before/after also uses strike-through and an arrow), alt text for every exhibit describing the data shown, not just "screenshot."

---

## 14. Quality bar: what "world-class" means here

The finished site should feel like it belongs next to the ten sites in Section 4. Concretely:

- Within 5 seconds a US clinic owner understands: Meta Ads and SEO, one senior person, real documented results, free audit.
- Every number can be traced in two clicks or fewer.
- A visitor can tell there is a real human behind it (photo, voice, time zone, principles).
- The design is recognizably its own: no one should guess it was generated from a template.
- The site loads instantly on a mid-range phone.
- Arshad can add a case study or blog post by creating one MDX file.

### 14.1 The 60-second check

A prospect who gets an email from Arshad, or finds him in search, typically does this in about a minute: reads the email address and signature → Googles his name → opens LinkedIn → clicks the website → looks for proof → decides. The site has to win at every step it controls and match the steps it doesn't:

- **Identity consistency.** Same name spelling, same recent headshot, same one-line position and same two brand colors on the site, LinkedIn and every other profile. Export the exact position sentence, headshot crop and colors into `/brand/IDENTITY.md` so Arshad can paste them into every profile.
- **Work email on his own domain** (e.g. `hello@arshadhossain.com` or `arshad@…`), shown on the site, in the footer and in schema. Never a Gmail address.
- **Proof within one scroll** of any entry page (home, lane, service, audit, teardown).
- **Name search.** The `Person` entity, `sameAs` links, About page and `llms.txt` should make "Who is Arshad Hossain, Meta Ads specialist?" answerable correctly by Google and by AI assistants.
- **Email domain protection** (add to the launch checklist, not code): SPF, DKIM and DMARC set on arshadhossain.com; never send cold email from the main domain; any separate sending domains Arshad uses for outreach should 301-redirect to the main site.

---

## 15. Build plan and checkpoints

Work in this order. Commit after each step with a clear message. Stop at each 🛑 and summarize what you did, show screenshots (use Playwright to capture desktop 1440px and mobile 390px), and list open questions.

**Phase 0: Setup and audit**
1. Read this file and inspect `/_inbox/`.
2. Crawl the live site (13.3), build `facts-check.md`.
3. 🛑 **Checkpoint 0:** confirm hosting, domain/DNS access, Section 17 answers, and which assets exist.

**Phase 1: Foundation**
4. Scaffold Astro + Tailwind + MDX + content collections + `facts.ts`.
5. Build the design tokens and a `/styleguide/` page (noindex) showing type scale, colors with contrast ratios, buttons, Receipt card and drawer, case card, testimonial, form fields, FAQ.
6. 🛑 **Checkpoint 1:** design approval on the styleguide and a static homepage hero + proof bar + one Receipt. Do not build further pages until approved.

**Phase 2: Core pages**
7. Homepage (full).
8. Services hub + 3 service pages.
9. Results index + case study template + migrate all 11 cases.
10. Free audit page + form + thanks page + contact.
11. 🛑 **Checkpoint 2:** review the conversion path end to end (submit a real test lead to Formspree and confirm it arrives).

**Phase 3: Content and authority**
12. Benchmarks hub + 2 data pages + CSV + Cite-this.
13. Blog index + migrate 8 posts.
14. About + Lab + Privacy + 404.
15. SEO layer: JSON-LD, sitemap, robots, llms.txt, OG images, redirects, headers.
16. Analytics + consent.
16b. `/links/`, `/testimonial/`, `/refer/`, newsletter (if enabled), confirmation email.
16c. Lane pages (clinics, home services), teardowns template, AI Visibility Report page (if confirmed), CPL checker + break-even calculator.
17. 🛑 **Checkpoint 3:** full-site review, including the skeptical-client review (16) and the 60-second check (14.1).

**Phase 4: Enhancements (after launch is approved)**
18. Tracking-setup page, for-agencies page (if confirmed).
18b. Private audit reports template (10.15) and paid-traffic landing page (10.16).
18c. "One case, five formats" generator (10.5) and brand kit (Section 18).

**Phase 5: QA and launch**
19. Run Section 16 in full; fix everything.
20. 🛑 **Checkpoint 4:** launch approval. Provide a deploy guide and a post-launch checklist (submit sitemap in Search Console, verify GA4 real-time, test the form on production, check redirects with a crawler).

---

## 16. QA and definition of done

- [ ] All 33 legacy URLs return 200 at the same path (script it: fetch each, assert status and canonical).
- [ ] No number on the site contradicts `facts.ts` or the case frontmatter; `facts-check.md` shows every legacy number accounted for.
- [ ] No banned phrases (script a grep over `src/content` and `src/components`); US spelling check passes.
- [ ] Lighthouse thresholds in 13.4 met on the five key templates (save reports to `/qa/`).
- [ ] axe-core: zero serious or critical violations on every template.
- [ ] Keyboard-only walkthrough of home → case → receipt drawer → audit form submission works.
- [ ] Form: both steps validate, works without JS, honeypot works, UTMs captured, lead arrives in Formspree, `generate_lead` fires once.
- [ ] Receipt drawer opens for every Receipt with a screenshot; cards without a screenshot show "Receipt coming soon" instead of a broken button.
- [ ] JSON-LD validates (Schema.org validator) on each template; no errors in Google Rich Results Test.
- [ ] Sitemap lists all indexable pages; robots.txt correct; llms.txt generated.
- [ ] OG images render for every page (check a few with an OG preview tool).
- [ ] Visual check at 360, 390, 768, 1024, 1440 and 1920px; no horizontal scroll; no overlapping text.
- [ ] `prefers-reduced-motion` removes all animation.
- [ ] `TODO-ARSHAD.md` lists every placeholder, grouped by page, with what's needed.
- [ ] README explains how to add a case, add a post, a teardown, a private audit, update a stat and deploy.
- [ ] Private audit pages and `/lp/`, `/links/`, `/testimonial/`, `/refer/` are `noindex`, absent from the sitemap, and (for `/audit/`) disallowed in robots.txt.
- [ ] Every third-party statistic links to its original source with a year; every case result shows its time period.
- [ ] No scarcity, urgency, guarantee or capacity claim appears unless confirmed in §17.
- [ ] **Skeptical-client review.** Read the homepage, one lane page, one service page and the audit page as each of these people, and write down what would stop them from requesting an audit or booking a call. Fix every point, then list what you changed in `/qa/skeptical-review.md`:
  1. A clinic owner in Texas who was burned by an agency last year.
  2. A clinic manager in Singapore who wants fast replies in their working hours.
  3. A Canadian e-commerce founder who knows Meta Ads well and distrusts big claims.
  4. A US agency owner looking for a white-label Meta Ads specialist.

---

## 17. Decisions only Arshad can make

Fill these in before running the prompt. If blank, Claude Code uses the **default** and logs a TODO.

| # | Decision | Default if blank |
|---|---|---|
| 1 | Hero headline: A, B or C (Section 6.1) | A |
| 2 | Show a starting price? If yes: Meta Ads management from $__/month; SEO from $__/month; audits and tracking from $__ | Show "Retainers and projects quoted after the free audit" and add a TODO recommending a public "from" price |
| 3 | Audit deliverable: written action list, screen-recorded video, or both? Turnaround? | Written action list within one business day |
| 4 | Public email address for the site | `[TODO: email]` placeholder |
| 5 | Show WhatsApp as a contact option? Number? | No |
| 6 | Client logos you have permission to show | None; use the text strip of client names |
| 7 | Can testimonials show full names, photos, LinkedIn? | Keep current names (first name + initial) |
| 8 | Keep "Virtual Assistants" as a listed service? | Remove from site |
| 9 | Build `/for-agencies/` (white-label)? | Yes, Phase 4 |
| 10 | Include Daag on the Lab page? (It's a civic project on a sensitive topic; some business clients may react to it.) | Include, with a neutral description |
| 11 | Make `/projects/` indexable? | Yes |
| 12 | SEO tools you use (Semrush, Ahrefs, Screaming Frog…) to list on About | List only tools visible in existing case screenshots |
| 13 | Meta Pixel ID | Placeholder; Pixel code disabled until provided |
| 14 | Any certifications, review profiles (Clutch, Google, Upwork), or awards | None shown; component slots built but hidden |
| 15 | Current hosting provider and who controls DNS | Ask at Checkpoint 0 |
| 16 | Consent banner: everyone, or EU/UK visitors only? | EU/UK only |
| 17 | One-line position (formula: I help [who] get [result] with [service]). Must match your LinkedIn headline | "I help service businesses get more leads for less with Meta Ads and SEO." |
| 18 | Lanes to build first (2.8): Clinics? Home & B2B services? Others? | Clinics + Home & B2B services |
| 19 | Booking link (Cal.com / Calendly) for a 20-minute call | None; audit form only |
| 20 | Offer names (6.7): Lead Leak Audit / 7-Day Tracking Fix / AI Visibility Report, or your own | Use the defaults; drop "7-Day" unless confirmed |
| 21 | Sell an AI Visibility Report as a one-off? Price? | Build the page with "quoted after the audit" |
| 22 | Pricing structure if shown: one "from" price per service, or three tiers? Setup fee? Paid 30-day pilot option? | One "from" price per service, no setup fee, no pilot |
| 23 | Capacity: how many new accounts can you take a month, honestly? | Show nothing |
| 24 | Any process guarantee you're comfortable with (e.g. "tracking fixed free if it fails the test plan")? | None; risk reversal = no contract + honest exit |
| 25 | Confirm the "First 30 days" and "weekly / monthly" routines in 6.7 match how you actually work | Use the drafts, marked TODO for review |
| 26 | Newsletter: yes/no, name, cadence, provider | No |
| 27 | Was any case done free of charge? (requires a disclosure) | None marked |
| 28 | Your work email address on arshadhossain.com | `[TODO: email]` |

**Reference prices for decisions 2, 21 and 22** (published market ranges for small businesses in the US/UK, compiled in Khalid Farhan's Agency Masterclass, Nov 2026, citing WebFX, Ahrefs and others; context only, not a recommendation): Meta Ads management roughly $650–6,000/month; tracking setup roughly $300–1,500 one-off; SEO audit roughly $300–1,500; the most common SEO retainer $501–1,000/month; AI visibility report roughly $300–1,500; GEO / AI search retainer roughly $1,500–5,000/month. Pricing by result, not by the hour, keeps the time AI saves you as margin.

---

## 18. Brand kit and profile assets (Phase 4)

Generate these from the design system with Playwright (HTML templates → PNG), into `/brand/`:

| Asset | Size | Notes |
|---|---|---|
| LinkedIn personal banner | 1584×396 | One-line position large, one proof point (e.g. "$250K+ ad spend managed"), arshadhossain.com, brand colors. Keep text on the right half and away from edges (photo covers bottom-left on desktop; sides crop on mobile) |
| LinkedIn company page cover (optional) | 1512×256 (logo 400×400) | Same content, simplified; only if Arshad makes a company page |
| Facebook cover | 851×315 | Same system |
| X header | 1500×500 | Same system |
| YouTube channel art | 2560×1440 | All text inside the 1235×338 safe area |
| Profile photo crops | 400×400 | From the headshot, face filling ~60% of the circle |
| Email signature | HTML + plain text | Name, one-line position, website, booking link, WhatsApp (if enabled) |
| Case study carousel + one-pager + sales slide | see 10.5 | Generated per case |
| `IDENTITY.md` | text | Exact name spelling, one-line position, short bio (LinkedIn About draft: client's problem first, who he helps, 3–5 service lines, proof, how the first 30 days work, where he is and time zones, email and booking link), hex colors, fonts |

---

*End of brief. Begin with Phase 0, step 1.*
