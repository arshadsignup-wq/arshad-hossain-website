import type { StateMarket } from "../usa-locations";

/**
 * West. California is the most competitive aesthetics market in the
 * country and Nevada carries a documented US client, which is why the
 * Nevada state page uses that case rather than the Texas one.
 */
export const west: StateMarket[] = [
  {
    slug: "california",
    name: "California",
    region: "West",
    timeZone: "Pacific",
    tier: "ultra-competitive",
    areas: ["Los Angeles", "Beverly Hills", "San Diego", "San Francisco", "Newport Beach", "Irvine", "Santa Monica", "Sacramento"],
    metaClaim: "The most competitive aesthetics market in the country, and five separate markets inside it.",
    lede: {
      "meta-ads":
        "California is not one auction, it is five, and the only strategy that works in any of them is concentration. A clinic funding presence across every treatment it offers is funding the chains.",
      seo: "Ranking statewide in California is not a goal, it is a vanity metric. The searches worth having are the treatment plus the neighbourhood, and increasingly the AI answer when somebody asks for a comparison.",
    },
    marketRead:
      "California has more aesthetic clinics, more marketing spend and more sophisticated patients than anywhere else in the country, and it behaves as a set of separate metros rather than a state. Los Angeles, Orange County, San Diego and the Bay Area have different prices, different treatment mixes and different competitors. What they share is a patient who will read four clinics' pages before booking and will notice a stock photograph instantly.",
    pains: [
      {
        q: "Our cost per enquiry has doubled and we cannot see why.",
        a: {
          "meta-ads":
            "Usually the auction rather than the account. The lever is a sharper offer and faster creative replacement, because bidding harder here funds somebody else's testing.",
          seo: "Paid costs in California rise every year by default. Organic is the only channel where the work you paid for last year still earns this year.",
        },
      },
      {
        q: "Patients ask for a price and never reply.",
        a: {
          "meta-ads":
            "They are comparing you against three others. Give them something comparable that is not price: the practitioner, the protocol, the aftercare.",
          seo: "Publish ranges with what changes them. The shopper will find a number somewhere, and it may as well be yours with context attached.",
        },
      },
      {
        q: "We are spread thin across eight treatments.",
        a: {
          "meta-ads":
            "Pick one. A chain's spend on any single treatment in your catchment is far smaller than its total, and that is the only arithmetic in your favour.",
          seo: "Depth on one treatment outranks shallow pages on eight, and depth is what a national template cannot copy quickly.",
        },
      },
    ],
    straightTalk:
      "California is the market where a thin budget spread wide disappears without a trace. If you cannot fund one treatment properly in one city, the honest advice is to fix the offer and the follow-up before spending anything on media.",
    firstMoves: {
      "meta-ads": [
        "Decide which single treatment and which single catchment the budget is for, and say out loud what we are not advertising.",
        "Rebuild tracking server side, with no treatment detail in any URL or parameter.",
        "Pull the competitors in that catchment from the Meta Ad Library and find the offer nobody is making.",
      ],
      seo: [
        "Audit your treatment pages against the clinics actually taking your bookings, page by page.",
        "Check whether AI assistants name you when asked to compare clinics in your city, then fix what decides that.",
        "Publish the specifics a Californian shopper wants: who performs it, honest ranges, who it does not suit.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is a solo specialist enough for a California account?",
          a: "For one clinic with a focused offer, yes, and the fact that one person reads the account every week is usually an advantage over a junior rotating through it. For a multi-state group running dozens of campaigns, you need a team and I would tell you so rather than take the work.",
        },
        {
          q: "Our competitors advertise statewide. Should we?",
          a: "Almost never. Nobody travels from Sacramento to Newport Beach for a consultation, so statewide delivery mostly buys impressions in cities you cannot serve. The clinics doing it either have multiple locations or are wasting a large share of their budget.",
        },
      ],
      seo: [
        {
          q: "Can we rank in California without a big content team?",
          a: "For your neighbourhood and your treatments, yes, because that is a small number of genuinely good pages rather than a content mill. For broad statewide terms, no, and those terms would not convert for you anyway.",
        },
        {
          q: "How much does AI search matter in this market?",
          a: "More here than anywhere, because patients research hard before booking and an assistant that compares four clinics is doing exactly what they were already doing manually. The clinics that get named are the ones whose pages state checkable specifics rather than adjectives.",
        },
      ],
    },
    cities: [
      {
        slug: "los-angeles",
        name: "Los Angeles",
        tier: "ultra-competitive",
        areas: ["West Hollywood", "Santa Monica", "Brentwood", "Pasadena", "Sherman Oaks", "Downtown"],
        metaClaim: "A city where the catchment is a drive time and the auction is national.",
        lede: {
          "meta-ads":
            "In Los Angeles the traffic decides your catchment, not the city limit. Getting the radius right matters more than any bidding decision you will make.",
          seo: "Nobody searches for a medspa in Los Angeles. They search in West Hollywood or Pasadena, and one page for the city wins neither.",
        },
        marketRead:
          "Los Angeles is a collection of neighbourhoods separated by traffic, with a clinic density and a marketing spend that rivals anywhere on earth. A patient in Pasadena and one in Santa Monica are not choosing between the same clinics. The expensive mistake is treating the metro as a single market, which both inflates the cost per booking and hides which neighbourhood is actually working.",
        pains: [
          {
            q: "We get enquiries from people who will not cross town.",
            a: {
              "meta-ads":
                "The radius is set by the city rather than by a realistic drive. Tighten it and cost per booked consultation usually falls even as cost per lead rises.",
              seo: "Your page says Los Angeles. Naming the neighbourhood and the nearest landmarks sorts the enquiry before it reaches you.",
            },
          },
          {
            q: "Creative stops working after three weeks.",
            a: {
              "meta-ads":
                "That is normal in this auction. Build a replacement schedule rather than waiting for the cost per enquiry to tell you.",
              seo: "Organic does not fatigue, which is the argument for owning the result rather than renting attention every month.",
            },
          },
          {
            q: "We look identical to every other clinic in our ads.",
            a: {
              "meta-ads":
                "Because the offers are identical. The differentiator a chain cannot copy is the named practitioner and the specific protocol.",
              seo: "Same answer, longer form: a page that says who does it and what it involves beats one that says premium and bespoke.",
            },
          },
        ],
        straightTalk:
          "If you are advertising to all of Los Angeles on one clinic's budget, most of what you pay for cannot physically reach you through the traffic. A small radius and one treatment will beat it every time.",
        firstMoves: {
          "meta-ads": [
            "Reset the radius from your existing patient list, not from the metro, and measure cost per booked consultation.",
            "Put creative on a replacement schedule now, because here fatigue arrives in weeks.",
            "Lead with the practitioner and the protocol rather than the offer everyone else is running.",
          ],
          seo: [
            "Build the page for your own neighbourhood first. It ranks faster than anything aimed at the city.",
            "Finish the Google Business Profile, because near me plus traffic is how this city actually chooses.",
            "Add the detail an AI assistant can quote when a patient asks it to compare clinics nearby.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "What radius should an LA clinic actually use?",
              a: "Whatever your existing patients already prove they will drive, which is usually far smaller than owners expect and varies by treatment. A first consultation is a short trip; a committed course of treatment stretches further. I set it from your patient list rather than from a map.",
            },
            {
              q: "Is Los Angeles too expensive to start advertising in?",
              a: "Not if the budget is concentrated on one treatment in one neighbourhood. It is too expensive to be present everywhere for everything, which is what most clinics attempt and why their cost per booking looks the way it does.",
            },
          ],
          seo: [
            {
              q: "Should we build pages for every LA neighbourhood we serve?",
              a: "No. One page for where you are, and neighbourhood pages only where you have a second location or a genuine concentration of patients. Pages for every area you can reach is the doorway pattern and it puts the pages that work at risk.",
            },
            {
              q: "We rank for our clinic name only. Where do we start?",
              a: "Treatment pages, then the profile. Branded search means you are visible only to people who already know you, which caps your growth at word of mouth. The treatment plus neighbourhood searches are how people who have never heard of you arrive.",
            },
          ],
        },
      },
      {
        slug: "beverly-hills",
        name: "Beverly Hills",
        tier: "ultra-competitive",
        areas: ["Golden Triangle", "Beverly Hills Flats", "Trousdale", "Century City"],
        metaClaim: "The densest aesthetics market in the US, where only concentration works.",
        lede: {
          "meta-ads":
            "Beverly Hills has the highest concentration of aesthetic clinics and the most expensive attention in the country. Everything here depends on being unmistakable for one thing.",
          seo: "Patients here compare clinics properly, and increasingly they ask an assistant to do the comparing. The clinic whose pages carry checkable specifics wins that, regardless of review count.",
        },
        marketRead:
          "A few square miles containing an extraordinary number of clinics, some of them internationally known, with patients who travel in specifically and who research thoroughly. Price is rarely the objection; credibility is. Reputation here is built on the practitioner rather than the brand, which is the one thing a chain genuinely cannot replicate.",
        pains: [
          {
            q: "We are invisible next to the famous clinics.",
            a: {
              "meta-ads":
                "Then do not compete on fame. Compete on access and specificity: who performs the treatment, and how soon somebody can actually be seen.",
              seo: "Famous clinics are often vaguest about process and price. That gap is where a smaller clinic can genuinely outrank them.",
            },
          },
          {
            q: "Our cost per enquiry is the highest we have seen anywhere.",
            a: {
              "meta-ads":
                "It should be, and it only matters against patient value. At this treatment value a high cost per enquiry can still be comfortably profitable.",
              seo: "Which is the argument for organic here more than anywhere: the expensive channel gets more expensive annually.",
            },
          },
          {
            q: "Patients shop us against four clinics and vanish.",
            a: {
              "meta-ads":
                "Give them the comparison in the ad rather than making them build it: the practitioner, the protocol, the aftercare, the honest range.",
              seo: "Publish the comparison yourself. Whoever answers the question they are already asking wins the booking.",
            },
          },
        ],
        straightTalk:
          "In Beverly Hills a modest budget spread across six treatments buys nothing at all. One treatment, one practitioner, one genuinely specific page is the only version of this that works at a clinic's scale.",
        firstMoves: {
          "meta-ads": [
            "Concentrate the entire budget behind one treatment and one practitioner, explicitly pausing the rest.",
            "Pull the Ad Library for the clinics in your catchment and find the claim none of them is willing to make.",
            "Judge the account on cost per booked consultation against treatment value, not on cost per lead.",
          ],
          seo: [
            "Build the practitioner's own page properly, with credentials and what they personally perform.",
            "Answer price as a range with what moves it, because this patient will find a number regardless.",
            "Check what assistants say when asked to compare Beverly Hills clinics, then fix the pages behind that answer.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Can a smaller clinic compete here at all?",
              a: "On one treatment, yes. The internationally known clinics are advertising a brand across everything they offer; you can put your whole budget behind the single treatment your practitioner is genuinely best at. That is a fight you can win, and the only one worth picking.",
            },
            {
              q: "Is Meta even the right channel in this market?",
              a: "Often it is a second channel rather than the first. Where reputation and referral already drive most of your bookings, the honest first spend may be making your own name searchable and your consultation easier to book. The audit will say which.",
            },
          ],
          seo: [
            {
              q: "How do we outrank clinics with hundreds of reviews?",
              a: "Not on the broad term, and I will not pretend otherwise. On the specific treatment, on the practitioner's name, and in the AI answer, where specificity beats volume. Those are the searches that convert here anyway.",
            },
            {
              q: "Should the practitioner have their own page?",
              a: "In this market, yes, and it is often the highest-value page on the site. Patients here choose a person rather than a clinic, and an assistant asked for a recommendation needs a named human with credentials to point at.",
            },
          ],
        },
      },
      {
        slug: "san-diego",
        name: "San Diego",
        tier: "growth-metro",
        areas: ["La Jolla", "Carlsbad", "Del Mar", "North Park", "Encinitas"],
        metaClaim: "Competitive without being Los Angeles, and spread across distinct coastal towns.",
        lede: {
          "meta-ads":
            "San Diego is competitive without being Los Angeles, and it is really a chain of coastal towns. The clinic that wins locally usually wins its own town rather than the county.",
          seo: "La Jolla, Carlsbad and North Park are different markets with different patients. The town is the unit that ranks, and the county is the term that wastes your money.",
        },
        marketRead:
          "San Diego has a steady inflow of residents, strong aesthetics demand and noticeably less chain saturation than Los Angeles or Orange County. It is also strung out along the coast, so a clinic in Carlsbad and one in La Jolla barely compete. Military and university populations add a younger, more price-aware segment alongside the affluent coastal one.",
        pains: [
          {
            q: "We are busy in summer and quiet in February.",
            a: {
              "meta-ads":
                "Build the seasonal campaign separately and compare each month against the same month last year, or seasonality reads as performance.",
              seo: "Use the quiet months to publish. Rankings bought in February are what make the summer work.",
            },
          },
          {
            q: "Our patients come from two very different income brackets.",
            a: {
              "meta-ads":
                "Then they need two offers and two ad sets, not one blended message that slightly misses both.",
              seo: "Two sets of pages: one answering price and access, one answering credentials and outcome.",
            },
          },
          {
            q: "We rank for San Diego but not for our own town.",
            a: {
              "meta-ads":
                "Ads can cover the local gap immediately while the organic work catches up, on a tight radius.",
              seo: "A county page cannot win a town search. The page for your own town is the fastest ranking available to you.",
            },
          },
        ],
        straightTalk:
          "The county term looks like the valuable one and is not. Win your own coastal town first, because that is where the drive is plausible and the competition is a handful of clinics rather than two hundred.",
        firstMoves: {
          "meta-ads": [
            "Set the radius to your own town and the next one along, not to the county.",
            "Verify tracking with a test booking before any budget decision.",
            "Split the two income segments into separate ad sets with separate offers.",
          ],
          seo: [
            "Build the page for your own town first, then the treatments people search with it.",
            "Finish the Google Business Profile and start a deliberate review routine.",
            "Plan publishing against the season, using quiet months to build for busy ones.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Should we target the whole of San Diego County?",
              a: "Rarely. The county is an hour end to end and patients choose locally, so county-wide delivery buys reach in towns that will never visit you. Your own town plus the adjacent one is usually the whole realistic catchment.",
            },
            {
              q: "Does the military population change the targeting?",
              a: "It changes the offer more than the targeting: different budgets, different timelines, and a real sensitivity to whether a treatment fits around a deployment schedule. Worth its own ad set and its own creative if it is a meaningful share of your patients.",
            },
          ],
          seo: [
            {
              q: "Which San Diego searches are worth having?",
              a: "Your town plus the treatment, every time. La Jolla or Carlsbad plus a treatment name has real buying intent and modest competition. San Diego plus a treatment is contested county-wide and converts worse because the drive is often an hour.",
            },
            {
              q: "We have one location but serve three towns. How should that be built?",
              a: "One strong location page where you are, and pages for the other towns only if you genuinely have a presence or a concentration of patients there. Otherwise you are building thin pages that compete with your own and risk the one that works.",
            },
          ],
        },
      },
      {
        slug: "newport-beach",
        name: "Newport Beach",
        tier: "ultra-competitive",
        areas: ["Corona del Mar", "Balboa Island", "Fashion Island", "Irvine", "Costa Mesa"],
        metaClaim: "Orange County money, chain competition, and patients who research hard.",
        lede: {
          "meta-ads":
            "Newport Beach has Orange County money and Orange County competition. Treatment values are high enough that a high cost per enquiry can still be comfortably profitable, which changes what counts as a good campaign.",
          seo: "This patient reads three or four clinics' pages properly before booking. Specificity beats polish, and most of your competitors have polish.",
        },
        marketRead:
          "Newport Beach and the surrounding Orange County coast combine high treatment values, dense clinic competition and patients who research thoroughly and ask direct questions. Chains and large groups are well established. The usual gap is not budget but credibility at treatment level: a lot of expensive-looking sites that never say who performs the procedure or what the range is.",
        pains: [
          {
            q: "Our cost per lead looks terrible compared with benchmarks.",
            a: {
              "meta-ads":
                "Benchmarks from cheaper markets are the wrong comparison. At your treatment value the number that matters is cost per booked consultation against revenue per patient.",
              seo: "And it is the argument for organic: this is the market where paid gets most expensive fastest.",
            },
          },
          {
            q: "Patients compare us with chains and we lose on price.",
            a: {
              "meta-ads":
                "Then stop competing on it. Lead on the practitioner, the protocol and the aftercare, which is where a chain is weakest.",
              seo: "Publish ranges with what changes them. The patient who only wants the cheapest was never going to stay.",
            },
          },
          {
            q: "We get a lot of enquiries and few consultations.",
            a: {
              "meta-ads":
                "Usually an offer that over-promises relative to what the consultation is. Qualifying harder in the ad costs you enquiries and gains you bookings.",
              seo: "Say what the visit involves and what it costs. The no-shows filter themselves out before they book.",
            },
          },
        ],
        straightTalk:
          "This is a market where a high cost per lead can be perfectly healthy and a low one can be worthless. If your reporting stops at cost per lead, you are measuring the wrong end of the business.",
        firstMoves: {
          "meta-ads": [
            "Re-baseline the whole account on cost per booked consultation against revenue per patient.",
            "Qualify harder in the creative, accepting fewer and better enquiries.",
            "Concentrate on the treatment with the best margin rather than the one with the cheapest leads.",
          ],
          seo: [
            "Publish honest ranges and what moves them, because this patient will ask regardless.",
            "Build the practitioner page, since this market buys a person rather than a clinic.",
            "Audit your pages against the chains at treatment level, where their national templates are thinnest.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Our cost per lead is four times what a blog said it should be.",
              a: "Those benchmarks are usually averaged across cheap markets and low-value treatments. The published cost per lead range on this site is my own accounts in the US and Canada, and it says plainly where it came from. What matters here is whether a booked patient is worth multiples of what the enquiry cost, and at Orange County treatment values it usually is.",
            },
            {
              q: "Should we run offers and discounts?",
              a: "Sparingly and never as the main message. A discount-led ad in this market buys discount-led patients who do not return, and in a high-value treatment mix the repeat patient is the entire business. Access, credibility and aftercare outperform a percentage off.",
            },
          ],
          seo: [
            {
              q: "Will publishing prices cost us enquiries?",
              a: "Some, and they are mostly the ones that were never going to book. In a market where every competitor hides the number, a range with context reads as confidence and pre-qualifies the patient before they take up your consultation slot.",
            },
            {
              q: "How do we beat a chain's site?",
              a: "At treatment level. Chains publish one national template per service, so their page for your treatment says nothing specific about who performs it, what it involves locally, or what it costs. A page that answers all three outranks it more often than the review counts suggest.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "nevada",
    name: "Nevada",
    region: "West",
    timeZone: "Pacific",
    tier: "growth-metro",
    caseSlug: "nevada",
    areas: ["Las Vegas", "Henderson", "Summerlin", "Reno"],
    metaClaim: "One of the few US states on this site with a documented client account.",
    lede: {
      "meta-ads":
        "Nevada is one of the few states here where I can point at a documented account rather than a method. It is not a clinic, which the case says plainly, but it is real work with the screenshot attached.",
      seo: "A state built around two metros, a large visitor population and residents who keep arriving. Those three audiences search completely differently and most clinic sites speak to one.",
    },
    marketRead:
      "Nevada concentrates almost entirely into Las Vegas and Reno, both of which keep gaining residents from California, and both of which carry a visitor population on top. For a clinic that means three distinct audiences: established locals, recent arrivals with no clinic yet, and visitors who want an appointment this week and will never return. Running them as one audience produces reporting nobody can read.",
    pains: [
      {
        q: "Our bookings swing wildly week to week.",
        a: {
          "meta-ads":
            "Usually the visitor share of the audience moving around inside a campaign built for residents. Split them and both become legible.",
          seo: "Visitor demand is event driven and local demand is not. Separate pages stop one hiding the other.",
        },
      },
      {
        q: "We get enquiries from people leaving in two days.",
        a: {
          "meta-ads":
            "A real audience worth its own campaign and a same-week offer, rather than noise inside a resident campaign.",
          seo: "They search differently: open now, today, near me. Hours and availability on the profile win them.",
        },
      },
      {
        q: "Californian transplants expect Californian prices.",
        a: {
          "meta-ads":
            "Which is an advantage. Say what the same treatment costs here, because for them the comparison is favourable.",
          seo: "Make the comparison explicit on the page. It is the single most persuasive thing you can tell a recent arrival.",
        },
      },
    ],
    straightTalk:
      "Three audiences, three campaigns, or your reporting tells you nothing. Nearly every Nevada account I would look at is averaging residents and visitors together and calling the result a benchmark.",
    firstMoves: {
      "meta-ads": [
        "Split residents, recent arrivals and visitors into separate campaigns with separate offers.",
        "Verify tracking end to end before any budget moves.",
        "Give the visitor campaign a same-week offer and a message or call objective.",
      ],
      seo: [
        "Finish the Google Business Profile with accurate hours including holidays, because open now matters here.",
        "Build one page for residents and one for visitors rather than one page attempting both.",
        "Say what treatments cost here against California, which is what a recent arrival is actually comparing.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "You have worked in Nevada before?",
          a: "Yes, and the case study is published with its screenshot, its date range and its sample size. It is Nevada Access Solutions rather than a medspa, so judge it as evidence of method and measurement rather than as a clinic result. The nearest clinic work is the El Paso account, also published.",
        },
        {
          q: "Can you target visitors rather than residents?",
          a: "To a useful degree, using location and behaviour signals plus an offer that only makes sense to someone here briefly. It is never a clean split, so the offer does the filtering the targeting cannot, and the campaign is judged on appointments rather than enquiries.",
        },
      ],
      seo: [
        {
          q: "Is there enough search demand outside Las Vegas?",
          a: "In Reno, yes, and it is a far thinner result to compete in. Elsewhere in the state the honest answer is usually no, and a clinic there is better served by a finished Google Business Profile and a tight radius than by a content programme.",
        },
        {
          q: "How do we show up for people searching open now?",
          a: "Accurate hours on the Google Business Profile, holidays included, plus a page that states how quickly somebody can actually be seen. In a visitor market that availability line converts better than anything else you can write.",
        },
      ],
    },
    cities: [
      {
        slug: "las-vegas",
        name: "Las Vegas",
        tier: "growth-metro",
        areas: ["Summerlin", "Henderson", "Southwest", "Centennial Hills", "The Lakes"],
        metaClaim: "Residents, recent arrivals and visitors are three markets, not one.",
        lede: {
          "meta-ads":
            "Las Vegas hands you three audiences in one metro: locals, people who moved here this year, and visitors who want an appointment this week. One campaign for all three tells you nothing.",
          seo: "Summerlin searches differently from the Strip-adjacent neighbourhoods, and visitors search differently again. The profile and the pages have to pick who they are for.",
        },
        marketRead:
          "Las Vegas keeps gaining residents, many from California, alongside a permanent visitor population. Clinic competition is real but concentrated in the affluent suburbs rather than evenly across the valley. The newcomer audience is the cheapest demand in the market and the visitor audience is the most urgent, and almost nobody separates them.",
        pains: [
          {
            q: "Our cost per booking is unpredictable month to month.",
            a: {
              "meta-ads":
                "Mixed audiences in one campaign. Residents, arrivals and visitors convert at different rates and different speeds, so the blended number moves for reasons nobody can explain.",
              seo: "Split the pages the same way. Then a slow month has a cause rather than a theory.",
            },
          },
          {
            q: "We are strong in Summerlin and invisible elsewhere.",
            a: {
              "meta-ads":
                "Which is usually correct rather than a problem: the valley is large and the drive matters. Fund where patients actually come from.",
              seo: "Proximity drives local results, so visibility falls off with distance. Widening it is profile and content work, not budget.",
            },
          },
          {
            q: "Visitors book and then cancel.",
            a: {
              "meta-ads":
                "Build the offer around what can actually happen this week, and make the booking step state the timing plainly.",
              seo: "Say on the page how fast somebody can be seen and what cannot be done on a short trip.",
            },
          },
        ],
        straightTalk:
          "Your Summerlin patients and your visitor enquiries are different businesses. Averaging them together is why your cost per booking looks random, and splitting them is usually the single biggest improvement available.",
        firstMoves: {
          "meta-ads": [
            "Split residents, recent arrivals and visitors into three campaigns with three offers.",
            "Set the radius from where your patients actually come from, which in this valley is tighter than owners expect.",
            "Verify tracking with one test booking followed into Ads Manager.",
          ],
          seo: [
            "Finish the Google Business Profile, hours and services included, because near me and open now dominate here.",
            "Build the page for your own part of the valley before anything aimed at the metro.",
            "Write the comparison a Californian transplant is actually making on price and access.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Is the visitor audience worth advertising to?",
              a: "If you can see somebody within a few days and the treatment suits a short trip, yes, and it is demand nobody else is structuring for. If your first availability is three weeks out, no, and I would tell you to put that budget behind residents instead.",
            },
            {
              q: "How do we reach people who just moved from California?",
              a: "With an offer that answers the comparison they are already making: the same treatment, what it costs here, and how soon they can be seen. That audience has no clinic and no loyalty, which makes it the cheapest in the valley.",
            },
          ],
          seo: [
            {
              q: "Should we have a separate page for visitors?",
              a: "If visitors are a meaningful share of your bookings, yes. They need different information: availability this week, what suits a short trip, what needs follow-up care they will not be here for. One page trying to serve residents and visitors serves neither well.",
            },
            {
              q: "Is Summerlin worth its own page?",
              a: "If you are in it or next to it, yes. Neighbourhood pages work in a valley this spread out because the drive is the deciding factor. What does not work is a page for every suburb you could theoretically serve.",
            },
          ],
        },
      },
      {
        slug: "henderson",
        name: "Henderson",
        tier: "growth-metro",
        areas: ["Green Valley", "Anthem", "Inspirada", "MacDonald Ranch"],
        metaClaim: "Suburban, affluent and quietly less contested than the Las Vegas metro term.",
        lede: {
          "meta-ads":
            "Henderson is affluent, suburban and far less contested than the Las Vegas metro term suggests. Advertising as a Las Vegas clinic here is how you pay Las Vegas prices for Henderson patients.",
          seo: "A Henderson resident searches Henderson. If your pages and your profile say Las Vegas, you are competing in the wrong auction and the wrong result.",
        },
        marketRead:
          "Henderson is one of the more affluent and faster growing parts of the valley, with a settled suburban population and a steady inflow of arrivals. Clinic competition is lighter than in Summerlin or on the metro-wide terms, and a lot of local demand leaks to Las Vegas clinics simply because those clinics name the metro and the Henderson ones do not.",
        pains: [
          {
            q: "Our patients are local but our marketing says Las Vegas.",
            a: {
              "meta-ads":
                "Then you are bidding in the metro auction for patients who would have chosen you anyway. Naming Henderson lowers the price of the same booking.",
              seo: "And you are ranking against the whole valley instead of your own suburb, which is a far shorter queue.",
            },
          },
          {
            q: "We lose patients to clinics on the other side of the valley.",
            a: {
              "meta-ads":
                "Usually visibility rather than preference. If the Las Vegas clinic shows up for Henderson searches and you do not, convenience never gets a chance.",
              seo: "Fix the profile and the local page. Proximity should be working in your favour here, not against you.",
            },
          },
          {
            q: "Growth here is fast and we cannot keep up with new arrivals.",
            a: {
              "meta-ads":
                "Run a campaign aimed specifically at people new to the area. It is the cheapest audience in Henderson.",
              seo: "Reviews and a finished profile do the same job passively, because a newcomer checks both before calling.",
            },
          },
        ],
        straightTalk:
          "The cheapest win available to most Henderson clinics is to stop calling themselves Las Vegas clinics. You are paying metro prices for suburban patients who would rather not drive anyway.",
        firstMoves: {
          "meta-ads": [
            "Rename and retarget around Henderson rather than the Las Vegas metro, then compare the cost per booking.",
            "Add a campaign aimed at recent arrivals, which in Henderson is a large and cheap audience.",
            "Verify tracking before any budget decision.",
          ],
          seo: [
            "Make the Google Business Profile and the location page say Henderson, specifically and consistently.",
            "Build treatment pages with Henderson attached rather than Las Vegas.",
            "Start a deliberate review routine, because a growing suburb checks reviews before it calls.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Should a Henderson clinic advertise as Las Vegas?",
              a: "Generally no. You inherit the metro's auction prices and compete with clinics nobody in Henderson wants to drive to. Naming your own suburb is cheaper, converts better, and is the more honest description of where you are.",
            },
            {
              q: "Is the audience here large enough on its own?",
              a: "For most treatments, yes, and it is growing. Where a specific treatment has too little local demand, the answer is a radius that reaches into the adjacent valley rather than a campaign pretending to cover the whole metro.",
            },
          ],
          seo: [
            {
              q: "Henderson or Las Vegas in our page titles?",
              a: "Henderson, consistently, with Las Vegas mentioned honestly as context. A Henderson resident searching for a clinic gets Henderson results, and proximity is the advantage you have over a clinic across the valley. Claiming the metro throws that away.",
            },
            {
              q: "Do we need separate pages for Green Valley and Anthem?",
              a: "Not unless you have a presence in each. Name them on your single location page so the page matches how people describe where they live, and spend the effort on treatment pages instead.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "colorado",
    name: "Colorado",
    region: "West",
    timeZone: "Mountain",
    tier: "growth-metro",
    areas: ["Denver", "Boulder", "Colorado Springs", "Aurora", "Fort Collins"],
    metaClaim: "A wellness-literate market that keeps gaining residents from more expensive states.",
    lede: {
      "meta-ads":
        "Colorado keeps gaining people from more expensive states, and they arrive without a clinic. That is the cheapest demand in the market and almost nobody structures a campaign around it.",
      seo: "This is a market that researches. Pages that explain the treatment honestly outperform pages that sell it, which is unusual enough to be an advantage if you lean into it.",
    },
    marketRead:
      "Colorado's Front Range has grown steadily for a decade, much of it from California and the Midwest, and the resulting patient is wellness-literate, research-heavy and sceptical of hard selling. Clinic competition is real in Denver and lighter almost everywhere else. Altitude and sun exposure genuinely change which treatments people ask about, which is a content opportunity most clinics ignore.",
    pains: [
      {
        q: "Our ads feel pushy for this market and nothing converts.",
        a: {
          "meta-ads":
            "Correct instinct. Here the educational angle outperforms urgency, and the creative should answer a question rather than push a discount.",
          seo: "Which is exactly what organic rewards. A page that explains the treatment properly is both the better ad and the better ranking.",
        },
      },
      {
        q: "Patients ask questions we have never been asked elsewhere.",
        a: {
          "meta-ads":
            "Those questions are your creative brief. The objection you answer in the ad is the one costing you bookings.",
          seo: "And each one is a page. Sun damage and altitude come up here far more than in coastal markets.",
        },
      },
      {
        q: "We are busy with locals and invisible to newcomers.",
        a: {
          "meta-ads":
            "Run a campaign aimed at recent arrivals specifically. They have no clinic, no loyalty and no idea you exist.",
          seo: "A newcomer checks reviews and the profile before anything else, so both are doing the work your website thinks it is doing.",
        },
      },
    ],
    straightTalk:
      "If your marketing sounds like a Miami clinic's, it will underperform here. This market buys from people who explain things, and that is a genuine advantage for an independent clinic over a chain's template.",
    firstMoves: {
      "meta-ads": [
        "Rewrite the creative to answer the question patients actually ask instead of leading with an offer.",
        "Add a campaign aimed at people new to the Front Range.",
        "Verify tracking end to end before any budget moves.",
      ],
      seo: [
        "Build pages for the treatments this market asks about, including sun damage, which is searched far more here.",
        "Finish the Google Business Profile and start a review routine, because newcomers check both first.",
        "Write the explanations long and honest. This is the rare market where that outranks and outsells.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Does the wellness-heavy culture here change what works?",
          a: "It changes the tone more than the mechanics. Discount-led urgency underperforms and educational creative outperforms, which is the opposite of what the same account structure would show in a transactional market. The targeting and the measurement are no different.",
        },
        {
          q: "Should we advertise across the whole Front Range?",
          a: "Only if the drive is plausible for the treatment. Denver to Fort Collins is over an hour, and a radius that spans the corridor buys reach you cannot convert. Your own metro, and the next town along, is usually the honest catchment.",
        },
      ],
      seo: [
        {
          q: "What should a Colorado clinic publish first?",
          a: "The treatments this market searches that coastal clinics underweight: sun damage, altitude-related skin concerns, and anything tied to an outdoor lifestyle. Those pages have real local demand and almost no competition, which is the rarest combination in SEO.",
        },
        {
          q: "Is Denver competitive enough to worry about?",
          a: "Denver proper, yes, moderately. The rest of the state, much less so. A clinic in Boulder, Colorado Springs or Fort Collins can realistically own its local result within a quarter or two, which is not something I would say about a California market.",
        },
      ],
    },
    cities: [
      {
        slug: "denver",
        name: "Denver",
        tier: "growth-metro",
        areas: ["Cherry Creek", "LoDo", "Highlands", "Wash Park", "DTC", "Lakewood"],
        metaClaim: "Competitive in Cherry Creek, wide open ten minutes away.",
        lede: {
          "meta-ads":
            "Denver is competitive in Cherry Creek and noticeably open ten minutes outside it. Which of those two markets you are actually in decides almost everything about the budget.",
          seo: "A Denver search and a Cherry Creek search return different clinics. The neighbourhood is the unit that ranks and converts here.",
        },
        marketRead:
          "Denver's clinic competition clusters hard into a few affluent neighbourhoods, Cherry Creek above all, while much of the metro is comparatively uncontested. The city has absorbed a decade of arrivals from more expensive states, so a large share of patients are choosing a clinic for the first time rather than switching from one.",
        pains: [
          {
            q: "Our costs look like a coastal market's.",
            a: {
              "meta-ads":
                "Check whether your radius is covering Cherry Creek. Most Denver accounts are quietly paying its prices for patients who live elsewhere.",
              seo: "Same cause: pages written to compete with Cherry Creek clinics rather than to win your own neighbourhood.",
            },
          },
          {
            q: "We cannot tell which neighbourhoods work.",
            a: {
              "meta-ads":
                "Because one campaign covers all of them. Split by catchment and the answer becomes obvious in a fortnight.",
              seo: "Add the neighbourhood page and the Search Console data starts telling you where the demand actually is.",
            },
          },
          {
            q: "New arrivals pick a chain before they find us.",
            a: {
              "meta-ads":
                "Chains win the default search. An ad aimed at people new to Denver reaches them before that search happens.",
              seo: "Reviews and a finished profile are what a newcomer compares. Most independents lose there rather than on content.",
            },
          },
        ],
        straightTalk:
          "If you are not in Cherry Creek, the most expensive mistake available is advertising as though you are. Own your own side of the city and the same budget buys materially more bookings.",
        firstMoves: {
          "meta-ads": [
            "Check whether the radius is paying Cherry Creek prices for patients who live elsewhere.",
            "Split campaigns by catchment so you can see which part of the metro actually converts.",
            "Add a recent-arrivals campaign, which is the cheapest audience in Denver.",
          ],
          seo: [
            "Build your own neighbourhood page before anything aimed at Denver.",
            "Finish the profile, then run a deliberate review routine.",
            "Publish the educational pages this market rewards rather than sales pages.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Is Cherry Creek worth competing for?",
              a: "Only if you are in or beside it. The patients there have clinics within walking distance, so a clinic fifteen minutes away is paying premium auction prices for a drive nobody will make. Your own catchment is cheaper and converts better.",
            },
            {
              q: "How do we reach people who just moved to Denver?",
              a: "A campaign built around having no clinic yet rather than around a treatment discount: how soon they can be seen, who they would see, and what the first visit involves. That audience is large here and nobody is speaking to it directly.",
            },
          ],
          seo: [
            {
              q: "Denver or the neighbourhood in our titles?",
              a: "The neighbourhood, with Denver as context. Proximity drives local results, so Cherry Creek, Highlands or DTC plus the treatment is both easier to win and more likely to produce somebody who will actually attend.",
            },
            {
              q: "What ranks fastest for a new Denver clinic?",
              a: "A finished Google Business Profile with a steady review stream, then one well-built page for your own neighbourhood and your main treatment. Both are measured in weeks rather than quarters, which is unusual and worth exploiting.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "washington",
    name: "Washington",
    region: "West",
    timeZone: "Pacific",
    tier: "growth-metro",
    areas: ["Seattle", "Bellevue", "Kirkland", "Tacoma", "Spokane"],
    metaClaim: "Bellevue is chain territory, Seattle is not, and they are twenty minutes apart.",
    lede: {
      "meta-ads":
        "Washington's clinic competition concentrates on the Eastside. Which side of the lake you are on changes your auction price more than any campaign setting you could adjust.",
      seo: "Seattle and Bellevue return different clinics for the same search, and a clinic that targets the wrong one of the two spends a year not ranking.",
    },
    marketRead:
      "Clinic competition in Washington clusters heavily into Bellevue and the Eastside, where tech incomes have supported a dense and well-funded market. Seattle proper is competitive but less saturated, and the rest of the state is comparatively open. Patients here research thoroughly and are unusually comfortable booking online rather than phoning, which changes what the website has to do.",
    pains: [
      {
        q: "Our auction prices jumped when we widened the radius.",
        a: {
          "meta-ads":
            "You reached the Eastside. Bellevue's prices are a different market, and crossing the lake in the targeting imports them.",
          seo: "Same effect organically: Eastside terms are contested by far better funded clinics than Seattle ones.",
        },
      },
      {
        q: "Patients want to book online and our form is a phone request.",
        a: {
          "meta-ads":
            "Then you are losing the enquiry at the last step. This market expects to complete the booking, not to request a call.",
          seo: "Fix the booking path before the content. Rankings into a bad booking flow just cost more per wasted visit.",
        },
      },
      {
        q: "We cannot tell whether SEO is working.",
        a: {
          "meta-ads":
            "Different question, same cause: if the booking event never fires, neither channel can be measured properly.",
          seo: "Search Console plus a working conversion event. Without the second, rankings are a vanity chart.",
        },
      },
    ],
    straightTalk:
      "A clinic in Seattle advertising across the Eastside is buying Bellevue prices for patients who will not cross the bridge at rush hour. The lake is a real boundary and the targeting should respect it.",
    firstMoves: {
      "meta-ads": [
        "Decide which side of the lake you are competing on and set the radius accordingly.",
        "Fix the booking path so an enquiry can be completed online, which this market expects.",
        "Verify tracking end to end before any budget moves.",
      ],
      seo: [
        "Target your own city rather than the metro, because Seattle and Bellevue are separate results.",
        "Make online booking work properly, then measure rankings against bookings rather than traffic.",
        "Publish the thorough treatment pages this audience reads before committing.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should a Seattle clinic advertise on the Eastside?",
          a: "Only with a second location there. Crossing the lake in your targeting imports Bellevue's auction prices and asks patients to make a drive they will avoid at peak times. Two locations means two campaigns; one location means one catchment.",
        },
        {
          q: "Does the tech audience behave differently?",
          a: "They convert better on detail and worse on urgency, and they expect to complete a booking online rather than request a callback. The practical consequence is usually that the landing page and the booking flow need more work than the campaign does.",
        },
      ],
      seo: [
        {
          q: "Seattle or Bellevue in our titles?",
          a: "Whichever city you are actually in, consistently. They are separate local results with different competitors and very different difficulty. Claiming both from one location generally produces two pages that rank for neither.",
        },
        {
          q: "How much does online booking matter for rankings?",
          a: "Not directly, and enormously for what the rankings are worth. This market is more willing than most to book without phoning, so a ranking that lands on a call-us-to-request page converts a fraction of what a completed booking flow would.",
        },
      ],
    },
    cities: [
      {
        slug: "seattle",
        name: "Seattle",
        tier: "growth-metro",
        areas: ["Capitol Hill", "Ballard", "Queen Anne", "Fremont", "West Seattle", "Downtown"],
        metaClaim: "Competitive, research-driven, and expecting to book without phoning.",
        lede: {
          "meta-ads":
            "Seattle patients research thoroughly and expect to finish a booking online. More accounts here are losing enquiries at the booking step than in the auction.",
          seo: "Neighbourhoods matter in a city split by water and traffic. Capitol Hill and West Seattle are not choosing between the same clinics.",
        },
        marketRead:
          "Seattle is competitive without being saturated, and it is physically divided by water and traffic in ways that make neighbourhood the real unit of competition. The patient here reads carefully, distrusts promotional language and is more likely than most to complete a booking online at eleven at night rather than call during office hours.",
        pains: [
          {
            q: "Plenty of clicks, almost no enquiries.",
            a: {
              "meta-ads":
                "Usually the landing page and the booking step rather than the targeting. This audience abandons a form that asks for a phone call.",
              seo: "Same diagnosis. Fix the booking path first or better rankings just produce more expensive bouncing.",
            },
          },
          {
            q: "Our ads feel too salesy for Seattle.",
            a: {
              "meta-ads":
                "They probably are. Specific, plain creative outperforms urgency here by a wide margin.",
              seo: "Which is what the content should be anyway, so the two channels pull in the same direction for once.",
            },
          },
          {
            q: "We draw from one neighbourhood and nowhere else.",
            a: {
              "meta-ads":
                "Which is the city working as designed. Traffic and water make a 25 minute drive a real decision, so fund where patients actually are.",
              seo: "Add the page for your own neighbourhood. It will rank faster than anything aimed at the city.",
            },
          },
        ],
        straightTalk:
          "Before touching the ad account I would look at whether somebody can book you at eleven at night without speaking to anyone. In this city that single change often outperforms a quarter of campaign optimisation.",
        firstMoves: {
          "meta-ads": [
            "Fix the booking path so an enquiry can be completed online, then re-measure everything.",
            "Rewrite creative to be specific and plain rather than urgent.",
            "Set the radius by realistic drive time across water and traffic.",
          ],
          seo: [
            "Build your neighbourhood page before anything aimed at the city.",
            "Make online booking work, then judge rankings on bookings rather than sessions.",
            "Publish detailed, honest treatment pages, which is what this audience reads.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Why are our Seattle leads so expensive?",
              a: "Often because the conversion is happening further down than the report suggests: clicks are cheap, the booking step is leaking, and the cost per completed booking is what you are actually feeling. I would check that before concluding the auction is the problem.",
            },
            {
              q: "Does the weather affect seasonality here?",
              a: "Noticeably, and in a useful direction: demand for skin and laser treatments rises in the darker months when sun exposure is lower, which is the opposite pattern to a sunbelt market. Worth planning the calendar around rather than being surprised by.",
            },
          ],
          seo: [
            {
              q: "Which Seattle neighbourhoods are worth a page?",
              a: "The one you are in, and any other where you genuinely have a second location or a real concentration of patients. In a city divided by water, a neighbourhood page is a legitimate local page rather than a doorway, but only if you can say something true and specific on it.",
            },
            {
              q: "What is the biggest SEO gap for Seattle clinics?",
              a: "Booking friction, consistently. Plenty of clinics here rank adequately and convert badly because the next step is a phone call during business hours. Fixing that changes the value of every ranking you already have.",
            },
          ],
        },
      },
      {
        slug: "bellevue",
        name: "Bellevue",
        tier: "ultra-competitive",
        areas: ["Downtown Bellevue", "Kirkland", "Redmond", "Medina", "Clyde Hill"],
        metaClaim: "Eastside incomes and Eastside competition: concentration or nothing.",
        lede: {
          "meta-ads":
            "Bellevue and the Eastside carry some of the highest incomes in the country and a clinic market funded to match. Concentration is the only strategy that works at a single clinic's scale.",
          seo: "Patients here compare properly and increasingly ask an assistant to compare for them. Checkable specifics beat polish, and most Eastside sites are polish.",
        },
        marketRead:
          "The Eastside combines very high household incomes with a dense, well-funded clinic market and a patient who approaches a treatment decision like a procurement exercise. Credentials, protocol and evidence carry more weight here than brand or interior design. The common failure is a clinic trying to be visible for every treatment against competitors who can outspend them on all of them.",
        pains: [
          {
            q: "Our cost per enquiry is the highest in the state.",
            a: {
              "meta-ads":
                "It will be, and it only means something against patient value. At Eastside treatment values a high cost per enquiry can still be comfortably profitable.",
              seo: "And it compounds annually, which is the argument for owning the organic result rather than renting attention.",
            },
          },
          {
            q: "Patients ask for evidence we do not publish.",
            a: {
              "meta-ads":
                "Put it in the creative. In this market the credential is the offer and it outperforms any discount.",
              seo: "Publish it properly: credentials, protocol, what the evidence shows and does not. Competitors here rarely will.",
            },
          },
          {
            q: "We are competing with clinics that advertise constantly.",
            a: {
              "meta-ads":
                "Their spend is spread across everything they offer. Yours can sit entirely behind one treatment, which is the only arithmetic that favours you.",
              seo: "And at treatment level their content is usually thinner than their budget suggests.",
            },
          },
        ],
        straightTalk:
          "This is a market where a high cost per lead is normal and a low one is suspicious. If your reporting stops at cost per lead rather than revenue per patient, you will make the wrong call about a campaign that is actually working.",
        firstMoves: {
          "meta-ads": [
            "Re-baseline on cost per booked consultation against revenue per patient, not cost per lead.",
            "Concentrate the whole budget behind one treatment and one practitioner.",
            "Lead the creative with credentials and protocol, which is what this market buys.",
          ],
          seo: [
            "Publish the practitioner's credentials and the protocol in full, which competitors avoid.",
            "Check what AI assistants say when asked to compare Eastside clinics, then fix the pages behind it.",
            "Answer price as a range with what moves it, because this patient will quantify everything anyway.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Can an independent clinic afford this market?",
              a: "On one treatment, yes, and at Eastside patient values the arithmetic often works better here than in a cheaper market. Trying to be present across six treatments on an independent budget is what makes Bellevue look unaffordable.",
            },
            {
              q: "Do discounts work on the Eastside?",
              a: "Rarely, and they tend to attract the patient least likely to return. Access, credentials and a clear protocol outperform a percentage off, which is a relief because you cannot win a discount war against a funded chain anyway.",
            },
          ],
          seo: [
            {
              q: "How do we rank against well funded Eastside clinics?",
              a: "At treatment level and on the practitioner's name, not on the broad city term. Their budget buys ads and brand; it does not buy a page that explains your protocol honestly, and that is the page this market reads before booking.",
            },
            {
              q: "Is it worth publishing credentials in detail?",
              a: "Here, more than anywhere. This audience evaluates a clinician the way it evaluates a vendor, and an AI assistant asked for a recommendation needs named, checkable credentials to point at. Vagueness costs you the comparison before you know it happened.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "utah",
    name: "Utah",
    region: "West",
    timeZone: "Mountain",
    tier: "growth-metro",
    areas: ["Salt Lake City", "Park City", "Provo", "Lehi", "St. George"],
    metaClaim: "High aesthetics demand per capita, and a market that moves on word of mouth.",
    lede: {
      "meta-ads":
        "Utah has unusually high aesthetics demand for its population and a market that still moves heavily on word of mouth. Paid works best here as an accelerator of something already working.",
      seo: "A referral in Utah almost always ends in a search for the clinic's name. If that search lands on a thin page, the recommendation leaks there.",
    },
    marketRead:
      "Utah's Wasatch Front has strong aesthetics demand relative to its size, a young population and a culture where personal recommendation carries unusual weight. Competition along the Lehi to Salt Lake corridor has grown quickly. Word of mouth means the branded search is often the highest-value one a clinic has, and it is also the one most clinics never optimise.",
    pains: [
      {
        q: "Most of our patients come from referrals, so why advertise?",
        a: {
          "meta-ads":
            "Because referral volume is capped by how many people already know you. Ads reach the person who was not in the room when you were recommended.",
          seo: "And because every referral ends in a search. Own that search properly before spending anything on reach.",
        },
      },
      {
        q: "A clinic opened nearby and took our walk-ins.",
        a: {
          "meta-ads":
            "Defend the branded and treatment searches first, then compete for the new demand rather than the shared pool.",
          seo: "Proximity decides a lot here. A finished profile with recent reviews is the cheapest defence available.",
        },
      },
      {
        q: "Our audience is younger than our treatment mix.",
        a: {
          "meta-ads":
            "Then the creative is attracting the wrong segment. Age targeting is blunt; the offer does the real filtering.",
          seo: "Build pages for the treatments you want to sell, not the ones that bring traffic.",
        },
      },
    ],
    straightTalk:
      "In Utah the first thing I would fix is the search for your own clinic name, because that is where referrals land and it is almost always neglected. Spending on reach before fixing that is pouring water into a leaking bucket.",
    firstMoves: {
      "meta-ads": [
        "Make sure branded and treatment search are covered before buying new reach.",
        "Let the offer do the age filtering rather than the targeting.",
        "Verify tracking end to end before any budget moves.",
      ],
      seo: [
        "Own the search for your own name: profile, reviews, and a page that converts a referral.",
        "Build pages for the treatments you want more of rather than the ones that bring traffic.",
        "Work reviews continuously, because recommendation culture here amplifies them.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Does word of mouth make paid ads unnecessary here?",
          a: "It makes them a second priority rather than unnecessary. Referral growth is linear and capped by your existing patient count. Ads are how you reach the people outside that network, but only after the branded search they will run is pointing somewhere that converts.",
        },
        {
          q: "Is the Lehi to Salt Lake corridor one market?",
          a: "Commercially it behaves like one corridor and practically patients still choose locally. One campaign spanning it will drift toward whichever segment is cheapest, so separate catchments with separate budgets give you reporting you can act on.",
        },
      ],
      seo: [
        {
          q: "Why does branded search matter so much in Utah?",
          a: "Because a recommendation here almost always converts into somebody typing your clinic's name. If that search returns an unclaimed profile, old reviews or a thin page, the referral you earned leaks at the last step. It is the cheapest thing on this list to fix and the most commonly ignored.",
        },
        {
          q: "Should we build pages for St. George and Provo?",
          a: "Only where you have a location. They are genuinely separate markets several hours or a long drive apart, and a page claiming to serve them from Salt Lake will not rank and would not convert if it did.",
        },
      ],
    },
    cities: [
      {
        slug: "salt-lake-city",
        name: "Salt Lake City",
        tier: "growth-metro",
        areas: ["Sugar House", "Downtown", "Holladay", "Cottonwood Heights", "Draper"],
        metaClaim: "Strong demand, fast-growing competition, and branded search left unclaimed.",
        lede: {
          "meta-ads":
            "Salt Lake has strong demand and competition that has grown fast along the corridor. The accounts that work here defend their own name first and buy new reach second.",
          seo: "Sugar House, Holladay and Draper are separate local results. Targeting the city when you serve a suburb is the common and expensive error.",
        },
        marketRead:
          "Salt Lake City has grown quickly, pulled clinics along the corridor toward Lehi and Draper, and kept a referral-heavy culture. Competition is real in the affluent suburbs and lighter downtown than most owners expect. The branded and treatment searches that referrals produce are the highest-converting traffic in the market and the least contested.",
        pains: [
          {
            q: "Our name gets searched and we still lose the booking.",
            a: {
              "meta-ads":
                "Then the problem is after the click. Branded demand is the cheapest you will ever have, and it is leaking at the booking step.",
              seo: "Fix the profile, the reviews and the page a referral lands on before buying any new reach.",
            },
          },
          {
            q: "Competitors in Draper and Lehi undercut us.",
            a: {
              "meta-ads":
                "Then compete on access and the practitioner rather than price, and tighten the radius to where the drive is plausible.",
              seo: "Win your own suburb's result rather than the corridor's. Proximity is the advantage you already have.",
            },
          },
          {
            q: "We get traffic for treatments we do not want to sell.",
            a: {
              "meta-ads":
                "The creative and the offer decide who arrives. Point them at the treatment you actually want more of.",
              seo: "Same with pages. Traffic is not the goal; the right enquiry is.",
            },
          },
        ],
        straightTalk:
          "The highest-value fix in most Salt Lake accounts costs nothing in media: make the search for your own clinic name land somewhere that converts. Referral culture here means that search is busier than any campaign you could run.",
        firstMoves: {
          "meta-ads": [
            "Cover branded and treatment search first, then buy new reach.",
            "Tighten the radius to your own suburb rather than the corridor.",
            "Point the creative at the treatment you want more of, not the cheapest clicks.",
          ],
          seo: [
            "Make the referral landing experience work: claimed profile, recent reviews, a page that answers the obvious questions.",
            "Build the page for your own suburb before anything aimed at the city.",
            "Run a continuous review routine, because recommendation culture compounds it here.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "What should a Salt Lake clinic spend on first?",
              a: "Usually not media. Make sure the search a referral runs lands on a claimed profile with recent reviews and a page that answers the obvious questions. Once that converts, paid reach is worth buying, and not really before.",
            },
            {
              q: "Should we advertise down the corridor to Lehi?",
              a: "Only where the treatment justifies the drive or you have a second location. Otherwise you are bidding against clinics that are physically closer to those patients, which is a fight decided by geography rather than by budget.",
            },
          ],
          seo: [
            {
              q: "Which Salt Lake searches matter most?",
              a: "Your clinic name, then your suburb plus the treatment. The branded search is where referrals land and it converts better than anything else you can rank for. The suburb terms are where patients who have not heard of you arrive.",
            },
            {
              q: "Is downtown or the suburbs easier to rank in?",
              a: "Downtown is usually less contested than owners assume and the affluent suburbs are more so. Either way the answer is the same: target where you actually are, because proximity does more for a local result than any amount of content aimed at the wrong neighbourhood.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "oregon",
    name: "Oregon",
    region: "West",
    timeZone: "Pacific, with a sliver on Mountain",
    tier: "growth-metro",
    areas: ["Portland", "Bend", "Eugene", "Lake Oswego"],
    metaClaim: "Portland metro, an affluent suburb ring, and Bend running on its own economy.",
    lede: {
      "meta-ads":
        "Oregon is the Portland metro, its affluent suburb ring, and Bend running on a separate resort economy. Those are three different campaigns.",
      seo: "Portland, Lake Oswego and Bend return different clinics. The Portland metro also crosses into Washington, which quietly changes your catchment.",
    },
    marketRead:
      "Portland carries most of the state's clinic competition, with the wealthier suburbs along the south and west holding much of the income. The metro crosses the river into Vancouver, Washington, so a Portland catchment often spans two states. Bend is a separate growth and resort market several hours away, and Eugene is a university town with modest demand.",
    pains: [
      {
        q: "Half our catchment is in another state.",
        a: {
          "meta-ads":
            "Which is fine as a radius and matters for the copy. Patients crossing the river care about the drive and the bridge, not the state line.",
          seo: "Name both sides honestly on the location page. A page pretending the river is not there reads as written by somebody who is not local.",
        },
      },
      {
        q: "Our ads feel too promotional for this market.",
        a: {
          "meta-ads":
            "Probably are. Plain, specific creative outperforms urgency here, as it does across the Pacific Northwest.",
          seo: "Which suits organic: the explanation that ranks is also the one that converts.",
        },
      },
      {
        q: "Bend behaves nothing like Portland.",
        a: {
          "meta-ads":
            "It does not. Bend carries a season and a visitor share; Portland is steady and urban. Separate campaigns, separate offers.",
          seo: "And separate pages, with the Bend one written around availability and season.",
        },
      },
    ],
    straightTalk:
      "A Portland clinic's honest catchment usually includes part of Washington and excludes most of Oregon. Draw it around the bridges and the commute, not around the state.",
    firstMoves: {
      "meta-ads": [
        "Draw the radius around the bridges and the commute rather than the state line.",
        "Strip urgency out of the creative in favour of plain specifics.",
        "Treat Bend as its own campaign with its own season if you serve it.",
      ],
      seo: [
        "Name your own part of the metro, and be honest about which side of the river you are on.",
        "Build the treatment pages your suburb searches for rather than Portland's.",
        "Write for the season if you are in Bend, where demand moves with the visitor calendar.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should a Portland clinic advertise into Vancouver, Washington?",
          a: "Usually yes, because it is part of the same practical commute and the auction there is often cheaper. The state line matters for your licensing and your bookkeeping, not for how far a patient will drive.",
        },
        {
          q: "Is Bend worth a campaign?",
          a: "Seasonally and on a small budget, if you have a location there. It is a growing, affluent market with light competition, but the permanent population is small enough that a year-round budget will saturate it and then pay to repeat itself.",
        },
      ],
      seo: [
        {
          q: "Portland or the suburb in our pages?",
          a: "The suburb if you are in one. Lake Oswego, Beaverton or Tigard plus the treatment is winnable and converts because the drive is short. The Portland term is contested across a metro that spans two states.",
        },
        {
          q: "Does crossing into Washington affect our SEO?",
          a: "It affects what you should write rather than how you rank. Google serves local results by proximity, so naming both sides of the river on your location page helps the Vancouver patient recognise that you are a realistic option, which is most of the battle.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "idaho",
    name: "Idaho",
    region: "West",
    timeZone: "Mountain, with the north on Pacific",
    tier: "growth-metro",
    areas: ["Boise", "Meridian", "Coeur d'Alene"],
    metaClaim: "Boise is one of the fastest growing US metros; the north belongs to Spokane.",
    lede: {
      "meta-ads":
        "Boise has been one of the fastest growing metros in the country, which means a constant supply of patients with no clinic. Northern Idaho is a different market entirely.",
      seo: "Boise and Meridian are winnable now and getting harder each year. Coeur d'Alene searches alongside Spokane rather than alongside Boise.",
    },
    marketRead:
      "The Boise valley has absorbed years of arrivals, much of it from California, and clinic competition has not kept pace with the growth. That gap is the opportunity and it narrows annually. Northern Idaho is separated by mountains and most of a day's drive, and Coeur d'Alene effectively belongs to the Spokane market across the state line.",
    pains: [
      {
        q: "New arrivals pick a clinic before they hear about us.",
        a: {
          "meta-ads":
            "Then speak to them directly. A campaign built around having just moved is the cheapest audience in the valley.",
          seo: "A newcomer checks reviews and the profile first, which is where most local clinics quietly lose.",
        },
      },
      {
        q: "Competition appeared from nowhere in two years.",
        a: {
          "meta-ads":
            "It followed the population. Establish the treatment you want to own now, while the auction is still cheap.",
          seo: "Claim the local result before the next arrival does, because holding one costs a fraction of taking it back.",
        },
      },
      {
        q: "We are in Coeur d'Alene and Boise advice does not fit.",
        a: {
          "meta-ads":
            "Correct, because your market is Spokane's. Target across the line where your patients actually live.",
          seo: "Write for the Spokane catchment and name your own town. The Boise terms are irrelevant to you.",
        },
      },
    ],
    straightTalk:
      "Boise is a market where acting this year beats acting better in two. Competition is still light enough that an established local result will be genuinely expensive for an incoming chain to take from you.",
    firstMoves: {
      "meta-ads": [
        "Build a campaign around people new to the valley, which is the largest cheap audience here.",
        "Establish one treatment now while the auction is still inexpensive.",
        "If you are in the north, target the Spokane catchment rather than Idaho.",
      ],
      seo: [
        "Claim the local result while competition still lags the population.",
        "Name Boise or Meridian specifically, not Idaho.",
        "Start a review routine, because newcomers compare reviews before anything else.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is Boise still cheap to advertise in?",
          a: "Cheaper than any comparable western metro, and less so each year. The clinics advertising seriously are still a minority and auction prices reflect that, which is exactly the kind of gap worth taking before it closes.",
        },
        {
          q: "Should a Coeur d'Alene clinic target Spokane?",
          a: "Yes, because that is where your patients live and shop. Northern Idaho is a day's drive from Boise and functionally part of the Spokane market, so the targeting should follow the commute rather than the state boundary.",
        },
      ],
      seo: [
        {
          q: "How quickly can a Boise clinic rank?",
          a: "A finished Google Business Profile with a steady review stream shows up in weeks, and a well-built treatment page for Boise or Meridian typically within a quarter. Both are faster here than in a mature market because far fewer clinics compete on content.",
        },
        {
          q: "Is Idaho worth targeting as a state term?",
          a: "No. Nobody searches for a medspa in Idaho, and the state spans two time zones and two unrelated markets. Boise, Meridian or Coeur d'Alene plus the treatment is what people actually type.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "montana",
    name: "Montana",
    region: "West",
    timeZone: "Mountain",
    tier: "emerging-market",
    areas: ["Billings", "Bozeman", "Missoula"],
    metaClaim: "Bozeman has resort money; the rest of the state is measured in driving hours.",
    lede: {
      "meta-ads":
        "Montana is a state measured in driving hours, with Bozeman carrying resort wealth that the rest of it does not. Those are two different businesses.",
      seo: "Billings, Bozeman and Missoula are hundreds of miles apart. Each local result is thin, and each is separately winnable.",
    },
    marketRead:
      "Montana's three main towns are far enough apart to share nothing, and patients routinely drive an hour or more for care they cannot get locally. Bozeman has attracted significant wealth and a resort economy, so its treatment values and competition look nothing like Billings or Missoula. Competition statewide is light and the local result is genuinely winnable.",
    pains: [
      {
        q: "Patients drive two hours to us and we cannot predict who.",
        a: {
          "meta-ads":
            "Then the radius should be hours rather than miles, and the creative should say what is worth the drive.",
          seo: "Name the towns your patients come from on the page. In a state this size that is useful information, not keyword stuffing.",
        },
      },
      {
        q: "Bozeman advice does not fit Billings.",
        a: {
          "meta-ads":
            "It should not. Bozeman carries resort incomes and a visitor season; Billings is a steady regional market.",
          seo: "Separate pages and separate expectations. The same content strategy will underperform in one of them.",
        },
      },
      {
        q: "Our market is tiny and we have covered it.",
        a: {
          "meta-ads":
            "Then you have hit the ceiling and extra budget is buying repetition. A stop rule is the honest answer.",
          seo: "Hold the organic result instead, which costs a fraction once you have it.",
        },
      },
    ],
    straightTalk:
      "In Montana the honest radius is measured in driving hours and the honest budget has a ceiling. I would rather tell you where that ceiling is before you commit than let you discover it in month three.",
    firstMoves: {
      "meta-ads": [
        "Set the radius in driving hours and say in the creative what justifies the drive.",
        "Size the audience first and agree a stop rule before launch.",
        "Treat Bozeman separately if you serve it, because the economics differ.",
      ],
      seo: [
        "Claim the local result, which here is realistically a one-quarter goal.",
        "Name the towns your patients actually travel from, which is genuine local information.",
        "Finish the Google Business Profile, because in a market this size it does most of the work.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is Montana too small for paid campaigns?",
          a: "For some treatments, honestly yes, and the audit will say so rather than taking a retainer to find out slowly. Where it does work, the budget is small, the radius is measured in hours, and there is a point past which more spend only buys repetition.",
        },
        {
          q: "Does Bozeman need a different approach?",
          a: "Yes. Resort wealth and a visitor season mean higher treatment values, more comparison shopping and a real seasonal swing. Running it inside a statewide campaign averages it away with Billings and tells you nothing about either.",
        },
      ],
      seo: [
        {
          q: "Can a Montana clinic own its local result?",
          a: "Realistically yes, and quickly, because there is almost no competing treatment-level content. The ceiling on what that is worth is set by the town's size, so win it cheaply and then hold it rather than investing as though it were Denver.",
        },
        {
          q: "Should we name the towns patients drive from?",
          a: "Yes, on your location page, honestly. In a state where a two hour drive is normal, telling somebody in Livingston or Laurel that you are the nearest clinic offering a treatment is useful information rather than keyword padding.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "wyoming",
    name: "Wyoming",
    region: "West",
    timeZone: "Mountain",
    tier: "emerging-market",
    areas: ["Cheyenne", "Jackson", "Casper"],
    metaClaim: "Jackson is a wealth enclave; Cheyenne shops in Colorado. Two unrelated markets.",
    lede: {
      "meta-ads":
        "Wyoming is the least populated state and contains two unrelated markets: Jackson's resort wealth, and a southern corridor that shops in Colorado.",
      seo: "Jackson and Cheyenne have nothing in common commercially. Both local results are thin, and only one of them has money behind it.",
    },
    marketRead:
      "Wyoming's population is small enough that state-level thinking is useless. Jackson is a wealth enclave with resort visitors and treatment values to match; Cheyenne sits close enough to Fort Collins and Denver that much of its demand crosses the line; Casper serves a wide rural catchment. Competition is minimal everywhere, and so is volume.",
    pains: [
      {
        q: "Our patients drive to Colorado.",
        a: {
          "meta-ads":
            "Then advertise what they will have locally rather than paying to argue against a trip to Denver.",
          seo: "Own the searches with your own town attached, which come from people intending to stay.",
        },
      },
      {
        q: "Jackson prices do not work anywhere else here.",
        a: {
          "meta-ads":
            "They do not, and a statewide campaign would average them away. Jackson is its own campaign or none.",
          seo: "Separate pages, separate expectations. A Jackson page can carry pricing a Casper page cannot.",
        },
      },
      {
        q: "There is barely any search volume.",
        a: {
          "meta-ads":
            "Which is the honest constraint here. A small budget, one objective, and a stop rule when the audience is covered.",
          seo: "Thin volume still ranks almost immediately, which is why search is usually the better first spend.",
        },
      },
    ],
    straightTalk:
      "Wyoming is the state where I am most likely to tell you not to run ads at all. The local result is cheap to win and the paid audience is genuinely small, so the honest sequence here is search first and media only if something is left over.",
    firstMoves: {
      "meta-ads": [
        "Size the audience honestly before any spend, and accept that the answer is sometimes no.",
        "Treat Jackson as its own market if you are in it, with its own offer.",
        "Advertise only what patients will stay local for.",
      ],
      seo: [
        "Claim the local result, which here can happen in weeks rather than quarters.",
        "Name your own town, because the state term has almost no volume.",
        "Finish the Google Business Profile first; it is most of local search in a market this size.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should a Wyoming clinic run Meta Ads at all?",
          a: "Often not as the first spend. Local search is cheaper to win and compounds, and the paid audience here is small enough that a campaign reaches its ceiling quickly. In Jackson, with resort visitors and higher treatment values, the arithmetic changes.",
        },
        {
          q: "Can we target Colorado from Cheyenne?",
          a: "You can, and you would be bidding into the Denver and Fort Collins auctions against clinics physically closer to those patients. Capturing the Cheyenne demand that wants to stay local is far cheaper and more likely to produce somebody who attends.",
        },
      ],
      seo: [
        {
          q: "How fast can a Wyoming clinic rank?",
          a: "Faster than anywhere else on this site, because there is so little competing content. A finished Google Business Profile and a couple of genuinely useful pages can own the local result in weeks, and holding it afterwards costs very little.",
        },
        {
          q: "Is Jackson worth separate content?",
          a: "If you are in it, yes, and it should read differently: visitor availability, what suits a short stay, and pricing that reflects the market. Written from Casper it would be a page about somewhere you do not operate, which is the pattern that risks the rest of your site.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "alaska",
    name: "Alaska",
    region: "West",
    timeZone: "Alaska",
    tier: "emerging-market",
    areas: ["Anchorage", "Fairbanks", "Juneau"],
    metaClaim: "Anchorage is most of the market, and the catchment is flights rather than miles.",
    lede: {
      "meta-ads":
        "Anchorage holds most of Alaska's population and most of its clinic demand. Elsewhere the catchment is measured in flights, which changes what a campaign can honestly promise.",
      seo: "Anchorage, Fairbanks and Juneau are not a market, they are three. Each local result is almost uncontested and each is small.",
    },
    marketRead:
      "Anchorage accounts for a large share of the state's population and effectively all of its aesthetics market. Fairbanks is isolated inland and Juneau has no road connection at all, so patients fly rather than drive between them. Daylight swings dramatically across the year and shifts which treatments people ask about. Competition is minimal, and so is total volume.",
    pains: [
      {
        q: "Patients fly out of state for treatments.",
        a: {
          "meta-ads":
            "Then advertise what is genuinely better done locally: continuity, follow-up care and being seen quickly.",
          seo: "Say on the page what you can do without a flight. That is the question people are actually researching.",
        },
      },
      {
        q: "Winter and summer are different businesses.",
        a: {
          "meta-ads":
            "The daylight swing is extreme enough to change demand. Build two seasonal plans rather than one annual budget.",
          seo: "Publish for the season ahead, because a page takes a quarter to work and the season turns faster.",
        },
      },
      {
        q: "Our time zone makes everything awkward.",
        a: {
          "meta-ads":
            "For reply cover, yes. Schedule delivery to the hours your team can actually answer rather than running flat out.",
          seo: "Get the profile hours exactly right, including holidays. In a market this size that detail converts.",
        },
      },
    ],
    straightTalk:
      "Anchorage aside, Alaska is a set of very small markets where local search is cheap to win and paid media saturates quickly. I would rather build the profile and the pages properly than sell you a campaign the audience cannot support.",
    firstMoves: {
      "meta-ads": [
        "Concentrate on Anchorage unless you are physically elsewhere, and size the budget to the audience.",
        "Build two seasonal plans rather than one flat annual budget.",
        "Schedule delivery to the hours you can answer, allowing for the time difference with the lower 48.",
      ],
      seo: [
        "Claim the local result, which here is close to uncontested.",
        "Say plainly what can be done locally without a flight.",
        "Get the profile hours and holidays exactly right, because availability is the question here.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Does the time zone cause problems?",
          a: "For reply cover rather than targeting. Alaska runs several hours behind the mainland, so enquiries arrive outside most business hours elsewhere and your own team needs to be the one answering. Delivery should be scheduled around when you can reply, not left running overnight.",
        },
        {
          q: "Is there enough demand outside Anchorage?",
          a: "Rarely enough for a standalone campaign. Fairbanks and Juneau are small and isolated, and Juneau has no road access at all, so a finished Google Business Profile and a tight local presence will serve you better than paid media.",
        },
      ],
      seo: [
        {
          q: "Can an Alaskan clinic rank first?",
          a: "Almost certainly, and quickly, because competing content barely exists. The constraint is the size of the audience rather than the difficulty of the ranking, so win it cheaply and hold it rather than treating it as a growth channel.",
        },
        {
          q: "Does the daylight swing really affect demand?",
          a: "Enough to plan around. Treatments with visible downtime suit the darker months when people are covered up and indoors, and anything tied to being outdoors moves to summer. Publishing a season ahead of that curve is a straightforward advantage because nobody local does it.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "hawaii",
    name: "Hawaii",
    region: "West",
    timeZone: "Hawaii, and no daylight saving",
    tier: "emerging-market",
    areas: ["Honolulu", "Kailua", "Kahului"],
    metaClaim: "Island catchments: a Maui patient will not fly to Oahu for a consultation.",
    lede: {
      "meta-ads":
        "Hawaii's catchment is an island, not a state. A patient on Maui will not fly to Oahu for a consultation, and a campaign that ignores that wastes most of its budget.",
      seo: "Honolulu is the only market with real scale. The neighbour islands are small, separate and almost uncontested.",
    },
    marketRead:
      "Honolulu holds most of the state's population and clinic demand, and each other island is a separate market reachable only by flight. A visitor population sits on top of the resident one, wanting appointments within days and never returning. The time difference means business hours barely overlap the mainland, which matters for reply cover rather than targeting.",
    pains: [
      {
        q: "We get enquiries from other islands that never attend.",
        a: {
          "meta-ads":
            "Because the radius is statewide. Target your own island; the flight is a decision nobody makes for a consultation.",
          seo: "Name your island and town. It sorts the enquiry before it costs you a reply.",
        },
      },
      {
        q: "Visitors want appointments this week.",
        a: {
          "meta-ads":
            "A real audience worth its own campaign and a same-week offer, if your availability genuinely suits it.",
          seo: "Hours, availability and what suits a short stay belong on the page and the profile.",
        },
      },
      {
        q: "Mainland suppliers and agencies are never awake when we are.",
        a: {
          "meta-ads":
            "Which is an argument for whoever answers you rather than for a time zone. You get replies from me within one business day.",
          seo: "And for a profile and pages that work without anyone being awake at all.",
        },
      },
    ],
    straightTalk:
      "Target your island, not the state. Almost every Hawaii account I would look at is paying to reach people who would have to board a plane to attend an appointment.",
    firstMoves: {
      "meta-ads": [
        "Set the radius to your island and town rather than the state.",
        "Decide the visitor question deliberately and give it its own offer if availability suits.",
        "Schedule delivery around the hours you can actually reply.",
      ],
      seo: [
        "Name your island and town consistently in the profile, titles and location page.",
        "Get hours and availability exactly right, because visitors search on both.",
        "Claim the local result on the neighbour islands, where it is close to uncontested.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should we advertise across all the islands?",
          a: "No. Inter-island travel means a flight, and nobody flies for a consultation. Your island is the catchment, and a statewide radius mostly buys impressions from people who cannot practically attend.",
        },
        {
          q: "Is the visitor audience worth targeting?",
          a: "If you can see somebody within a few days and the treatment suits a short stay, yes, and almost nobody structures for it. If your first opening is three weeks out, it is spend to exclude rather than tolerate.",
        },
      ],
      seo: [
        {
          q: "How competitive is Honolulu?",
          a: "Moderately, and far less than any mainland metro of comparable income. The neighbour islands are close to uncontested, so a finished profile and a few genuinely useful pages can own a local result there inside a quarter.",
        },
        {
          q: "Does the time difference affect SEO work?",
          a: "Not the rankings, only the working rhythm. Pages and profiles work while you sleep, which is an argument for investing there in a market where coordinating with mainland suppliers across a five or six hour gap is a daily friction.",
        },
      ],
    },
    cities: [],
  },
];
