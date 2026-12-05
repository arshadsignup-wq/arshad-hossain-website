# Things only you can answer

Everything else on the site is built, checked and ready. These are the
items I could not resolve without you, because answering them would have
meant inventing a fact. Nothing here blocks launch; each one makes a
specific page better.

Run `python3 tools/check_launch.py` after any change. It fails the build
if a placeholder, a broken link or a stale figure gets back in.

---

## 1. Four case studies have no date range

The old site never published dates for these either, so nothing was lost
in the rebuild. They currently read **"Not published"**, which is honest
but weaker than a date.

| Case | What I need |
| --- | --- |
| `/cases/lending/` | Start and end month, and the date range on each of the three receipts |
| `/cases/nevada/` | Start and end month, and the date range on both receipts |
| `/cases/aifarming/` | Start and end month, and the date captured on both receipts |
| `/cases/gettakaful/` | Start and end month, and the date captured on all three receipts |

Edit `period.start`, `period.end` and each `receipts[].dateRange` in
`src/content/cases/<slug>.mdx`.

Recovered already, for reference: Scalp Shop and Alami Clinic are
2024–2025 (both stated in your own blog posts), Hills Harvest is May to
August 2026, Roofing is 2026 and still running.

---

## 2. Spend figures

- `/cases/lending/` says **"Not disclosed by the client"**. Correct?
- The five SEO cases now omit the Spend row entirely, because there was no
  ad spend. If you want retainer values published, say which and I'll add
  them. Right now no price appears anywhere on the site.

---

## 3a. The UAE proof gap (new, 30 Nov 2026)

The site now has sixteen UAE location pages and a UAE hub. **Not one UAE
figure is published on any of them**, because nothing is documented: no
UAE case study, no UAE testimonial, no UAE cost per lead. Every location
page therefore has to say plainly that its proof comes from somewhere
else, and the hub carries a "what I can and cannot show you" block.

The same gap now applies to the US pages, with one exception: El Paso,
where The Scalp Shop is published and the page says so. Every other US
page shows American work and states plainly that it is not from that
city.

One cleared UAE account with Ads Manager or Search Console screenshots
would improve all seventeen pages in a single commit. If you have a UAE
client who would agree, this is now the highest-value thing you can send
me, ahead of everything else on this list.

**Two figures from your brief are not on the site, and I need the source
before they can be:**

| Claim | Why it is not published |
| --- | --- |
| The Scalp Shop: consultations rose from 41 to 126 in 7 weeks | Nowhere in this repo, and the published receipt says 27 website leads across 35 campaigns over 2024-2025. Send the Ads Manager screenshot and the date range and it goes in as a second receipt. |
| BrightLocal 2026: 97% read reviews, 45% use AI assistants | **Resolved 1 Dec 2026.** Verified against the published survey and now live on the US pages, cited with the publisher, the date and the sample size. |
| Meta CPMs of "$40 to $80+" in top US markets | No source, and you have no published US CPM data. The pages say Beverly Hills costs multiples of a secondary market without inventing a range. Send a screenshot if you want the figures published. |

---

## 3. The medspa proof gap

The homepage claims **#1 rankings for clinic clients within three months**
and the whole site leads with medspas and aesthetic clinics. The published
cases closest to that are Alami Clinic (page one in three months,
Singapore) and GetTakaful (#1, Canada). Neither is a medspa.

One medspa case study with screenshots would turn that tile from a claim
into a receipt, which is the argument the entire site rests on. This is
the single highest-value thing you could add.

---

## 4. Decisions I defaulted, which you can overrule

| Thing | What I did | Where |
| --- | --- | --- |
| **Email address** | None anywhere. Every route goes through a Formspree form, per the old site's standing rule. Brief 8.2 wanted a work email in the footer and in `Person` schema. | `identity.email` in `src/data/facts.ts` |
| **Location** | "Working globally". Dhaka is named nowhere. This drops the time-zone argument the brief treated as a selling point, and leaves `Person` schema with no address. | `identity.location` |
| **Booking link** | None. Audit form only. | `identity.bookingLink` |
| **WhatsApp** | Not shown. | `identity.whatsapp` |
| **Pricing** | Not published. "I quote after the audit." | `unconfirmed.pricing` |
| **Monthly capacity** | Not claimed. No "I take on N clients a month." | `unconfirmed.monthlyCapacity` |
| **Meta Pixel** | Disabled, because there is no Pixel ID. GA4 `G-9K49EJGCFB` is live. | `unconfirmed.metaPixelId` |
| **Privacy page** | Does not exist, so the consent checkboxes deliberately link nowhere. A consent box pointing at a 404 is worse than none. | `/contact/`, `FaqAndContact.astro` |

---

## 5. Confirm the one-line position

Used word for word in the hero, the meta description, the footer, the
About page, `Person` schema and `llms.txt`:

> I help medspas and aesthetic clinics book more treatments from Meta Ads
> and Google.

If your LinkedIn headline says something different, change it in
`identity.onelinePosition` and it updates in all six places at once.

---

## 6. Numbers I am holding you to

You confirmed these on 30 November 2026 and they are now on the homepage,
the About page and in `llms.txt`:

- $1M+ ad spend managed
- 30+ clients
- 6+ years, full time since 2020
- 15+ countries (United States, Canada, the UK and EU, UAE, Bangladesh)
- #1 rankings for clinic clients within three months

The site's whole promise is that any figure can be traced to a screenshot.
These five are the ones a prospect will test first, so keep the evidence
to hand.

---

## 7. Resolved, for the record

- **$712 vs $797.69 on Wardrobe By Syra.** Not a contradiction after all:
  $576.51 + $135.49 = $712.00 exactly, so $712 was the two
  click-to-Messenger campaigns and $797.69 is all three paid campaigns.
  The blog post had labelled $712 as all three, which was wrong; it now
  says $797.69.
- **Scalp Shop dates.** Recovered from your own blog post, which states
  the account ran between 2024 and 2025.
- **Blog author bios.** Eight posts still said "$250,000 across 40+ client
  accounts, mainly in the United States, Canada and Singapore". All
  rewritten to the confirmed figures.
- **Thirteen links and two emphases** were silently dropped by the content
  migration, inside the "Where these numbers come from" callouts. All
  restored, and the migration script is fixed so a re-run keeps them.

---

## 8. Which city gets the next page

All 50 states have pages, and 30 metros have their own. The next *city*
should be chosen with evidence rather than from a list:

1. Set up the Search Console Domain property (still outstanding, item 6).
2. After a month, look at which state or city terms are already drawing
   impressions without a page behind them.
3. That is the next page. If nothing is, the honest answer is that we do
   not need another one yet.

A client in a city is the other qualifying reason, and it is a better one.

Five city pages were written and then cut when the count came down to 30:
Boulder, Park City, Princeton, Franklin and Cambridge. If you want any of
them back, say so: the arguments are still on their state pages and the
pages themselves are a short job to restore.

---

## 9. SEO pass, 1 Dec 2026: done, including Search Console

**Search Console is handled.** The property already existed under
`arshadhossain.work@gmail.com` (I had looked in the wrong Google account
first). Sitemap submitted, indexing requested on `/about/`, `/`, `/usa/`,
`/uae/` and `/services/meta-ads-management/`.

**Real indexation numbers, as of 27 Nov:** 32 pages indexed, 2 excluded by
noindex (which is `/projects/`, `/thanks/`, `/styleguide/`, as designed).
All 32 are from the pre-rebuild site. `/usa/` came back "unknown to
Google", which is the whole problem in one line.

**What to watch, and when:**
- **2 to 7 days:** Sitemaps report should flip from "Couldn't fetch" to
  "Success" with ~209 discovered pages. If it still says "Couldn't fetch"
  after a week, tell me: the file is provably fine, so that would mean
  something changed.
- **1 to 2 weeks:** `/about/` should stop showing "$250,000" in search
  results. That is the single clearest signal the recrawl worked.
- **2 to 4 weeks:** Page indexing count should climb from 32 toward 209.
  It will not reach 209, and it should not: expect the state pages to
  index more slowly than the money pages, and some may not index at all.
  That is the honest test of whether 176 location pages was the right
  call.

**Three things left, none urgent:**
1. Consider adding a **Domain** property (DNS TXT) alongside the
   URL-prefix one, so apex and http are covered too.
2. Make LinkedIn and Upwork link back to `/about/`. Still the other half
   of the brand-name disambiguation, still only you can do it.
3. Run `/seo google setup` if you want me to query indexation from the
   CLI. It would let me check all 209 URLs at once instead of five.

Everything I could do from the code is in `SEO-CHANGELOG.md`.

---

## 10. The medspa case study: what is missing (5 Dec 2026)

You pointed me at `DP Projects/Before & After Club`. I read all of it. It
is a serious body of work and **it cannot be published as a case study
yet**, for one reason: there are no outcome numbers in it.

**What is in the folder:** the May contract and proposal, a June website
audit with annotated screenshots, a website redesign and recommendations,
an August competitive social strategy with a 90 day plan, and ad creative
from August and September. Nothing is dated after 4 September 2026.

**What is documented, and is real:** the August 2026 baseline. 26 Google
reviews at 4.7, 10,100 Instagram followers, pricing anchored from
$25/session, and, in your own words in `07_kpis_targets.csv`, tracking
that did not exist: "Consultation bookings attributed to social: Not
tracked (no pixel)", "Cost per booked consultation: Unknown".

**What is missing:** the after. Every figure in that folder is a baseline
or a target, and targets are not receipts. Publishing a case study off
30/90 day targets would break rule 1 on the one page that exists to prove
rule 1, and it would be the first unsourced number on the site.

**Three things would make it publishable, and only you can get them:**

1. **A Meta Ads Manager screenshot** for the campaigns that ran from about
   August 2026: date range, spend, results, cost per result. Any objective
   is fine as long as the screenshot shows what it was.
2. **A current Google review count** against the 26 you recorded in
   August. That one is independently checkable on the profile, which makes
   it unusually strong evidence, and the review programme was an explicit
   part of the plan.
3. **Permission to name them.** "Before & After Wellness Center", Coral
   Gables. If they would rather not be named, the case can run as "a
   Miami medspa" like the roofing and lending cases do, but say which.

With those three it becomes the most valuable page on the site: it closes
the medspa proof gap that item 3 has been open on, and it is the one
thing every clinic owner looks for before hiring.

---

## 11. The blog: the answer is two a month, starting about 20 December

You asked whether to add blog posts, how many, and whether they bring
visitors and hiring.

**They do not bring hiring directly.** Hiring terms ("facebook ads
consultant", "seo consultant for small business", the 38,130/mo cluster in
your own Semrush export) are won by service pages and proof. Blog posts
win informational terms. Their real job is topical authority that lifts
the service pages, plus AI citations.

**Two a month, roughly 12 over six months.** Not a burst: you are one
person who also delivers client work, every post on this site carries real
account data, and a sudden run of posts on a domain that just tripled in
size looks like exactly what it would be.

**Not yet, though.** The sitemap went in on 1 December. Around 20 December
Search Console will show which of the 209 pages actually draw impressions,
and the topic list should come from that rather than from guesswork. The
new SEO benchmark published today is the better use of the gap.

Rough shape of the twelve, to be corrected by real data:
five supporting the SEO consultant cluster, three on hiring and
comparison intent, two more benchmark or data pieces, and two medspa
pieces once the case study above exists.
