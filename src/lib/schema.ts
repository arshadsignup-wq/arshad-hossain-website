/**
 * JSON-LD helpers (brief 12).
 *
 * Base.astro always emits Person and WebSite. These build the page-level
 * nodes on top, so a page never hand-writes a schema object and the
 * shapes can't drift between pages.
 *
 * RULE: a FAQPage must only describe questions that are actually visible
 * on the page. Marking up answers the reader can't see is the structured
 * data equivalent of cloaking, and Google treats it as such.
 */

export interface Faq {
  q: string;
  a: string;
}

export function faqPage(faqs: Faq[], url: string) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbs(site: string, trail: [string, string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site },
      ...trail.map(([name, item], i) => ({
        "@type": "ListItem",
        position: i + 2,
        name,
        item,
      })),
    ],
  };
}

export function service(opts: {
  name: string;
  description: string;
  url: string;
  site: string;
  /**
   * Where the service is offered, for the location pages. A string or a
   * Place node.
   *
   * Deliberately NOT a LocalBusiness or ProfessionalService node. Those
   * assert a place of business, and Arshad has no premises in the UAE or
   * the US. `Service` with `areaServed` says the true thing: the work is
   * sold into that market, from outside it. Do not "upgrade" this to
   * ProfessionalService for rich results.
   */
  areaServed?: string | Record<string, unknown>;
}) {
  return {
    "@type": "Service",
    "@id": `${opts.url}#service`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    provider: { "@id": `${opts.site}#arshad` },
    areaServed: opts.areaServed ?? "Worldwide",
  };
}

/** An administrative area, for a location page's `areaServed`. */
export function place(name: string, country: string, within?: string) {
  return {
    "@type": "AdministrativeArea",
    name,
    ...(within ? { containedInPlace: { "@type": "AdministrativeArea", name: within } } : {}),
    address: { "@type": "PostalAddress", addressCountry: country },
  };
}

/**
 * Dataset for the benchmark pages. These exist to be cited, including by
 * AI assistants, so the licence and the provenance are part of the markup
 * rather than only part of the prose.
 */
export function dataset(opts: {
  name: string;
  description: string;
  url: string;
  site: string;
  /** ISO date the figures were last reviewed. */
  modified: string;
  keywords: string[];
}) {
  return {
    "@type": "Dataset",
    "@id": `${opts.url}#dataset`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    license: "https://creativecommons.org/licenses/by/4.0/",
    creator: { "@id": `${opts.site}#arshad` },
    dateModified: opts.modified,
    keywords: opts.keywords,
    isAccessibleForFree: true,
    inLanguage: "en",
  };
}
