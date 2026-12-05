/**
 * PHASE 2: THE US LOCATION PAGES.
 *
 * WHAT WAS ASKED FOR, AND WHAT SHIPPED
 *
 * The Phase 2 brief asked for all 50 states plus 214 major cities across
 * both service tracks: 528 pages, taking the site from 49 indexable pages
 * to about 577. Arshad chose the demand-led version on 1 Dec 2026 after
 * three things were put to him:
 *
 *   1. The near-duplicate check in tools/check_launch.py fails any two
 *      indexable pages at 80% 8-gram containment. Three Dakota city pages
 *      sharing a tier, a region, a time zone and a service land around
 *      90%, which is what a find-and-replace page measures.
 *   2. A tier system gives three copy variants, not 214. There is not
 *      enough true and specific material about Juneau versus Fairbanks
 *      medspa advertising to fill a page without a client in either.
 *   3. /usa/ already said in published copy that no city pages exist
 *      because there is no office in those cities.
 *
 * So: all 50 states are listed and navigable on the /usa/ hub, and pages
 * exist for the 15 states where US medspa demand concentrates plus their
 * major metros. `/usa/` now explains the rule instead of claiming there
 * are no city pages at all.
 *
 * TO ADD A LOCATION, in order: real search demand in Search Console or a
 * real client in that market, then a market read you could defend to an
 * owner who lives there, then the page. Never the page first.
 *
 * WHAT MAY GO IN HERE
 *
 * `tier`, `marketRead`, `pains`, `straightTalk` and `firstMoves` are
 * market judgement, not data. They carry no number that could be wrong.
 * Figures come from facts.ts, a case receipt, or `industry` below, which
 * is the only third-party data on the site and carries its source, its
 * date and its sample size exactly as a Receipt has to.
 *
 * STILL NOT PUBLISHED, both from the Phase 2 brief: "consultations rose
 * from 41 to 126 in 7 weeks" for The Scalp Shop, which is in no receipt
 * here and is contradicted by the published 27 website leads across 35
 * campaigns; and a "$40 to $80+" US CPM range, which has no source. Ask
 * Arshad for the screenshot, do not reconstruct either from memory.
 *
 * NO STATE MEDICAL BOARD IS NAMED BY NAME. The names were checked and
 * several could not be confirmed, and a wrong regulator name on a page
 * read by the people who answer to it is worse than no name. The
 * substance is in `COMPLIANCE` below, which is true in every state.
 */

export type TrackId = "meta-ads" | "seo";
export type Tier = "ultra-competitive" | "growth-metro" | "emerging-market";
export type Region = "Northeast" | "Southeast" | "Midwest" | "Southwest" | "West";

export interface Faq {
  q: string;
  a: string;
}

export interface Pain {
  q: string;
  a: Record<TrackId, string>;
}

/**
 * Third-party industry data. The ONLY third-party figures on this site.
 *
 * Both were verified on 1 Dec 2026 before being published, which is why
 * they are here and the brief's other figures are not. Each carries the
 * publisher, the sample and the period, because that is the standard the
 * rest of the site holds its own numbers to. If one of these is restated
 * elsewhere, import it from here.
 */
export const industry = {
  spendPerVisit: {
    value: "$527",
    what: "average spend per med spa visit",
    source: "American Med Spa Association",
    period: "2024 industry report, on 2023 data",
    sample: "10,488 US med spas",
    note: "The same report puts average annual revenue at $1,398,833, about 245 visits a month, and 73% repeat patients.",
    url: "https://americanmedspa.org/",
  },
  readReviews: {
    value: "97%",
    what: "of consumers read reviews for local businesses",
    source: "BrightLocal Local Consumer Review Survey 2026",
    period: "published 11 February 2026",
    sample: "1,002 US adults",
    url: "https://www.brightlocal.com/research/local-consumer-review-survey/",
  },
  aiForLocal: {
    value: "45%",
    what: "use ChatGPT or another generative AI tool to find local businesses",
    source: "BrightLocal Local Consumer Review Survey 2026",
    period: "published 11 February 2026, up from 6% the year before",
    sample: "1,002 US adults",
    url: "https://www.brightlocal.com/research/local-consumer-review-survey/",
  },
} as const;

/**
 * True in every state, which is why it is shared. The specific rule is
 * never quoted: boards differ, rules change, and neither is ours to
 * state. What IS ours to state is how the tracking gets built.
 */
export const COMPLIANCE = {
  heading: "No patient detail in a URL",
  body: "Most health accounts leak: treatment names in page URLs, condition detail in event parameters, a browser pixel carrying both. I build it the other way round. Server-side Conversions API, hashed identifiers, event names that describe a booking rather than a diagnosis.",
  claims: "Your board decides what you may claim and your counsel signs it off. Send me the wording already cleared and the campaign is built inside it. Meta's own limits on before and after imagery apply on top.",
} as const;

/* ------------------------------------------------------------ tier copy */

/**
 * Three markets, three different jobs. This is what stops a Beverly
 * Hills page and a Boise page reading as the same page: they share
 * almost none of their scope copy, because the work genuinely differs.
 */
export interface CompareRow {
  decides: string;
  most: string;
  best: string;
}

/**
 * The comparison table, written three times rather than once.
 *
 * A single shared table put every city page within a few points of the
 * duplicate-content limit. Three versions cost nothing to maintain and
 * mean a Scottsdale page and a Boise page argue about different things,
 * which they should.
 */
export const tierCompare: Record<Tier, CompareRow[]> = {
  "ultra-competitive": [
    {
      decides: "Breadth of what you advertise",
      most: "Present for every treatment they offer, winning none",
      best: "One treatment, funded properly, owned outright",
    },
    {
      decides: "How often the creative changes",
      most: "Same three ads running since last year",
      best: "Replaced on a schedule, before the cost per enquiry moves",
    },
    {
      decides: "Depth at treatment level",
      most: "A page per service, mostly stock photography",
      best: "Who performs it, what it costs, who it does not suit",
    },
    {
      decides: "Whether an AI assistant names you",
      most: "Never checked, and usually not named",
      best: "Named, because the page states things worth quoting",
    },
  ],
  "growth-metro": [
    {
      decides: "Who the advertising speaks to",
      most: "The whole metro, as though everyone knows them",
      best: "The person who moved here this year and has no clinic",
    },
    {
      decides: "Review velocity, not review count",
      most: "A batch collected two years ago, no replies",
      best: "A steady recent stream, every one replied to",
    },
    {
      decides: "How fast an enquiry is answered",
      most: "Next business day, office hours only",
      best: "Within the hour, across the hours they advertise in",
    },
    {
      decides: "Pages for near me searches",
      most: "One page for the city, and a thin profile",
      best: "A finished profile, and a page for their own part of town",
    },
  ],
  "emerging-market": [
    {
      decides: "Whether the Google profile is finished",
      most: "Claimed, then never touched again",
      best: "Every treatment listed as a service, photos, replies",
    },
    {
      decides: "Matching spend to the size of the market",
      most: "A coastal playbook run at a quarter of the budget",
      best: "One objective, a real radius, and a stop rule",
    },
    {
      decides: "Holding the position once you have it",
      most: "Stops as soon as the phone rings",
      best: "Kept, because defending a ranking is cheaper than winning it",
    },
    {
      decides: "Getting in before a chain does",
      most: "Waiting until competition arrives to take it seriously",
      best: "Established first, so the chain has to beat them",
    },
  ],
};

export const tierCopy: Record<Tier, Record<TrackId, { frame: string; quickWins: string[]; ongoing: string[] }>> = {
  "ultra-competitive": {
    "meta-ads": {
      frame: "You are bidding against corporate chains with a media budget and a brand people already recognise. Outspending them is not the plan. Being the obvious choice for one specific treatment is.",
      quickWins: [
        "Every competitor within your catchment pulled from the Meta Ad Library, so you can see the offers you are actually up against.",
        "Tracking rebuilt server side, with no treatment detail in any URL or parameter.",
        "The one treatment worth concentrating the budget on, and why the others are costing you.",
      ],
      ongoing: [
        "Creative replaced on a schedule, before fatigue shows up in the cost per enquiry.",
        "Offer testing rather than bid tinkering, because in this auction the offer is the only real lever.",
        "A monthly report that separates what the market did from what I did.",
      ],
    },
    seo: {
      frame: "The map pack here is held by clinics with hundreds of reviews and a decade of history. The winnable ground is the specific treatment, the specific neighbourhood, and being the clinic an AI assistant names when somebody asks it to compare providers.",
      quickWins: [
        "What you rank for against the three clinics taking your bookings, treatment by treatment.",
        "Whether AI assistants name you at all when asked for a recommendation in your area, checked rather than assumed.",
        "The pages and profile gaps that are costing you the most, ranked.",
      ],
      ongoing: [
        "A page per treatment, written to be the best answer rather than to hit a keyword count.",
        "Review velocity worked deliberately, because here the gap to the incumbent is reviews before it is content.",
        "The citable detail that gets a clinic quoted by an AI assistant: pricing ranges, practitioner credentials, what a visit involves.",
      ],
    },
  },
  "growth-metro": {
    "meta-ads": {
      frame: "People are arriving here every month who have no clinic yet and no loyalty to one. That is the cheapest demand in the market and most clinics advertise as though everyone already knows them.",
      quickWins: [
        "Tracking verified end to end, with one test booking followed into Ads Manager.",
        "A campaign aimed at people new to the area rather than at the whole metro.",
        "The three changes worth making first, written down, in order.",
      ],
      ongoing: [
        "Winning funnels scaled deliberately, with budget following proven cost per booking rather than hunches.",
        "Creative tested in stages: offer, then format, then audience.",
        "A monthly report in plain language, weak months included.",
      ],
    },
    seo: {
      frame: "Somebody who moved here three months ago searches for a clinic the way they search for a dentist: near me, now, with reviews. That search is winnable in a way the same search in Manhattan is not.",
      quickWins: [
        "Your Google Business Profile audited, down to whether your treatments are listed as services at all.",
        "Where you sit for near me searches across the metro, which is rarely where owners assume.",
        "The three fixes worth making first, with what each is likely to be worth.",
      ],
      ongoing: [
        "Treatment pages plus the neighbourhood pages that actually have demand behind them.",
        "Review velocity pushed past the point where a new clinic looks established.",
        "AI answer visibility, because a newcomer asking an assistant for a recommendation has no incumbent in mind.",
      ],
    },
  },
  "emerging-market": {
    "meta-ads": {
      frame: "A thin auction. Attention costs a fraction of what it costs in a coastal metro, and the risk is the opposite one: spending into an audience too small to optimise against.",
      quickWins: [
        "The size of the addressable audience checked before any budget is committed.",
        "Tracking verified, with no treatment detail in any URL or parameter.",
        "A straight answer on whether ads or local search is the better first spend here.",
      ],
      ongoing: [
        "One objective at a time, because a small budget split four ways learns nothing.",
        "A radius set by how far patients genuinely travel rather than by the city limit.",
        "A monthly report, and a recommendation to stop if the demand is not there.",
      ],
    },
    seo: {
      frame: "The local result here is thin enough to own. The ceiling is lower than a coastal metro and so is the cost, which usually makes search the better first spend before a chain decides this market is worth entering.",
      quickWins: [
        "Your Google Business Profile claimed and finished, which in this market is most of local search.",
        "A crawl for the faults stopping pages being indexed, ranked by what they cost.",
        "What it would take to be the clear first result, and roughly how long.",
      ],
      ongoing: [
        "A small number of genuinely useful treatment pages rather than a large site of thin ones.",
        "Reviews asked for deliberately, because here a handful of recent ones moves the map pack.",
        "Holding the position once you have it, which is cheaper than winning it.",
      ],
    },
  },
};

/* ----------------------------------------------------------- track copy */

export const tracks = {
  "meta-ads": {
    id: "meta-ads" as TrackId,
    label: "Meta Ads",
    eyebrow: "Meta Ads",
    servicePage: "/services/meta-ads-management/",
    caseSlug: "before-after-wellness",
    baseFaqs: [
      {
        q: "Do you need access to my ad account?",
        a: "Partner access through your Business Manager, which you grant and revoke in a click. The account, the Pixel and the data stay in your name, and you never hand over a login.",
      },
      {
        q: "Is there a contract?",
        a: "No. Month to month, a fixed fee agreed before I start, and your spend goes straight to Meta from your own account. My fee does not grow when your budget does.",
      },
    ] satisfies Faq[],
  },
  seo: {
    id: "seo" as TrackId,
    label: "SEO and AI search",
    eyebrow: "SEO and AI search",
    servicePage: "/services/seo/",
    caseSlug: "alami-clinic",
    baseFaqs: [
      {
        q: "How long does SEO take?",
        a: "Technical fixes show up in weeks. Rankings that bring bookings took three months on the clinic case published here, from a standing start. Anyone promising faster is guessing.",
      },
      {
        q: "Who writes the pages?",
        a: "I do, and you approve every word before it goes live. I will not publish a claim about a treatment you cannot stand behind.",
      },
    ] satisfies Faq[],
  },
} as const;

/* --------------------------------------------------- all fifty, for the hub */

/**
 * Every state, so the hub can list the country without implying a page
 * exists for each one. `built` is derived from `states` below, not set
 * by hand, so the two can never disagree.
 */
export interface StateIndexEntry {
  name: string;
  slug: string;
  region: Region;
  timeZone: string;
}

export const ALL_STATES: StateIndexEntry[] = [
  { name: "Connecticut", slug: "connecticut", region: "Northeast", timeZone: "Eastern" },
  { name: "Maine", slug: "maine", region: "Northeast", timeZone: "Eastern" },
  { name: "Massachusetts", slug: "massachusetts", region: "Northeast", timeZone: "Eastern" },
  { name: "New Hampshire", slug: "new-hampshire", region: "Northeast", timeZone: "Eastern" },
  { name: "New Jersey", slug: "new-jersey", region: "Northeast", timeZone: "Eastern" },
  { name: "New York", slug: "new-york", region: "Northeast", timeZone: "Eastern" },
  { name: "Pennsylvania", slug: "pennsylvania", region: "Northeast", timeZone: "Eastern" },
  { name: "Rhode Island", slug: "rhode-island", region: "Northeast", timeZone: "Eastern" },
  { name: "Vermont", slug: "vermont", region: "Northeast", timeZone: "Eastern" },

  { name: "Alabama", slug: "alabama", region: "Southeast", timeZone: "Central" },
  { name: "Arkansas", slug: "arkansas", region: "Southeast", timeZone: "Central" },
  { name: "Delaware", slug: "delaware", region: "Southeast", timeZone: "Eastern" },
  { name: "Florida", slug: "florida", region: "Southeast", timeZone: "Eastern, with the panhandle on Central" },
  { name: "Georgia", slug: "georgia", region: "Southeast", timeZone: "Eastern" },
  { name: "Kentucky", slug: "kentucky", region: "Southeast", timeZone: "Eastern and Central" },
  { name: "Louisiana", slug: "louisiana", region: "Southeast", timeZone: "Central" },
  { name: "Maryland", slug: "maryland", region: "Southeast", timeZone: "Eastern" },
  { name: "Mississippi", slug: "mississippi", region: "Southeast", timeZone: "Central" },
  { name: "North Carolina", slug: "north-carolina", region: "Southeast", timeZone: "Eastern" },
  { name: "South Carolina", slug: "south-carolina", region: "Southeast", timeZone: "Eastern" },
  { name: "Tennessee", slug: "tennessee", region: "Southeast", timeZone: "Eastern and Central" },
  { name: "Virginia", slug: "virginia", region: "Southeast", timeZone: "Eastern" },
  { name: "West Virginia", slug: "west-virginia", region: "Southeast", timeZone: "Eastern" },

  { name: "Illinois", slug: "illinois", region: "Midwest", timeZone: "Central" },
  { name: "Indiana", slug: "indiana", region: "Midwest", timeZone: "Eastern, with the north west on Central" },
  { name: "Iowa", slug: "iowa", region: "Midwest", timeZone: "Central" },
  { name: "Kansas", slug: "kansas", region: "Midwest", timeZone: "Central" },
  { name: "Michigan", slug: "michigan", region: "Midwest", timeZone: "Eastern" },
  { name: "Minnesota", slug: "minnesota", region: "Midwest", timeZone: "Central" },
  { name: "Missouri", slug: "missouri", region: "Midwest", timeZone: "Central" },
  { name: "Nebraska", slug: "nebraska", region: "Midwest", timeZone: "Central, with the west on Mountain" },
  { name: "North Dakota", slug: "north-dakota", region: "Midwest", timeZone: "Central, with the south west on Mountain" },
  { name: "Ohio", slug: "ohio", region: "Midwest", timeZone: "Eastern" },
  { name: "South Dakota", slug: "south-dakota", region: "Midwest", timeZone: "Central and Mountain" },
  { name: "Wisconsin", slug: "wisconsin", region: "Midwest", timeZone: "Central" },

  { name: "Arizona", slug: "arizona", region: "Southwest", timeZone: "Mountain, and no daylight saving" },
  { name: "New Mexico", slug: "new-mexico", region: "Southwest", timeZone: "Mountain" },
  { name: "Oklahoma", slug: "oklahoma", region: "Southwest", timeZone: "Central" },
  { name: "Texas", slug: "texas", region: "Southwest", timeZone: "Central, with El Paso on Mountain" },

  { name: "Alaska", slug: "alaska", region: "West", timeZone: "Alaska" },
  { name: "California", slug: "california", region: "West", timeZone: "Pacific" },
  { name: "Colorado", slug: "colorado", region: "West", timeZone: "Mountain" },
  { name: "Hawaii", slug: "hawaii", region: "West", timeZone: "Hawaii, and no daylight saving" },
  { name: "Idaho", slug: "idaho", region: "West", timeZone: "Mountain, with the north on Pacific" },
  { name: "Montana", slug: "montana", region: "West", timeZone: "Mountain" },
  { name: "Nevada", slug: "nevada", region: "West", timeZone: "Pacific" },
  { name: "Oregon", slug: "oregon", region: "West", timeZone: "Pacific, with a sliver on Mountain" },
  { name: "Utah", slug: "utah", region: "West", timeZone: "Mountain" },
  { name: "Washington", slug: "washington", region: "West", timeZone: "Pacific" },
  { name: "Wyoming", slug: "wyoming", region: "West", timeZone: "Mountain" },
];

export const REGION_ORDER: Region[] = ["Northeast", "Southeast", "Midwest", "Southwest", "West"];

/* ------------------------------------------------- the market records */

export interface Market {
  slug: string;
  name: string;
  tier: Tier;
  /** Neighbourhoods or towns named in copy, deliberately not given URLs. */
  areas?: string[];
  /** Tail of the meta description, under 95 characters. Shared by both tracks. */
  metaClaim: string;
  /** One or two sentences under the H1, per track. */
  lede: Record<TrackId, string>;
  /** Two or three sentences. The honest read of this market. */
  marketRead: string;
  /** Three things owners here say, and what each usually turns out to be. */
  pains: Pain[];
  /** The one thing this page says that a generic page would not. */
  straightTalk: string;
  /** Three things I would do here first. Never generic. */
  firstMoves: Record<TrackId, string[]>;
  /** Two questions specific to this market, per track. The single
      biggest source of genuinely unique words on the page. */
  localFaqs: Record<TrackId, Faq[]>;
  /** A case study more relevant here than the track default. */
  caseSlug?: string;
}

export interface StateMarket extends Market {
  region: Region;
  timeZone: string;
  cities: Market[];
}

/** Asked of every tier, answered differently. Six answers, not one. */
export const tierFaqs: Record<Tier, Record<TrackId, Faq>> = {
  "ultra-competitive": {
    "meta-ads": {
      q: "Can a single clinic compete with the chains advertising here?",
      a: "For one treatment at a time, yes. A chain spreads its budget across every service and every location it owns, which means its spend on any single treatment in your catchment is smaller than it looks. Concentrating on one offer you can genuinely beat them on is how a single clinic wins an auction it cannot outspend.",
    },
    seo: {
      q: "The top clinics here have hundreds of reviews. Is ranking realistic?",
      a: "Not for the broadest term, and I will not pretend otherwise. It is realistic for a specific treatment, for a neighbourhood, and increasingly for the AI answer, where a clear page with real detail can be cited ahead of a clinic with more reviews and a vaguer site.",
    },
  },
  "growth-metro": {
    "meta-ads": {
      q: "Everyone here seems to be advertising. Has that market closed?",
      a: "No, because the population keeps changing. People arriving in a growth metro have no clinic and no loyalty, and most local advertising is written as though the audience already knows the brand. Speaking to the newcomer is usually the cheapest demand in the market.",
    },
    seo: {
      q: "How fast can we show up for near me searches here?",
      a: "Profile work shows up in weeks and treatment pages take a quarter to compound. In a metro that is still growing, the clinics ranking today are often not the strongest ones, just the earliest, which is what makes the position available.",
    },
  },
  "emerging-market": {
    "meta-ads": {
      q: "Is our market big enough for Meta Ads?",
      a: "Sometimes, and sometimes honestly not. I check the size of the addressable audience before anyone commits a budget. Where it will not support a campaign, I say so and point the money at local search, which is usually the better first spend here anyway.",
    },
    seo: {
      q: "Can we realistically be the first result here?",
      a: "More realistically than in a coastal metro, yes, because there is far less competing content. The practical argument for doing it now is that holding a position is cheaper than winning one, and a chain entering this market later will have to beat you rather than the other way round.",
    },
  },
};
