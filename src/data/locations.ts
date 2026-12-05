/**
 * THE LOCATION PAGES. One record per market, two service tracks each.
 *
 * WHY THIS SHAPE, AND THE RULE THAT PRODUCED IT
 *
 * The brief for this build asked for all 7 emirates plus 45 districts
 * across both tracks: about 104 pages. Arshad chose the ~20 page version
 * on 30 Nov 2026 instead, and the reason is in his own earlier decision
 * (recorded 10 Aug 2026): no city pages for places he has no premises in,
 * because they read as doorway pages.
 *
 * So the districts are still here. They are named inside their emirate's
 * page, in `areas`, where they can earn long-tail relevance without
 * producing fifty near-identical URLs. Do not promote one to its own page
 * unless there is a real client or real demand behind it, and if you do,
 * give it genuinely different copy or it should not exist.
 *
 * WHAT MAY GO IN HERE (rule 1 still applies, and applies hardest here)
 *
 * No UAE client figures are published anywhere, because none are
 * documented yet. `facts.countries` names the UAE among the countries
 * reached and that is the extent of it. So:
 *
 *   - NO cost per lead, CPM or conversion figures for any UAE market.
 *     Not even "typically". The published benchmarks are US/Canada and
 *     Bangladesh, and the pages say so where the reader would assume
 *     otherwise.
 *   - NO borrowed industry statistics. The original brief wanted
 *     "97% read reviews" and "45% use AI" from a 2026 BrightLocal study.
 *     Arshad's call, 30 Nov 2026: leave them out. `competitorChecks`
 *     replaces them with things the reader can verify in ten minutes.
 *   - NO invented clinic counts, district demographics or market sizes.
 *
 * `marketRead`, `pains` and `funnelNote` are market reasoning, not data:
 * how buying works in a place, which channel enquiries arrive through,
 * what an owner there says first. That is judgement Arshad is qualified
 * to offer and it carries no number that could be wrong.
 *
 * REGULATORS are named because a clinic owner's first question about any
 * advertising is whether it is allowed. The jurisdictions are factual:
 * DHA in Dubai, DoH in Abu Dhabi, MOHAP in the Northern Emirates. The
 * copy deliberately stops at "your approved wording comes first" and does
 * not quote a rule, a fee or a turnaround time, because those change and
 * none of them is ours to state.
 */

export type TrackId = "meta-ads" | "seo";

export interface Faq {
  q: string;
  a: string;
}

/** An owner's own words, and what it usually turns out to be. */
export interface Pain {
  q: string;
  a: Record<TrackId, string>;
}

export interface Location {
  slug: string;
  /** As it should read in a sentence. */
  name: string;
  kind: "emirate" | "city";
  /** The emirate it sits inside, when that is not itself. */
  within?: string;
  country: "AE";
  regulator: { short: string; long: string };
  /** Named in copy, deliberately not given their own URLs. See the header. */
  areas: string[];
  /** Two or three sentences. The honest read of this market. */
  marketRead: string;
  pains: Pain[];
  /** Things the reader can check themselves, in place of borrowed statistics. */
  competitorChecks: string[];
  /** Why enquiries arrive the way they do here. */
  funnelNote: string;
  /** The one thing this page says that a generic page would not. */
  straightTalk: string;
  /** Three things I would do here first, per track. The most persuasive
      thing on a landing page is a specific plan, so this is the section
      that must never become generic. */
  firstMoves: Record<TrackId, string[]>;
  hero: Record<TrackId, { title: string; description: string; h1: string; lede: string }>;
  faqs: Record<TrackId, Faq[]>;
}

/* ------------------------------------------------------------------ tracks */

export const tracks = {
  "meta-ads": {
    id: "meta-ads" as TrackId,
    label: "Meta Ads",
    nav: "Meta Ads",
    servicePage: "/services/meta-ads-management/",
    otherLabel: "SEO and AI search",
    eyebrow: "Meta Ads",
    /** Section 4, first column: what happens in week one. */
    quickWins: [
      "Tracking checked end to end, with one test enquiry followed into Ads Manager.",
      "Every campaign read by ad set: what an enquiry costs you now, and what to switch off today.",
      "The three changes worth making first, written down, in the order I would make them.",
    ],
    ongoing: [
      "Creative tested in stages: offer, then format, then audience.",
      "Lead forms and click-to-WhatsApp tested against each other.",
      "One monthly report in plain language, weak months included.",
    ],
    caseSlug: "before-after-wellness",
    caseIntro:
      "A Coral Gables medspa with no conversion tracking at handover: 160 leads at $9.74, and an audience two decades older than the positioning assumed.",
    baseFaqs: [
      {
        q: "Do you need access to my ad account?",
        a: "Partner access through your Business Manager, which you grant and revoke in a click. The account, the Pixel and the data stay in your name, and you never hand over a login.",
      },
      {
        q: "Is there a contract?",
        a: "No. Month to month, a fixed fee agreed before I start, and your spend goes straight to Meta from your own account. My fee does not grow when your budget does.",
      },
      {
        q: "What if Meta Ads are not the right answer for us?",
        a: "The audit will say so. I would rather send you to fix your front desk or your website than take a fee for running ads at a problem they cannot solve.",
      },
    ] satisfies Faq[],
  },
  seo: {
    id: "seo" as TrackId,
    label: "SEO and AI search",
    nav: "SEO",
    servicePage: "/services/seo/",
    otherLabel: "Meta Ads",
    eyebrow: "SEO and AI search",
    quickWins: [
      "Your Google Business Profile audited, down to whether your treatments are listed at all.",
      "A crawl for the technical faults that stop pages being indexed, ranked by what they cost you.",
      "The three fixes worth making first, written down, with what each is likely to be worth.",
    ],
    ongoing: [
      "A real page for each treatment you sell, written to be read.",
      "Google Business Profile worked weekly: posts, photos, questions, reviews.",
      "Arabic and English where both matter, with hreflang set correctly.",
    ],
    caseSlug: "alami-clinic",
    caseIntro:
      "A Singapore medical clinic that went from no organic traffic to page one in three months. Not a medspa and not the UAE, but the closest documented clinic SEO result I have.",
    baseFaqs: [
      {
        q: "How long does SEO take?",
        a: "Technical fixes show up in weeks. Rankings that bring bookings took three months on the clinic case published here, from a standing start. Anyone promising faster is guessing.",
      },
      {
        q: "Do I need a new website?",
        a: "Usually not. Most clinic sites rank badly for reasons unrelated to how they look: no page for the treatment, no indexable text, a profile nobody has touched in a year.",
      },
      {
        q: "Who writes the pages?",
        a: "I do, and you approve every word before it goes live. I will not publish a claim about a treatment you cannot stand behind.",
      },
    ] satisfies Faq[],
  },
} as const;

/* --------------------------------------------------------------- UAE */

const DHA = { short: "DHA", long: "Dubai Health Authority" };
const DOH = { short: "DoH", long: "Department of Health Abu Dhabi" };
const MOHAP = { short: "MOHAP", long: "Ministry of Health and Prevention" };

export const uaeLocations: Location[] = [
  {
    slug: "dubai",
    name: "Dubai",
    kind: "emirate",
    country: "AE",
    regulator: DHA,
    areas: [
      "Dubai Marina",
      "Jumeirah",
      "Downtown Dubai",
      "Business Bay",
      "Al Barsha",
      "Deira",
      "Jumeirah Lake Towers",
      "Mirdif",
      "Al Quoz",
      "Dubai Silicon Oasis",
      "Jebel Ali",
      "Hatta",
    ],
    marketRead:
      "Dubai is the most crowded aesthetics market in the Gulf. Drive Jumeirah or Al Wasl Road and you pass clinic after clinic, most of them advertising the same injectables, the same skin boosters and the same seasonal package. The practical effect is that attention here is the most expensive in the country, and the clinic that wins a patient is usually not the one with the biggest budget. It is the one whose offer is clearest and whose front desk replies first.",
    pains: [
      {
        q: "Our cost per enquiry climbs every month and the bookings stay flat.",
        a: {
          "meta-ads":
            "Nearly always creative fatigue in a crowded auction: frequency rising while click-through falls. It looks like an audience problem and it is usually a creative one.",
          seo: "Paid attention gets dearer here every quarter, which is exactly the argument for owning the organic result. Enquiries from a treatment page do not stop the day you pause the campaign.",
        },
      },
      {
        q: "We get price shoppers, not patients.",
        a: {
          "meta-ads":
            "A discount-led ad buys discount-led enquiries. Qualifying in the ad itself, and on the form, changes who bothers to fill it in.",
          seo: "Someone searching for a treatment by name is further down the decision than someone who just saw an offer. Those are the pages worth ranking, and most clinic sites do not have them.",
        },
      },
      {
        q: "We only show up for our own clinic name.",
        a: {
          "meta-ads":
            "Branded demand is the cheapest thing you own, and it caps out. Ads are how you get in front of people who do not know you exist yet.",
          seo: "The usual cause is a site with one services page instead of a page per treatment, and a Google Business Profile nobody has updated. Both are fixable inside a quarter.",
        },
      },
    ],
    competitorChecks: [
      "Search your main treatment plus Dubai in a private window. Note who is in the map pack, how many reviews they have, and when the most recent one was left.",
      "Open the Meta Ad Library, search the three clinics nearest you, and read what they are running right now. It is public, and most owners have never looked.",
      "Check whether their site has a separate page for each treatment, or one services page listing everything.",
      "See whether they answer in Arabic as well as English, on the site and in their review replies.",
    ],
    funnelNote:
      "Most Dubai enquiries want to ask a question before they commit to a time, and they want to do it on WhatsApp rather than in a form. That is worth testing as the primary conversion rather than treating it as the fallback.",
    straightTalk:
      "If you are within five minutes of three clinics running the same offer, no amount of bidding fixes that. The work is making your offer different enough to be worth choosing, then being quick enough to answer.",
    firstMoves: {
      "meta-ads": [
        "Pull your three nearest competitors out of the Meta Ad Library and find the offer none of them is making. Matching theirs is how you end up competing on price.",
        "Rebuild the account around one qualified objective, with the budget behind the treatment that has the clearest offer rather than spread across five of them.",
        "Test a click-to-WhatsApp route against your lead form, because in Dubai the enquiry that converts usually starts as a question rather than a form fill.",
      ],
      seo: [
        "Build a real page for each treatment you sell. In a market this crowded one services page listing everything cannot rank for any of it.",
        "Finish the Google Business Profile properly: every treatment listed as a service, recent photos, and a reply on every review. That is what decides the map pack.",
        "Settle the Arabic question deliberately rather than by default, and if the answer is yes, build real pages with hreflang rather than a translation widget.",
      ],
    },
    hero: {
      "meta-ads": {
        title: "Meta Ads for Medspas in Dubai",
        description:
          "Facebook and Instagram campaigns for Dubai medspas and aesthetic clinics. Tracking verified before budget moves, and your approved DHA wording comes first.",
        h1: "I help medspas and aesthetic clinics in Dubai book more consultations from Meta Ads",
        lede: "Dubai has the most expensive attention in the country and the most clinics bidding for it. I fix the tracking first, then test the offer rather than the bid, and tell you honestly when the answer is not more spend.",
      },
      seo: {
        title: "Medspa SEO in Dubai",
        description:
          "SEO and AI search for Dubai medspas and clinics: treatment pages, Google Business Profile, Arabic and English done properly, and AI answer visibility.",
        h1: "I help medspas and aesthetic clinics in Dubai get found on Google and in AI answers",
        lede: "Ranking in Dubai is not about more keywords. It is about having a real page for each treatment you sell, a Google Business Profile that is actually worked, and being the clinic an AI assistant names when nobody clicks a result.",
      },
    },
    faqs: {
      "meta-ads": [
        {
          q: "Do you work with clinics across Dubai, or only in certain areas?",
          a: "Anywhere in the emirate. In practice the targeting is built around how far a patient will realistically travel for your treatment, which is a different radius in Jumeirah than it is in Mirdif or Jebel Ali, and a different one again for a first consultation than for a repeat visit.",
        },
        {
          q: "What about DHA rules on advertising a clinic?",
          a: "Health advertising in Dubai is permit based: your marketing material clears the Dubai Health Authority before it runs. I build campaigns inside the wording your licence already allows, so send me what was approved before I write an ad. Your licensing consultant signs off the claim; my job is to make sure the campaign does not need one it cannot make. Meta has its own restrictions on before and after imagery and personal health attributes on top of that, which is the most common reason aesthetic accounts get rejected.",
        },
      ],
      seo: [
        {
          q: "Should our pages be in Arabic as well as English?",
          a: "If you serve both audiences, yes, and done properly rather than machine translated with a language switcher bolted on. That means a real page per language with hreflang set correctly, so Google serves the right one and the two do not compete with each other.",
        },
        {
          q: "Is a Dubai clinic better off in the map pack or in the normal results?",
          a: "The map pack, first. For a treatment someone is willing to travel for, the three local results above the normal listings take most of the clicks, and your Google Business Profile decides whether you are in them. The treatment pages then do the work of convincing the person who clicks.",
        },
      ],
    },
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    kind: "emirate",
    country: "AE",
    regulator: DOH,
    areas: [
      "Khalifa City",
      "Al Reem Island",
      "Yas Island",
      "Mussafah",
      "Madinat Zayed",
      "Ruwais",
      "Ghayathi",
      "Liwa",
    ],
    marketRead:
      "Abu Dhabi buys more slowly than Dubai and more on reference. A large share of the population is in government or corporate employment, the Emirati share is higher, and a recommendation from family or a colleague still outruns an advert. Clinics cluster around Khalifa City, Reem Island and Yas rather than along one strip, so the same treatment can have a completely different competitive picture ten minutes away.",
    pains: [
      {
        q: "People enquire, then go quiet for weeks.",
        a: {
          "meta-ads":
            "A longer consideration window is normal here. It means the follow-up sequence matters more than the first ad, and that a lead who replies in week three is not a failed lead.",
          seo: "This is what organic is good at. Someone researching for a month will search the treatment four or five times, and the clinic whose page answers the question is the one they remember.",
        },
      },
      {
        q: "Our best patients come by word of mouth, so why advertise at all?",
        a: {
          "meta-ads":
            "Because referral volume is capped by how many people already know you. Ads are how a recommendation reaches someone who was not in the room when it was made.",
          seo: "A referral almost always ends in a search for your name. If what they find is a thin page and three old reviews, the recommendation leaks there.",
        },
      },
      {
        q: "We are not sure our Arabic speaking patients see us at all.",
        a: {
          "meta-ads":
            "Usually a creative problem rather than a targeting one. The same offer needs to be written in Arabic by someone who speaks it, not translated after the fact.",
          seo: "If you have no Arabic pages, you are invisible for Arabic searches no matter how well the English version ranks. In Abu Dhabi that is a bigger share of the market than most clinics assume.",
        },
      },
    ],
    competitorChecks: [
      "Search your treatment plus Abu Dhabi, then again plus Khalifa City or Yas, and notice how much the map pack changes between them.",
      "Count the reviews on the three clinics nearest you and check how recent they are. Recency carries more weight than total.",
      "Look up those clinics in the Meta Ad Library and see whether they are running Arabic creative, English, or both.",
      "Check whether their enquiry path is a form, a phone number or WhatsApp, and how long each takes to answer.",
    ],
    funnelNote:
      "Phone calls still convert well in Abu Dhabi, more so than in Dubai, and WhatsApp sits between the two. Worth running call and message objectives against a lead form rather than assuming the form wins.",
    straightTalk:
      "If most of your bookings arrive by referral, the first job is not advertising. It is making sure the search for your clinic name lands on something that closes, because every referral ends there.",
    firstMoves: {
      "meta-ads": [
        "Set up the follow-up before the ads go live. With a three week consideration window, what happens after the enquiry matters more than the first impression.",
        "Split Arabic and English into their own ad sets with creative written in each language, rather than running one as a translated duplicate of the other.",
        "Test calls and WhatsApp against a lead form. The phone still converts better here than in Dubai and most accounts have never checked.",
      ],
      seo: [
        "Give every branch its own page and its own Google Business Profile. One contact page listing three addresses ranks for none of them.",
        "Build the Arabic side properly. The Arabic speaking share of this market is larger than most clinics assume and an English only site answers none of it.",
        "Target the searches a referral actually produces: your clinic name, your practitioners by name, and the treatment plus the district they live in.",
      ],
    },
    hero: {
      "meta-ads": {
        title: "Meta Ads for Medspas in Abu Dhabi",
        description:
          "Facebook and Instagram campaigns for Abu Dhabi medspas and clinics. Tracking verified first, Arabic and English creative, DoH wording respected.",
        h1: "I help medspas and aesthetic clinics in Abu Dhabi book more consultations from Meta Ads",
        lede: "Abu Dhabi buys on reference and takes its time. That changes what the ads have to do: earn a first conversation, then stay useful while someone thinks it over for three weeks.",
      },
      seo: {
        title: "Medspa SEO in Abu Dhabi",
        description:
          "SEO and AI search for Abu Dhabi medspas and aesthetic clinics: treatment pages, Arabic and English, Google Business Profile and AI answer visibility.",
        h1: "I help medspas and aesthetic clinics in Abu Dhabi get found on Google and in AI answers",
        lede: "A referral in Abu Dhabi ends in a search for your name, and a long consideration means four or five searches before anyone books. Both are won with real treatment pages and a profile that looks alive.",
      },
    },
    faqs: {
      "meta-ads": [
        {
          q: "Do you cover Al Ain and the Western Region as well?",
          a: "Al Ain has its own page, because it is a genuinely different market rather than a suburb. Madinat Zayed, Ruwais, Ghayathi and Liwa are usually best served as part of an Abu Dhabi campaign with the radius widened, not as separate campaigns, because the audience is too small to optimise on its own.",
        },
        {
          q: "What does DoH expect from clinic advertising in Abu Dhabi?",
          a: "Advertising by a licensed health facility in Abu Dhabi goes through the Department of Health, so the approved wording comes before the campaign rather than after it. Send me what has been cleared and I build inside it. Meta then applies its own rules on before and after imagery and health claims, which catch most aesthetic accounts at least once.",
        },
      ],
      seo: [
        {
          q: "Is Arabic content worth it for an Abu Dhabi clinic?",
          a: "More so here than in Dubai. The Emirati and Arabic speaking share of the market is higher, and a treatment searched in Arabic will not find an English only page. Done properly it is a real page per language with hreflang, not a translation widget.",
        },
        {
          q: "We have one site for three Abu Dhabi branches. Is that a problem?",
          a: "Not in itself, as long as each branch has its own page with its own address, hours and embedded map, and its own Google Business Profile. The common mistake is one contact page listing three addresses, which gives Google nothing to rank for any of them.",
        },
      ],
    },
  },
  {
    slug: "al-ain",
    name: "Al Ain",
    kind: "city",
    within: "Abu Dhabi",
    country: "AE",
    regulator: DOH,
    areas: ["Al Jimi", "Al Mutaredh", "Al Towayya", "Al Muwaiji", "Zakher", "Al Yahar"],
    marketRead:
      "Al Ain is inland, Emirati majority and family centred, and it behaves far more like a large town than like coastal Abu Dhabi. There are fewer clinics, reputation travels faster, and a bad experience is known about quickly. Arabic matters more here than almost anywhere else in the country, and so does being visibly part of the place rather than a Dubai brand with a branch.",
    pains: [
      {
        q: "Everyone already knows the clinics here. Does marketing even help?",
        a: {
          "meta-ads":
            "It helps for the treatment nobody associates with you yet. Ads are cheapest in a thin auction, and Al Ain is a thin auction compared with Dubai.",
          seo: "Yes, because search is how people check a reputation they have heard about. Fewer competing clinics also means the treatment pages that do exist rank faster.",
        },
      },
      {
        q: "Our patients ring us rather than book online.",
        a: {
          "meta-ads":
            "Then run call and WhatsApp objectives rather than forcing a form, and measure the call. A form you have to persuade people to use is a tax on your own campaign.",
          seo: "Then the phone number, the hours and the map on your Google Business Profile matter more than the website, and they are the cheapest thing on this list to fix.",
        },
      },
      {
        q: "Half our enquiries come in Arabic and we answer in English.",
        a: {
          "meta-ads":
            "Run the Arabic creative as its own ad set rather than a translated duplicate, and have the reply ready in the same language the ad was written in.",
          seo: "An Arabic treatment page is close to an open goal in Al Ain. Most clinic sites here do not have one, which means the ranking is available.",
        },
      },
    ],
    competitorChecks: [
      "Search your treatment plus Al Ain, in English and then in Arabic. The two results pages are often almost unrelated.",
      "Check the three nearest clinics for an Arabic version of their site. Most will not have one.",
      "Look at how quickly their Google Business Profile questions get answered, and whether anyone replies to reviews.",
      "Check the Meta Ad Library. In a market this size, it is common to find nobody advertising at all.",
    ],
    funnelNote:
      "Calls and WhatsApp carry most enquiries in Al Ain, and a web form is often the least used route. Build for the channel people already use rather than the one that reports most neatly.",
    straightTalk:
      "In a market this size you can genuinely run out of demand. If that happens I will tell you to widen the radius toward Abu Dhabi rather than keep spending into the same small audience.",
    firstMoves: {
      "meta-ads": [
        "Check the size of the addressable audience before anything else. If it cannot support the budget you had in mind, you hear that before you commit it.",
        "Run calls and WhatsApp as the primary objectives rather than forcing a form, because that is how Al Ain already enquires.",
        "Write the Arabic creative first rather than translating the English, and make sure the reply arrives in the language the ad was written in.",
      ],
      seo: [
        "Claim and finish the Google Business Profile, hours and services included. In a market this size that is most of local search on its own.",
        "Publish the Arabic treatment pages. Most clinic sites in Al Ain have none, which means the ranking is sitting there unclaimed.",
        "Build a separate Al Ain page rather than relying on an Abu Dhabi one, because patients search the city they are actually in.",
      ],
    },
    hero: {
      "meta-ads": {
        title: "Meta Ads for Medspas in Al Ain",
        description:
          "Facebook and Instagram campaigns for Al Ain medspas and clinics. Arabic and English creative, calls and WhatsApp measured, no spend into a spent audience.",
        h1: "I help medspas and aesthetic clinics in Al Ain book more consultations from Meta Ads",
        lede: "Al Ain is a smaller, quieter auction than the coast, which makes attention cheaper and the wrong campaign more obvious. The work is matching the channel people already use, which here means calls and WhatsApp.",
      },
      seo: {
        title: "Medspa SEO in Al Ain",
        description:
          "SEO and AI search for Al Ain medspas and clinics: Arabic and English treatment pages, a worked Google Business Profile, and results that get you called.",
        h1: "I help medspas and aesthetic clinics in Al Ain get found on Google and in AI answers",
        lede: "Fewer competing clinics means the treatment pages that exist rank faster, and most sites in Al Ain have no Arabic version at all. That is the opening, and it closes as soon as someone else takes it.",
      },
    },
    faqs: {
      "meta-ads": [
        {
          q: "Is the audience in Al Ain big enough for Meta Ads?",
          a: "For most treatments, yes, as long as the budget matches the size of the audience. Where it is not, the honest answer is to widen the radius toward Abu Dhabi or to put the money into local search instead, and the audit will say which.",
        },
        {
          q: "Can you run ads in Arabic?",
          a: "Yes, as their own ad sets rather than translated copies of the English, and with the reply ready in the same language. A campaign that generates Arabic enquiries nobody can answer quickly is worse than no campaign.",
        },
      ],
      seo: [
        {
          q: "Does Al Ain need different pages from Abu Dhabi city?",
          a: "Yes, if you have a branch here. Patients search the city they are in, and a single Abu Dhabi page will not rank for Al Ain. Separate page, separate Google Business Profile, separate reviews.",
        },
        {
          q: "How much difference does an Arabic page make here?",
          a: "More than anywhere else I would build. Arabic search in Al Ain is a real share of the demand and most clinic sites answer none of it, so the page faces far less competition than its English equivalent.",
        },
      ],
    },
  },
  {
    slug: "sharjah",
    name: "Sharjah",
    kind: "emirate",
    country: "AE",
    regulator: MOHAP,
    areas: [
      "Al Nahda",
      "Al Majaz",
      "Muwaileh",
      "Al Dhaid",
      "Khor Fakkan",
      "Kalba",
      "Dibba Al Hisn",
    ],
    marketRead:
      "Sharjah is a family market and a price-aware one, and a great many residents work in Dubai, which means your patient has already seen Dubai prices and Dubai advertising before they look at you. Advertising norms here are more conservative, enquiries skew toward evenings and weekends, and the clinic that reads as safe and established tends to beat the clinic that reads as fashionable.",
    pains: [
      {
        q: "People ask the price and disappear.",
        a: {
          "meta-ads":
            "They are comparing you with Dubai. The fix is making the comparison explicit in the ad, on your terms, rather than letting the patient run it in a WhatsApp thread you never see.",
          seo: "A treatment page that answers what it costs, what it involves and who it is not for filters the comparison before it becomes an enquiry you have to handle.",
        },
      },
      {
        q: "Our enquiries all come in after nine at night.",
        a: {
          "meta-ads":
            "Normal here, and worth building around: schedule delivery to the hours your team can answer, because an unanswered late enquiry is a cost you already paid for.",
          seo: "Organic does not care what time it is, which is why the page has to do the convincing on its own. That means hours, location, prices and a booking route visible without a phone call.",
        },
      },
      {
        q: "We compete with clinics in Dubai we cannot outspend.",
        a: {
          "meta-ads":
            "Then do not bid against them on the same treatment term. Bid on the thing you are genuinely better placed for, which is usually convenience, language or follow-up care.",
          seo: "This is where local search actually favours you. A Sharjah resident searching a treatment gets Sharjah results, and a Dubai clinic's budget does not change that.",
        },
      },
    ],
    competitorChecks: [
      "Search your treatment plus Sharjah and check whether Dubai clinics are showing up in the normal results. They often are, and the map pack is where you can beat them.",
      "Read the three nearest clinics' reviews for what people complain about. In Sharjah it is usually waiting time and price clarity.",
      "Check what time of day their social posts go out, and whether anyone is replying to comments at that hour.",
      "Look in the Meta Ad Library for whether their creative is in Arabic, English or both.",
    ],
    funnelNote:
      "WhatsApp is the default here and evenings are when it matters, so a campaign that only answers in business hours leaks paid enquiries overnight.",
    straightTalk:
      "You are not going to outspend a Dubai clinic, so the plan should not require it. Local search and a faster reply are the two advantages that are genuinely yours.",
    firstMoves: {
      "meta-ads": [
        "Schedule delivery to the hours your team genuinely answers. An unanswered enquiry at ten at night is a cost you have already paid for.",
        "Make the Dubai comparison yourself, in the ad, on your terms: travel time, follow-up care, and what you include that they charge extra for.",
        "Qualify in the creative so the price conversation happens before the enquiry rather than after it.",
      ],
      seo: [
        "Answer price and process on the treatment page. That question ends most Sharjah enquiries, and answering it early saves your team the same call twice a day.",
        "Work the Google Business Profile hard. Proximity is the one advantage a Dubai clinic's budget cannot buy away from you.",
        "Build pages for the treatments people search with Sharjah attached, because those are the ones they intend to have locally.",
      ],
    },
    hero: {
      "meta-ads": {
        title: "Meta Ads for Medspas in Sharjah",
        description:
          "Facebook and Instagram campaigns for Sharjah medspas. Built for evening enquiries, WhatsApp replies, and competing with Dubai on more than budget.",
        h1: "I help medspas and aesthetic clinics in Sharjah book more consultations from Meta Ads",
        lede: "Your patient has already seen Dubai prices. That is the real problem to solve, and it is solved in the offer and the reply time rather than in the bid.",
      },
      seo: {
        title: "Medspa SEO in Sharjah",
        description:
          "SEO and AI search for Sharjah medspas and clinics: treatment pages that answer price and process, plus local results a Dubai budget cannot buy.",
        h1: "I help medspas and aesthetic clinics in Sharjah get found on Google and in AI answers",
        lede: "Local search is the one place a Sharjah clinic is structurally ahead of a Dubai one. A resident searching here gets results from here, and no amount of budget changes that.",
      },
    },
    faqs: {
      "meta-ads": [
        {
          q: "Does the campaign cover Khor Fakkan, Kalba and the east coast?",
          a: "They can be included, but usually as a widened radius rather than their own campaigns, because splitting a small audience into separate ad sets starves each one of the data it needs to optimise. If an east coast branch justifies its own campaign, the audit will say so.",
        },
        {
          q: "Who regulates clinic advertising in Sharjah?",
          a: "Facilities in Sharjah and the Northern Emirates sit under the Ministry of Health and Prevention, so your approved marketing wording comes from there rather than from DHA or DoH. Send me what has been cleared and the campaign is built inside it. Meta's own limits on before and after imagery and health claims apply on top.",
        },
      ],
      seo: [
        {
          q: "Will we ever outrank Dubai clinics?",
          a: "For a Sharjah search, often yes. Google weights proximity heavily in local results, so a well kept Sharjah profile with real reviews can sit above a far larger Dubai clinic. For a generic nationwide search, no, and that is not the search worth chasing.",
        },
        {
          q: "Should our pages talk about price?",
          a: "In this market, yes. Price is the question that ends most Sharjah enquiries, so answering it on the page costs you the enquiries that were never going to book and saves your team the conversation twice a day.",
        },
      ],
    },
  },
  {
    slug: "ajman",
    name: "Ajman",
    kind: "emirate",
    country: "AE",
    regulator: MOHAP,
    areas: ["Al Nuaimiya", "Al Rashidiya", "Al Jurf", "Masfout", "Manama"],
    marketRead:
      "Ajman is small, close to Sharjah, and value driven. Many patients will travel to Sharjah or Dubai for a treatment they consider significant, so the clinics that do well locally tend to win on convenience, price clarity and being genuinely easy to reach rather than on positioning. Google Maps does more work here than a website does.",
    pains: [
      {
        q: "Our patients go to Sharjah or Dubai for the bigger treatments.",
        a: {
          "meta-ads":
            "Then advertise what they will happily do locally and build the relationship there, rather than spending to win the one treatment they have already decided to travel for.",
          seo: "Rank for the treatments people search with Ajman attached. Those are the ones they intend to have nearby, and the intent is already local.",
        },
      },
      {
        q: "We are on Instagram but nothing comes of it.",
        a: {
          "meta-ads":
            "Posting is not distribution. A small, properly targeted click-to-WhatsApp campaign reaches more of the right people in a week than a year of organic posting here.",
          seo: "Instagram does not show up in a Google result. The profile people check before booking is your Google Business Profile, and in Ajman it is usually the thinnest thing a clinic owns.",
        },
      },
      {
        q: "Our budget is small. Is it worth running ads at all?",
        a: {
          "meta-ads":
            "In a thin auction, yes, a small budget goes further than it would in Dubai. But it has to be spent on one objective rather than spread across four, and I will say so if it is too small to learn anything.",
          seo: "This is usually the better first spend in Ajman. Maps and a handful of treatment pages compound, and they keep working in the months you cannot afford to advertise.",
        },
      },
    ],
    competitorChecks: [
      "Search your treatment plus Ajman and see how many results are actually in Ajman rather than Sharjah or Dubai.",
      "Check whether the clinics nearest you have claimed their Google Business Profile at all, and whether the hours are right.",
      "See how many of them answer WhatsApp within the hour. Try it yourself.",
      "Check the Meta Ad Library. In Ajman it is common to find the whole category unadvertised.",
    ],
    funnelNote:
      "WhatsApp first, Maps second, website third. A campaign that sends people to a contact form here is asking them to do the thing they are least likely to do.",
    straightTalk:
      "If your budget only covers one of the two, in Ajman I would normally put it into local search before ads, and I would rather tell you that than take a retainer for the wrong one.",
    firstMoves: {
      "meta-ads": [
        "Put the whole budget behind one objective, usually click-to-WhatsApp. Split across four, a small budget never learns anything.",
        "Set the radius to your real catchment, which crosses into Sharjah, rather than to the emirate border.",
        "Advertise the treatments people will happily have locally, not the ones they have already decided to travel for.",
      ],
      seo: [
        "Finish the Google Business Profile first. It is the profile Ajman patients check, and it is usually unclaimed or half filled in.",
        "Build a small number of genuinely useful treatment pages rather than a large site of thin ones.",
        "Ask for reviews deliberately. In a market this size a handful of recent ones is enough to move the map pack.",
      ],
    },
    hero: {
      "meta-ads": {
        title: "Meta Ads for Medspas in Ajman",
        description:
          "Facebook and Instagram campaigns for Ajman medspas and clinics. Click-to-WhatsApp first, one objective at a time, and a straight answer on budget.",
        h1: "I help medspas and aesthetic clinics in Ajman book more consultations from Meta Ads",
        lede: "Ajman is a thin auction, which means a modest budget can genuinely compete. It also means a budget spread across four objectives learns nothing, so we pick one and make it work.",
      },
      seo: {
        title: "Medspa SEO in Ajman",
        description:
          "SEO and AI search for Ajman medspas and clinics. Google Business Profile first, treatment pages with local intent, enquiries that arrive unpaid.",
        h1: "I help medspas and aesthetic clinics in Ajman get found on Google and in AI answers",
        lede: "In Ajman the profile people check before they book is Google Maps, and it is usually the thinnest asset a clinic owns. That is the cheapest fix available to you and it keeps paying after the work stops.",
      },
    },
    faqs: {
      "meta-ads": [
        {
          q: "Is Ajman too small for a proper campaign?",
          a: "Not too small, but small enough that structure matters more than budget. One objective, a tight radius, and enough spend to get past the learning phase. If the numbers say otherwise, the audit will tell you to spend the money on local search instead.",
        },
        {
          q: "Should we advertise to Sharjah as well?",
          a: "Often yes, because the practical catchment of an Ajman clinic crosses into Sharjah. That is a radius decision rather than a second campaign, and it is usually cheaper than competing for Sharjah terms outright.",
        },
      ],
      seo: [
        {
          q: "What should an Ajman clinic fix first?",
          a: "The Google Business Profile, almost always: correct categories, every treatment listed as a service, real photos, accurate hours, and replies to the reviews you already have. It is the thing most patients here look at and the thing most clinics have never finished.",
        },
        {
          q: "Do we need a big website?",
          a: "No. A handful of genuinely useful treatment pages beats a large site of thin ones, and in a market this size the difference shows up within a quarter.",
        },
      ],
    },
  },
  {
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    kind: "emirate",
    country: "AE",
    regulator: MOHAP,
    areas: ["Al Hamra", "Al Nakheel", "Al Rams", "Digdaga", "Khatt", "Al Marjan Island"],
    marketRead:
      "Ras Al Khaimah has two audiences that behave nothing alike: residents who buy like any other Northern Emirates market, and a resort and visitor population around Al Hamra and Al Marjan that books on short notice and will never come back. A clinic that treats them as one audience usually gets the worst of both, because the message that persuades a resident to start a course of treatment is not the message that fills a Thursday afternoon.",
    pains: [
      {
        q: "Our bookings swing wildly from month to month.",
        a: {
          "meta-ads":
            "Usually seasonality in the visitor half of your audience being read as campaign performance. Split resident and visitor campaigns and both become legible.",
          seo: "Search demand here is seasonal too, so the comparison that matters is this month against the same month last year, not against last month.",
        },
      },
      {
        q: "We get enquiries from people who are leaving in two days.",
        a: {
          "meta-ads":
            "That is a real audience, worth its own campaign with a same-week offer, rather than a nuisance inside a campaign built for residents.",
          seo: "Those people search differently: near me, today, open now. A page and a profile that answer availability win them.",
        },
      },
      {
        q: "Residents here already know the two big clinics.",
        a: {
          "meta-ads":
            "Then compete on the treatment they are not known for rather than the one they are, and buy the audience that has not formed a habit yet.",
          seo: "Incumbency is beatable in local search when the incumbent has stopped working their profile, which in RAK is common.",
        },
      },
    ],
    competitorChecks: [
      "Search your treatment plus Ras Al Khaimah, then again as near me from different parts of the emirate, and watch the map pack change.",
      "Check whether the clinics nearest you have any content aimed at visitors rather than residents.",
      "Look at review dates on the two largest clinics. A profile that has gone quiet is an opening.",
      "Check the Meta Ad Library for whether anyone is running same-week or short-notice offers.",
    ],
    funnelNote:
      "Visitors want to message now and be seen this week, so WhatsApp and call objectives suit them. Residents behave like the rest of the Northern Emirates and will use a form.",
    straightTalk:
      "If you try to speak to residents and resort visitors in one campaign, you will end up with messaging that is slightly wrong for both. Two campaigns, two offers, and the reporting finally makes sense.",
    firstMoves: {
      "meta-ads": [
        "Split residents and visitors into separate campaigns with separate offers. The message that starts a course of treatment does not fill a Thursday afternoon.",
        "Give the visitor campaign a same-week offer and a message objective, because they are deciding in hours rather than weeks.",
        "Judge each month against the same month last year rather than against last month, or seasonality reads as performance.",
      ],
      seo: [
        "Get the hours right on the Google Business Profile, holidays included, because open now is how a visitor searches here.",
        "Build one page for residents and one for visitors rather than one page trying to speak to both at once.",
        "Only build a district page where you actually operate. For everywhere else, the profile does that work.",
      ],
    },
    hero: {
      "meta-ads": {
        title: "Meta Ads for Medspas in Ras Al Khaimah",
        description:
          "Facebook and Instagram campaigns for Ras Al Khaimah medspas and clinics. Resident and visitor audiences run separately, with seasonality read properly.",
        h1: "I help medspas and aesthetic clinics in Ras Al Khaimah book more consultations from Meta Ads",
        lede: "RAK has two audiences that need two campaigns: residents who start a course of treatment, and visitors who want an appointment this week. Run as one, both underperform and the reporting tells you nothing.",
      },
      seo: {
        title: "Medspa SEO in Ras Al Khaimah",
        description:
          "SEO and AI search for Ras Al Khaimah medspas and clinics: local results across Al Hamra and Al Nakheel, visitor intent, and seasonality read year on year.",
        h1: "I help medspas and aesthetic clinics in Ras Al Khaimah get found on Google and in AI answers",
        lede: "Search here splits the same way the market does. Residents search the treatment, visitors search near me and open now, and the pages that win are the ones built for one of them on purpose.",
      },
    },
    faqs: {
      "meta-ads": [
        {
          q: "Can you target resort visitors specifically?",
          a: "To a useful degree, yes, using location and behaviour signals plus an offer that only makes sense to someone here briefly. It is never a perfect split, which is why the offer does some of the filtering the targeting cannot.",
        },
        {
          q: "Is the seasonality worth planning around?",
          a: "Yes, and the practical consequence is that you judge a month against the same month last year. I will not tell you a campaign improved because October beat August.",
        },
      ],
      seo: [
        {
          q: "Should we build pages for Al Hamra and Al Marjan separately?",
          a: "Only if you have a presence there. A page for a district you do not operate in is the kind of page Google ignores and patients distrust. Where you do have a branch, it earns a real page with its own profile.",
        },
        {
          q: "How do we show up for visitors searching open now?",
          a: "Accurate hours on your Google Business Profile, including holidays, plus a page that states availability and how fast someone can be seen. Most of that is profile work rather than website work.",
        },
      ],
    },
  },
  {
    slug: "fujairah",
    name: "Fujairah",
    kind: "emirate",
    country: "AE",
    regulator: MOHAP,
    areas: ["Dibba Al Fujairah", "Masafi", "Mirbah", "Qidfa"],
    marketRead:
      "Fujairah sits on the east coast, away from the Dubai and Sharjah corridor, with a smaller population and a noticeably thinner clinic market. Arabic is more prominent and word of mouth travels fast. Demand is real but shallow, which makes the honest question not how to capture more of it but whether there is enough of it for the treatment you want to sell.",
    pains: [
      {
        q: "There are not many patients looking for this locally.",
        a: {
          "meta-ads":
            "Sometimes true, and the right answer is then a smaller budget on a broader radius, or no campaign at all. I would rather say that than bill you to find out slowly.",
          seo: "Thin demand still ranks easily, which means a small amount of work can own the whole local result for years. The ceiling is low but so is the cost.",
        },
      },
      {
        q: "People drive to Dubai instead.",
        a: {
          "meta-ads":
            "For major treatments they will keep doing that. Advertise the ones where a two hour drive makes no sense, and win those properly.",
          seo: "Capture the searches that have Fujairah attached. Those are from people who intend to stay local, which is the only demand worth paying to reach here.",
        },
      },
      {
        q: "We rely entirely on people knowing us.",
        a: {
          "meta-ads":
            "That works until it does not. A small always-on campaign keeps you in front of the people who moved here last month and have not asked anyone yet.",
          seo: "A reputation still gets checked on Google. If the profile is thin or the hours are wrong, the recommendation stops there.",
        },
      },
    ],
    competitorChecks: [
      "Search your treatment plus Fujairah and count how many genuinely local results exist. Often very few.",
      "Check whether the nearest clinics have an Arabic version of their site, or any site at all.",
      "Look at whether their Google Business Profile lists individual services or just a category.",
      "Check the Meta Ad Library. An empty result here is an opportunity rather than proof it does not work.",
    ],
    funnelNote:
      "Calls and WhatsApp dominate, Arabic is often the first language of the enquiry, and web forms are the least used route of the three.",
    straightTalk:
      "Fujairah is the market where I am most likely to tell you not to advertise. If search demand is too thin to support a campaign, local search and your profile are the better place for the same money.",
    firstMoves: {
      "meta-ads": [
        "Size the demand before spending anything. If it is too thin to support a campaign, you hear that and the money goes into local search instead.",
        "Run Arabic creative as its own ad set, since Arabic is often the language the enquiry arrives in here.",
        "Advertise only the treatments nobody would drive to Dubai for, and win those properly.",
      ],
      seo: [
        "Claim the local result while it is still thin. Here that can mean ranking first inside a quarter for terms with Fujairah attached.",
        "Publish Arabic pages, because most of the competing sites have none at all.",
        "Fix the Google Business Profile before the website, because that is the thing that gets you called.",
      ],
    },
    hero: {
      "meta-ads": {
        title: "Meta Ads for Medspas in Fujairah",
        description:
          "Facebook and Instagram campaigns for Fujairah medspas and clinics. Arabic and English creative, calls and WhatsApp measured, and whether to run them.",
        h1: "I help medspas and aesthetic clinics in Fujairah book more consultations from Meta Ads",
        lede: "Fujairah has real demand and not much of it, so the first question is whether a campaign is the right spend here at all. If it is not, I will tell you where the money does more.",
      },
      seo: {
        title: "Medspa SEO in Fujairah",
        description:
          "SEO and AI search for Fujairah medspas and clinics: a thin local result you can own, Arabic and English pages, and a profile that gets you called.",
        h1: "I help medspas and aesthetic clinics in Fujairah get found on Google and in AI answers",
        lede: "The local result here is thin enough that modest, careful work can own it. The ceiling is lower than Dubai and so is the cost, which makes this the better first spend in Fujairah.",
      },
    },
    faqs: {
      "meta-ads": [
        {
          q: "Is there enough demand in Fujairah for Meta Ads?",
          a: "For some treatments, yes; for others, honestly no. The audit checks the size of the addressable audience before anyone commits to a budget, and if it is too thin I will say so rather than run a campaign that cannot work.",
        },
        {
          q: "Would you advertise to Sharjah and Ras Al Khaimah too?",
          a: "Only where the drive is plausible for the treatment. People will travel for a significant procedure and will not travel for a routine one, so the radius follows the treatment rather than the map.",
        },
      ],
      seo: [
        {
          q: "Can a Fujairah clinic realistically rank first?",
          a: "For local searches, often yes, because there is far less competing content than on the west coast. That is the single best reason to put the first budget into search here rather than ads.",
        },
        {
          q: "Does the site need to be in Arabic?",
          a: "If a meaningful share of your enquiries arrive in Arabic, yes. In Fujairah that is usually the case, and most competing sites have no Arabic pages at all.",
        },
      ],
    },
  },
  {
    slug: "umm-al-quwain",
    name: "Umm Al Quwain",
    kind: "emirate",
    country: "AE",
    regulator: MOHAP,
    areas: ["Falaj Al Mualla", "Al Salamah", "Al Raas"],
    marketRead:
      "Umm Al Quwain is the smallest market in the country and sits between Sharjah, Ajman and Ras Al Khaimah, all of which are a short drive away. Most clinics here draw patients from a catchment that crosses at least one emirate border, so planning around the emirate's own population alone understates the audience and overstates how much of it is reachable.",
    pains: [
      {
        q: "The population here is tiny.",
        a: {
          "meta-ads":
            "Which is why the targeting should follow the drive time rather than the border. Your real catchment usually includes parts of Ajman and Sharjah.",
          seo: "Local search still favours you for people inside the emirate, and that is cheap to win. It just will not be a large number, and the plan should say so.",
        },
      },
      {
        q: "We are the only clinic nearby and still quiet.",
        a: {
          "meta-ads":
            "Being the only option does not help if nobody knows you exist. A small awareness and message campaign across the real catchment is the fix.",
          seo: "Being unknown and being unfound look identical from the inside. Claim and finish the Google Business Profile first; it is usually the whole problem.",
        },
      },
      {
        q: "Should we just advertise in Sharjah instead?",
        a: {
          "meta-ads":
            "Often partly, yes. A radius that reaches the parts of Sharjah and Ajman your patients already come from is usually better value than bidding on Sharjah terms outright.",
          seo: "Rank for your own area first because it is winnable, then decide whether a Sharjah page is honest. If you have no presence there, it is not.",
        },
      },
    ],
    competitorChecks: [
      "Search your treatment plus Umm Al Quwain and see whether any local result exists at all.",
      "Check the drive time from Al Raas and Falaj Al Mualla to the nearest Sharjah and Ajman clinics. That is your real competition.",
      "Check whether your own Google Business Profile is claimed, categorised and listing services. In this market that alone decides a lot.",
      "Look in the Meta Ad Library for the nearest clinics in Ajman, since they are the ones competing for your patients.",
    ],
    funnelNote:
      "WhatsApp and calls carry almost everything, and patients expect to reach a person rather than a booking system.",
    straightTalk:
      "A page for this emirate exists because clinics here are real, not because the search volume is. If you are the only clinic in Umm Al Quwain, paid search is not your problem: being the obvious choice in Maps and on WhatsApp is.",
    firstMoves: {
      "meta-ads": [
        "Set the radius by drive time across Ajman and Sharjah. The emirate's own population will not support a campaign on its own.",
        "Run one message objective rather than several, with the budget behind the audience that actually replies.",
        "Test awareness alongside messages, because being the only clinic nearby is worth nothing if nobody knows you are there.",
      ],
      seo: [
        "Claim and finish the Google Business Profile. In the smallest market in the country, that is most of the job done.",
        "Rank for your own area first, where you can genuinely win, before spending anything on somewhere wider.",
        "Do not build a Sharjah page unless you open in Sharjah. A doorway page puts the rest of your site at risk.",
      ],
    },
    hero: {
      "meta-ads": {
        title: "Meta Ads for Medspas in Umm Al Quwain",
        description:
          "Facebook and Instagram campaigns for Umm Al Quwain clinics. Targeted on real drive time across Ajman and Sharjah rather than on the emirate border.",
        h1: "I help medspas and aesthetic clinics in Umm Al Quwain book more consultations from Meta Ads",
        lede: "Your catchment here is bigger than the emirate and smaller than the map suggests. Targeting drive time rather than borders is most of what makes a campaign work in Umm Al Quwain.",
      },
      seo: {
        title: "Medspa SEO in Umm Al Quwain",
        description:
          "SEO and AI search for Umm Al Quwain clinics: a Google Business Profile that gets you found, winnable local results, and no pages for places you are not in.",
        h1: "I help medspas and aesthetic clinics in Umm Al Quwain get found on Google and in AI answers",
        lede: "In the smallest market in the country, the Google Business Profile is usually the entire problem and the entire fix. It is cheap, it is winnable, and most clinics here have never finished theirs.",
      },
    },
    faqs: {
      "meta-ads": [
        {
          q: "Is it worth advertising in Umm Al Quwain at all?",
          a: "Only with the radius set to your real catchment, which almost always crosses into Ajman and Sharjah. Targeted on the emirate alone the audience is usually too small to optimise, and I will tell you that before you commit a budget.",
        },
        {
          q: "Our patients come from Ajman. Can you target them?",
          a: "Yes, and you should. Drive time is the honest boundary for a clinic, not the emirate border, so the campaign is built around how far someone will travel for the treatment you are selling.",
        },
      ],
      seo: [
        {
          q: "What is the first thing to fix here?",
          a: "Your Google Business Profile, finished properly: claimed, correct categories, every treatment listed as a service, real photos, accurate hours and replies to reviews. In a market this size that is most of local search.",
        },
        {
          q: "Should we build a page targeting Sharjah?",
          a: "Not unless you have a presence there. A location page for a place you do not operate in reads as a doorway page, which is a risk to the rest of your site and not worth the handful of visits it might bring.",
        },
      ],
    },
  },
];

/** Every location page, as hub lists and getStaticPaths need them. */
export const uaeTrackPaths = uaeLocations.flatMap((loc) =>
  (Object.keys(tracks) as TrackId[]).map((track) => ({ loc, track })),
);

/**
 * The US hub lists documented work rather than cities.
 *
 * Arshad's US proof is real and spread across several states, so the hub
 * reads the US cases straight out of the content collection instead of
 * repeating a market name here (rule 2: one source of truth). There are
 * no US city pages for the same reason there are no UAE district pages,
 * and the hub says so in its own copy rather than leaving a reader to
 * wonder why Austin has no page.
 */
export const US_MARKET_PATTERN = /USA|United States/;
