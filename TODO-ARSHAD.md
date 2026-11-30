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

## 9. The SEO pass found one thing only you can fix (1 Dec 2026)

**Google is still serving the old site.** A search on 1 Dec returned one
page of yours, `/about/`, and the copy it returned said "$250,000 in ad
spend across 40+ client accounts" and "based in Dhaka, Bangladesh". You
replaced both on 30 Nov. A second search for the medspa positioning
returned nothing from your domain at all.

That is not a content problem and not a technical one. The build is clean.
It is that almost nothing has been crawled since the rebuild.

**So, in order:**

1. **Create the Search Console property and submit the sitemap.** This is
   the only item left and it is now the single thing holding the site
   back. Everything else below is done.

   **The fastest route, because you already have GA4 on every page:**
   go to search.google.com/search-console, add a **URL prefix** property
   for `https://www.arshadhossain.com/`, and choose **Google Analytics**
   as the verification method. Your GA4 property `G-9K49EJGCFB` is on
   every page already, so that verifies instantly with no DNS and no code
   change.

   **The better route, if you can edit DNS:** add a **Domain** property
   for `arshadhossain.com` and verify with the DNS TXT record the screen
   gives you. A Domain property covers www, the apex, http and https in
   one, which a URL-prefix property does not.

   Then, in that property: **Sitemaps → add
   `https://www.arshadhossain.com/sitemap-index.xml`** (that is the one
   robots.txt points at; it indexes `sitemap-0.xml`, which carries all 209
   URLs).

   Finally, paste `https://www.arshadhossain.com/about/` into **URL
   Inspection** and press **Request indexing**. That page is the one
   currently serving Google the old "$250,000" copy, so it is the single
   most valuable manual recrawl you can request.

   If you would rather I did the sitemap submission by API in future runs,
   run `/seo google setup` once and I can do it from here.
2. ~~After the next deploy, run IndexNow.~~ **Done 1 Dec 2026**: all 209
   URLs accepted by IndexNow (HTTP 200). Re-run
   `python3 tools/submit_indexnow.py` after any future deploy that adds or
   changes pages.
3. **Make LinkedIn and Upwork link back to `/about/`.** Your name is
   contested in search: a Wikipedia entity of the same name and several
   unrelated marketers outrank you for it. Reciprocal links are what turn
   the schema claim into a confirmed entity. I added `Person.image` from
   this side; this is the other half and I cannot do it.
4. **Case study dates**, or confirm they stay absent. See item 1. The
   `Article` schema now has a slot for a real `updatedDate` and it is
   deliberately empty rather than guessed.

Everything I could do from the code is in `SEO-CHANGELOG.md`.
