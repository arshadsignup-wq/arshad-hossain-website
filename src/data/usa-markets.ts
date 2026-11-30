import type { StateMarket } from "./usa-locations";
import { southwest } from "./markets/southwest";
import { west } from "./markets/west";
import { southeast } from "./markets/southeast";
import { northeast } from "./markets/northeast";
import { midwest } from "./markets/midwest";

/**
 * The states that have pages, in region order. ALL_STATES in
 * usa-locations.ts is the full fifty for the hub listing; this is the
 * subset with content behind it.
 *
 * A state belongs here when there is real search demand or a real client
 * in it AND a market read that could be defended to an owner who lives
 * there. Adding a slug without the content is how a site ends up with
 * four hundred pages nobody can rank.
 */
export const states: StateMarket[] = [
  ...northeast,
  ...southeast,
  ...midwest,
  ...southwest,
  ...west,
];

export const statesBySlug = new Map(states.map((s) => [s.slug, s]));

/** Every state page, for getStaticPaths. */
export const statePaths = states.flatMap((s) =>
  (["meta-ads", "seo"] as const).map((track) => ({ state: s, track })),
);

/** Every city page, for getStaticPaths. */
export const cityPaths = states.flatMap((s) =>
  s.cities.flatMap((c) => (["meta-ads", "seo"] as const).map((track) => ({ state: s, city: c, track }))),
);
