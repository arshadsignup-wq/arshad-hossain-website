import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * A Receipt: one result, with everything needed to verify it (brief 7.6).
 *
 * This schema is the mechanism behind the whole brand concept. A number on
 * this site cannot exist without its source, its date range and its sample
 * size, because the type system will not let it. If a value is genuinely not
 * known yet, it goes in as a `[TODO: ...]` string so it renders visibly in
 * development and shows up in TODO-ARSHAD.md - it never silently disappears.
 */
const receipt = z.object({
  /** Mono label above the number, e.g. "Cost per lead - Meta Ads". */
  label: z.string(),
  /** The starting value. Rendered struck through in --before. Optional: some results have no "before". */
  before: z.string().optional(),
  /** The result. Rendered with the marker highlight. */
  after: z.string(),
  /** One line of context under the numbers, e.g. "-95% on the winning campaign (not blended)". */
  delta: z.string().optional(),

  /* ---- The part that makes it a receipt rather than a claim ---- */

  /** Where the figure was read from: "Meta Ads Manager", "Google Search Console", "GA4". */
  source: z.string(),
  /** The period the figure covers. Mandatory - a number without a date range is not verifiable. */
  dateRange: z.string(),
  /** What the number rests on: "35 campaigns tested", "27 leads", "262 pages". */
  sampleSize: z.string(),
  /** Total spend behind the result, where it applies. */
  spend: z.string().optional(),

  /** The exhibit. Relative to src/assets/. Without one, the card shows "Receipt coming soon" (brief 16). */
  screenshot: z.string().optional(),
  beforeScreenshot: z.string().optional(),
  afterScreenshot: z.string().optional(),
  /** Alt text describing the DATA shown, not just "screenshot" (brief 13.5). */
  screenshotAlt: z.string().optional(),

  /**
   * "What this doesn't show." Shown inside the drawer (brief 7.6).
   * This is the field that earns the site its credibility - keep filling it in.
   */
  caveat: z.string().optional(),
});

/**
 * A Decision: the reasoning behind one call, made visible.
 *
 * The Receipt proves WHAT happened. This proves he knew WHY he was doing it
 * before it happened. Every agency publishes results; almost none publish the
 * alternatives they rejected and the reason. `ruledOut` is the field that does
 * the work - anyone can justify the thing they chose after it worked.
 *
 * These are never invented. Each one is Arshad's own documented reasoning,
 * lifted from the case page he already wrote.
 */
const decision = z.object({
  /** What the decision was about: "Objective", "Timing", "Creative", "Audience". */
  dimension: z.string(),
  /** The call, stated plainly: "Messaging, not website conversions". */
  call: z.string(),
  /** Why this was right for THIS market and THIS moment. */
  why: z.string(),
  /** What was considered and rejected, and the reason. The honest part. */
  ruledOut: z
    .array(z.object({ option: z.string(), because: z.string() }))
    .default([]),
  /** The concrete execution that followed from the call. */
  did: z.array(z.string()).default([]),
  /** What the decision produced. Ties the thinking back to a Receipt. */
  outcome: z.string().optional(),
  /** Where the reasoning turned out to be limited or conditional. */
  caveat: z.string().optional(),
});

const cases = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/cases" }),
  schema: z.object({
    /** Display title, outcome-led, with the number (brief 10.5). */
    title: z.string(),
    /** <=60 char <title>; <=155 char meta description (brief 10). */
    /* 43, not 60: Base.astro appends " | Arshad Hossain" (17 chars),
       so 43 is what keeps the rendered <title> inside 60. */
    seoTitle: z.string().max(43).optional(),
    /** Set when a case study is edited. Feeds Article dateModified.
        Left unset until a real date exists: see TODO-ARSHAD.md item 1. */
    updatedDate: z.coerce.date().optional(),
    description: z.string().max(155),

    client: z.string(),
    /** True for the two clients anonymous at their request. Never show a logo for these. */
    anonymous: z.boolean().default(false),
    industry: z.string(),
    /** Which lane page this case belongs to (brief 2.8). */
    lane: z.enum(["clinics", "home-services", "ecommerce", "halal", "none"]).default("none"),
    market: z.string(),
    services: z.array(z.enum(["meta-ads", "messenger-ads", "seo"])).min(1),

    period: z.object({
      start: z.string(),
      end: z.string().optional(),
      status: z.enum(["completed", "running"]),
    }),
    /** Total budget or spend across the engagement. */
    spend: z.string().optional(),

    /** The one number this case is known for. Drives the card and the H1. */
    headlineMetric: z.string(),
    /**
     * One exact sentence Arshad can paste into an email or proposal
     * (brief 10.5). Also used in llms.txt.
     */
    oneLiner: z.string(),

    /**
     * Project done free of charge. Renders a disclosure under the fact sheet
     * and beside any testimonial from that client - required in the US (brief 10.5).
     */
    freeWork: z.boolean().default(false),

    receipts: z.array(receipt).min(1),

    /**
     * The reasoning behind the work. Optional only because the 8 cases not yet
     * migrated have not been mined for it; every case should end up with 2-4.
     */
    decisions: z.array(decision).default([]),

    /**
     * The transferable lesson. Not "we got a good result" but "here is what
     * this result does and does not prove" - the thing a reader can take to
     * their own account. Rendered above the numbers, not below them.
     */
    lesson: z
      .object({
        headline: z.string(),
        body: z.string(),
      })
      .optional(),

    /** Case numbering is a global sequence shared with the homepage subset. */
    caseNumber: z.string(),

    testimonialRef: z.string().optional(),
    relatedBenchmark: z.string().optional(),
    relatedPosts: z.array(z.string()).default([]),

    /** Display order on /cases/. Lower first. */
    order: z.number().default(99),
    draft: z.boolean().default(false),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    /* 43, not 60: Base.astro appends " | Arshad Hossain" (17 chars),
       so 43 is what keeps the rendered <title> inside 60. */
    seoTitle: z.string().max(43).optional(),
    description: z.string().max(155),
    category: z.enum(["Meta Ads", "Messenger", "SEO", "Strategy"]),
    publishedDate: z.coerce.date(),
    /** Set whenever a post is edited. Feeds BlogPosting dateModified (brief 12). */
    updatedDate: z.coerce.date().optional(),
    /** 3-5 bullets at the top, for skimmers and AI answers (brief 10.7). */
    keyTakeaways: z.array(z.string()).min(3).max(5).optional(),
    relatedCase: z.string().optional(),
    relatedService: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: "**/*.json", base: "./src/content/testimonials" }),
  /**
   * Brief 6.5: the quotes are used EXACTLY as the client wrote them, never
   * edited. Every identity field beyond the name is optional so these can be
   * upgraded to full names, photos and LinkedIn URLs later without any code
   * change (brief 2.5).
   */
  schema: z.object({
    quote: z.string(),
    name: z.string(),
    role: z.string(),
    company: z.string(),
    location: z.string().optional(),
    fullName: z.string().optional(),
    photo: z.string().optional(),
    linkedin: z.string().url().optional(),
    /** Slug of the matching case study, so every testimonial links to its proof. */
    caseRef: z.string().optional(),
    /** Disclosure: this client's project was done free of charge. */
    freeWork: z.boolean().default(false),
  }),
});

export const collections = { cases, posts, testimonials };
