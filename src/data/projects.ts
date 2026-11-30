/**
 * Side projects. Not client work, and deliberately kept separate from
 * /cases/ because there are no client metrics behind them.
 *
 * These five pages (hub + four details) are `noindex, follow` on the old
 * site and stay that way: 133-190 words each against a 489-word median,
 * and no commercial intent. They exist for a human who wants to see what
 * he builds, and they stay in the footer. They are also excluded from the
 * sitemap - brief 16 requires those two facts to agree.
 *
 * Copy carried over from the crawl verbatim in substance (rule 2).
 */

export interface Project {
  slug: string;
  name: string;
  /** Bangla or secondary script form, shown after the name. */
  nameAlt?: string;
  kicker: string;
  /** One line for the hub card. */
  summary: string;
  /** The live deployment. */
  url: string;
  /** Heading for the first prose section - "What it is" vs "Why I built this". */
  openingHeading: string;
  opening: string;
  /** Second section, present on three of the four. */
  whatItDoes?: string;
  features: string[];
  stack: string;
}

export const projects: Project[] = [
  {
    slug: "daag",
    name: "Daag",
    nameAlt: "দাগ",
    kicker: "Civic accountability archive",
    summary:
      "Built with my brother. A platform documenting misogynistic online commentary in Bangladesh, with evidence submission, moderation and profile search.",
    url: "https://www.daag-bd.com/",
    openingHeading: "What it is",
    opening:
      "Built with my brother. Daag is a crowdsourced platform for documenting misogynistic online commentary in Bangladesh. The idea came from seeing harmful posts go unchecked on social media. The platform lets users submit evidence (screenshots, links, usernames), which goes through a moderation system before being published to a searchable archive. It includes profile search, analytics dashboards, and a full moderation console for reviewing submissions. The name “Daag” means “stain” in Bangla, because these words leave a mark.",
    features: [
      "Evidence submission with screenshot uploads, links, and usernames",
      "Moderation queue with approval and rejection workflows",
      "Searchable archive of documented incidents",
      "Profile search to look up repeat offenders",
      "Analytics dashboard for tracking submission trends",
      "Full moderation console for admin reviewers",
    ],
    stack: "HTML/CSS/JS · Supabase-ready · Deployed on Netlify",
  },
  {
    slug: "ismybabyalright",
    name: "Is My Baby Alright?",
    kicker: "Parenting companion app",
    summary:
      "Couldn't find a tool that answered 2am panic questions after becoming a father, so I built one. Milestone tracking, symptom triage, sleep logs, growth charts.",
    url: "https://ismybabyalright.com/",
    openingHeading: "Why I built this",
    opening:
      "After becoming a father, I couldn't find a single app that actually helped with the 2am panic moments. Is the baby's temperature too high? Is this rash normal? Should I go to the ER? I built this app to answer those questions.",
    whatItDoes:
      "It includes developmental milestone tracking by age, a symptom triage wizard that helps you decide whether to wait or call a doctor, sleep and feeding logs, growth charts, vaccine schedules, and even a mental health screener for new parents (EPDS). It also has a caregiver handoff feature so you can share care instructions when someone else watches your baby.",
    features: [
      "Developmental milestone tracking organised by age",
      "Symptom triage wizard for quick decision-making",
      "Sleep and feeding logs",
      "Growth charts to track weight, height, and head circumference",
      "Vaccine schedule tracker",
      "EPDS mental health screener for new parents",
      "Caregiver handoff notes for babysitters and family",
    ],
    stack: "Next.js · TypeScript · React",
  },
  {
    slug: "quillbill",
    name: "QuillBill",
    kicker: "Invoice & proposal generator",
    summary:
      "Needed a good invoice tool. Couldn't find one that wasn't bloated or paywalled. 15 templates, PDF export, sharable links. No account required.",
    url: "https://quill-bill.com/",
    openingHeading: "Why I built this",
    opening:
      "I needed a good invoicing tool but everything I tried was either too bloated, too expensive, or required creating an account. So I built QuillBill.",
    whatItDoes:
      "It has 15+ professional invoice templates, real-time preview as you type, PDF export, and shareable links. You can set up multi-currency billing and the whole thing works without any login or account. Just open, create, and send.",
    features: [
      "15+ professional invoice templates",
      "Real-time preview as you type",
      "PDF export with one click",
      "Shareable invoice links",
      "Multi-currency billing support",
      "No account or login required",
    ],
    stack: "React · TypeScript · Vite",
  },
  {
    slug: "prompt-black-magic",
    name: "Prompt Black Magic",
    kicker: "AI prompt library",
    summary:
      "100+ curated prompts for Google Ads, SEO, social media and productivity. Search, filter, one-click copy. Built for marketers who actually use AI daily.",
    url: "https://promptblackmagic.com/",
    openingHeading: "Why I built this",
    opening:
      "As a marketer who uses AI tools daily, I was copy-pasting the same prompts over and over from scattered notes. So I built a single library with 100+ curated prompts organised by category.",
    whatItDoes:
      "It covers Google Ads, SEO, social media, email marketing, and general productivity. You can search, filter by category, and copy any prompt with one click. The whole site is static, fast, and SEO-optimised so other marketers can find it too.",
    features: [
      "100+ curated prompts across multiple marketing categories",
      "Google Ads, SEO, social media, and email marketing prompts",
      "General productivity prompts for everyday tasks",
      "Search and filter by category",
      "One-click copy for any prompt",
      "Static site with fast load times",
      "SEO-optimised so other marketers can discover it",
    ],
    stack: "Vanilla JS · Static site · SEO-optimised",
  },
];
