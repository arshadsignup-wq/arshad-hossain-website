import { tierFaqs, tracks, type Faq, type Market, type StateMarket, type TrackId } from "../data/usa-locations";

/**
 * Shared logic for the US location pages, so the state route, the city
 * route and the page component cannot drift from each other.
 *
 * The FAQ list is built here because the route needs it for the FAQPage
 * schema and the component needs it to render. check_launch.py fails any
 * marked-up answer that is not visible, so one source for both is the
 * only safe arrangement.
 */

/** Six questions: coverage, local, tier, tracking, then the two about the deal. */
export function buildFaqs(market: Market, track: TrackId, parent?: StateMarket): Faq[] {
  const where = parent ? `${market.name}, ${parent.name}` : market.name;
  const areas = market.areas?.length
    ? `${market.areas.slice(0, -1).join(", ")} and ${market.areas[market.areas.length - 1]}`
    : null;
  const coverage: Faq = {
    q: `Do you work with clinics in ${market.name}?`,
    a: parent
      ? `Yes. ${areas ? `${areas}, and anywhere else people will realistically drive from. ` : ""}The work is remote, so the question that matters is not where I sit but how far your patients will travel, and the targeting and the pages get built around that rather than around a city limit.`
      : `Yes, anywhere in ${market.name}.${areas ? ` ${areas} all have pages of their own, and the rest of the state is covered from here.` : ""} The work is remote and runs on ${market.name === "Hawaii" || market.name === "Alaska" ? "your" : "US"} business hours, so you hear back within one business day from me rather than from an account manager.`,
  };

  /* No tracking question here: it would repeat the compliance block
     verbatim, which is 130 shared words twice on the same page and was
     pushing every city pair toward the duplicate-content limit. */
  return [coverage, ...market.localFaqs[track], tierFaqs[market.tier][track], ...tracks[track].baseFaqs];
}

/** Under 160 characters, which check_launch.py enforces as a hard failure. */
export function buildDescription(market: Market, track: TrackId): string {
  const head =
    track === "meta-ads"
      ? `Meta Ads for medspas in ${market.name}.`
      : `SEO and AI search for medspas in ${market.name}.`;
  const full = `${head} ${market.metaClaim}`;
  return full.length <= 160 ? full : head + " " + market.metaClaim.slice(0, 158 - head.length).trimEnd();
}

/** The brief's exact H1 formula. Deliberately formulaic: it matches the search. */
export function buildH1(market: Market, track: TrackId): string {
  const service = track === "meta-ads" ? "Meta Ads" : "SEO and AI search";
  return `I help medspas and aesthetic clinics in ${market.name} get more booked treatments with ${service}`;
}

/** 50 chars or so, because Base appends " | Arshad Hossain". */
export function buildTitle(market: Market, track: TrackId): string {
  return track === "meta-ads" ? `Medspa Meta Ads in ${market.name}` : `Medspa SEO in ${market.name}`;
}
