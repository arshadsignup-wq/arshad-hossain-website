/**
 * THE SINGLE SOURCE OF TRUTH FOR EVERY HEADLINE NUMBER ON THIS SITE.
 *
 * Brief rule 3. The old site contradicted itself in four places - it claimed
 * both "4 countries" and "five countries" on the same About page, and "12
 * documented case studies" when there were 11. Importing from here is what
 * makes that impossible. Never retype one of these values into a page.
 *
 * Brief rule 1: every value below was read off the live site during the Phase 0
 * crawl, not taken on trust from the brief. The audit trail is in
 * _migration/facts-check.md section A, which names the page each one came from.
 *
 * When a number changes, change it HERE and nowhere else.
 */

export interface Stat {
  /** The value as it should render. Pre-formatted, because "$250K+" is a claim, not a number. */
  value: string;
  /** One-line explanation shown under the number (brief 6.2). */
  label: string;
  /**
   * The caveat that keeps the number honest. Rendered wherever the stat is,
   * not buried. The 95% figure is the best single campaign, NOT a blended
   * average, and saying so is the difference between a receipt and a boast.
   */
  caveat?: string;
}

/** Date the figures were last reviewed. Rendered under the proof bar (brief 6.2). */
export const updatedAt = "29 November 2026";

export const facts = {
  /**
   * SUPPLIED AND CONFIRMED BY ARSHAD, 30 Nov 2026. These supersede the
   * figures published on the old site ($250K+, 5 countries, 40+ accounts),
   * which were out of date rather than wrong.
   *
   * He is the primary source on his own business and has confirmed each
   * one is accurate. Keep screenshots to hand: the whole site argues that
   * every number can be traced, and these are the numbers people will
   * test first.
   */
  adSpendManaged: {
    value: "$1M+",
    label: "Ad spend managed",
  } satisfies Stat,

  clients: {
    value: "30+",
    label: "Clients worked with",
  } satisfies Stat,

  experience: {
    value: "6+ years",
    label: "Running paid campaigns",
    caveat: "Full time since 2020, and nothing else since.",
  } satisfies Stat,

  countries: {
    value: "15+",
    label: "Countries reached",
    caveat: "United States, Canada, the UK and EU, UAE and Bangladesh.",
  } satisfies Stat,

  /**
   * Confirmed by Arshad, 30 Nov 2026: he has ranked medspa and aesthetic
   * clients at #1 within three months.
   *
   * NOTE: a medspa case study now exists for ADS (before-after-wellness,
   * Coral Gables: 160 leads at $9.74, published 5 Dec 2026), which closes
   * half the gap. This tile is about RANKINGS, and the nearest public SEO
   * proof is still Alami Clinic (page one in three months, Singapore) and
   * GetTakaful (#1, Canada), neither of which is a medspa. A medspa SEO
   * result with screenshots would turn this tile from a claim into a
   * receipt. Logged in TODO-ARSHAD.md.
   */
  rankingClaim: {
    value: "#1",
    label: "Rankings for clinic clients within 3 months",
    caveat: "Ranking position depends on the market and the starting point. No ranking is ever guaranteed.",
  } satisfies Stat,

  since: {
    value: "2020",
    label: "Running paid campaigns since",
  } satisfies Stat,

  bestCplReduction: {
    value: "95%",
    label: "Best cost per lead reduction",
    caveat:
      "$86 to $3.91 for The Scalp Shop. This is the best single campaign of 35 tested, not a blended average, and it rests on 27 leads.",
  } satisfies Stat,

  bestOrganicGrowth: {
    value: "4.2x",
    label: "Best organic traffic growth",
    caveat: "Pretty Party Platters, 670 to 2,800 organic visits a month.",
  } satisfies Stat,
} as const;

/**
 * Benchmark ranges (brief 2.5). These are Arshad's own accounts, read from Ads
 * Manager, not industry estimates. Published CC BY 4.0.
 */
export const benchmarks = {
  facebookCpl: {
    range: "$3.91 - $12.23",
    label: "Facebook Ads cost per lead",
    scope: "Six accounts, US & Canada, 2023-2026",
    href: "/benchmarks/facebook-ads-cost-per-lead/",
  },
  messengerCost: {
    range: "$0.02 - $0.04",
    label: "Click-to-Messenger cost per conversation",
    scope: "Three campaigns, Bangladesh, 2025",
    href: "/benchmarks/click-to-messenger-ads-cost/",
  },
  /**
   * The third set, added 5 Dec 2026. Both earlier sets are ads-only, and
   * the SEO side had five documented outcomes sitting in case studies
   * with nothing aggregating them. The AI-citation counts are the rare
   * part: almost nobody publishes first-party data on how many of their
   * pages an assistant actually cites.
   */
  seoGrowth: {
    range: "39 to 2,800 monthly organic visits",
    label: "SEO and AI visibility",
    scope: "Five accounts, four countries, 2024-2026",
    href: "/benchmarks/seo-and-ai-visibility/",
  },
  /** Rendered verbatim as "Last reviewed 7 August 2026" on the live site. */
  lastReviewed: "7 August 2026",
  license: "CC BY 4.0",
} as const;

/**
 * Identity. Brief 14.1 requires the SAME one-line position, word for word, in
 * the hero, the meta description, the footer, the About page, the Person schema
 * and llms.txt. Copy it from here; never reword it per page.
 *
 * TODO(arshad) section 17 #17: confirm this matches your LinkedIn headline
 * exactly. Default from the brief is used until you say otherwise.
 */
export const identity = {
  name: "Arshad Hossain",

  /**
   * NICHE FOCUS (Arshad's call, 30 Nov 2026).
   *
   * The masterclass argument in slides 70-72 is that a specialist gets
   * replies and a generalist gets deleted. Medspas and aesthetic clinics
   * are the lane, chosen because that is where documented proof already
   * exists: The Scalp Shop (US hair and scalp clinic) and Alami Clinic
   * (Singapore). The site still serves the other work; it just leads here.
   */
  onelinePosition:
    "I help medspas and aesthetic clinics book more treatments from Meta Ads and Google.",
  /** The broader line, for pages outside the clinic lane. */
  onelinePositionBroad:
    "I help service businesses get more leads for less with Meta Ads and SEO.",
  role: "Independent Meta Ads and SEO specialist",

  /**
   * Arshad asked for "working globally" in place of Dhaka, Bangladesh
   * (30 Nov 2026). Nothing here states a false location - the city is
   * simply not named. `timezoneNote` keeps the practical promise a clinic
   * owner actually cares about, which is when they hear back.
   *
   * TODO(arshad): two things this changes, so you can overrule if you want.
   *  1. Brief 14.1 treats the time zone as a selling point: async overnight
   *     work for US clients, near real-time for Singapore. That argument
   *     disappears with the city.
   *  2. `Person` schema normally carries an address, and a named location
   *     is a trust signal for a buyer checking you out. Omitting it is a
   *     deliberate trade, not an oversight.
   */
  location: "Working globally",
  timezoneNote: "Working across US, European and Asian time zones",
  worksWith: "United States, Canada, Singapore and beyond",
  linkedin: "https://www.linkedin.com/in/arshad-hossain-8a6241130/",
  alumniOf: "BRAC University",
  degree: "BBA in Marketing, 2016-2020",

  /**
   * TODO(arshad) section 17 #4 and #28: no public email address yet.
   *
   * This one needs YOUR decision, because the brief and the existing site
   * disagree. Brief 8.2 and 14.1 want a work email in the footer and in
   * Person schema. The old site's CLAUDE.md says the absence of any email
   * is deliberate and not to reintroduce a mailto.
   *
   * Until you choose: null, and every email slot stays hidden. Nothing ships
   * with an invented or Gmail address (rule 1).
   */
  email: null as string | null,

  /** TODO(arshad) section 17 #19: booking link. Default is none - audit form only. */
  bookingLink: null as string | null,

  /** TODO(arshad) section 17 #5: show WhatsApp? Default no. */
  whatsapp: null as string | null,
} as const;

/**
 * Claims that may NOT appear on the site until Arshad confirms they are true.
 * Brief rule 9: honest persuasion only. No fake scarcity, no invented capacity,
 * no guarantee we cannot stand behind. Leave these null and the components that
 * would render them stay hidden.
 */
export const unconfirmed = {
  /** 17 #23: "I take on up to N new accounts a month." */
  monthlyCapacity: null as number | null,
  /** 17 #2 / #22: starting price per service. */
  pricing: null as { metaAds?: string; seo?: string; audit?: string } | null,
  /** 17 #24: a process guarantee, e.g. tracking fixed free if it fails the test plan. */
  processGuarantee: null as string | null,
  /** 17 #13: Meta Pixel stays disabled until an ID exists. */
  metaPixelId: null as string | null,
} as const;

/** GA4 property currently live on arshadhossain.com, confirmed in the Phase 0 crawl. */
export const analytics = {
  ga4: "G-9K49EJGCFB",
} as const;

/** Formspree endpoints, confirmed live. Keep these exact (brief 11.2). */
export const forms = {
  audit: "https://formspree.io/f/xppazedk",
  contact: "https://formspree.io/f/xwlekjoj",
} as const;

/**
 * The proof bar, in order (brief 6.2):
 * "$250K+ ad spend managed - 40+ accounts - 11 documented case studies -
 *  5 countries - Since 2020"
 *
 * caseStudies is deliberately absent: the brief says count it from the content
 * collection at build time and never hard-code it. Use proofBar() below.
 */
/**
 * The proof bar, in the order Arshad specified (30 Nov 2026).
 * No longer takes a case-study count: he replaced that tile.
 */
export function proofBar(): Stat[] {
  return [
    facts.adSpendManaged,
    facts.rankingClaim,
    facts.experience,
    facts.countries,
    facts.clients,
  ];
}
