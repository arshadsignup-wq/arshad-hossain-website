import type { StateMarket } from "../usa-locations";

/**
 * Southwest. Texas carries the only US city on this site with a
 * published client behind it, so El Paso says so and the rest of Texas
 * points at it.
 */
export const southwest: StateMarket[] = [
  {
    slug: "texas",
    name: "Texas",
    region: "Southwest",
    timeZone: "Central, with El Paso on Mountain",
    tier: "growth-metro",
    areas: ["Austin", "Dallas", "Houston", "San Antonio", "Fort Worth", "Plano", "Frisco", "El Paso"],
    metaClaim: "Documented here: a cost per lead cut from $86 to $3.91 in El Paso.",
    lede: {
      "meta-ads":
        "Texas is the one state on this site with a published client behind it. The El Paso account went from $86 a lead to $3.91, and the case study shows the screenshot and the caveats.",
      seo: "There is no Texas market, there are five of them, and a clinic in Plano is not competing with one in El Paso. The pages and the profile have to be built for the metro you are actually in.",
    },
    marketRead:
      "Texas is big enough that treating it as one market is the first mistake. Dallas and Austin have chain-level competition and auction prices to match, Houston is enormous and fragmented by neighbourhood, and El Paso costs a fraction of either. People keep arriving in all of them, which means there is a steady supply of patients with no clinic and no loyalty to one.",
    pains: [
      {
        q: "We opened a second location and the marketing stopped working.",
        a: {
          "meta-ads":
            "Usually one campaign covering both catchments, so the budget drifts to whichever location is cheaper to advertise rather than whichever needs patients.",
          seo: "Almost always one page and one profile doing the work of two. Each location needs its own page, its own profile and its own reviews or neither ranks.",
        },
      },
      {
        q: "A chain opened down the road and our bookings dropped.",
        a: {
          "meta-ads":
            "Do not match their offer, which is what they want. Concentrate the budget on the one treatment where you can beat them on outcome or on access.",
          seo: "Chains are usually weak on treatment-level content because they publish one template nationally. That is the gap, and it is a page rather than a budget.",
        },
      },
      {
        q: "Our leads are cheap and they still do not book.",
        a: {
          "meta-ads":
            "Cheap leads in a cheap market are easy to buy and easy to misread. The number that matters is cost per booked consultation, not cost per form.",
          seo: "Check what the enquiry is actually asking for. Ranking for a treatment you do not want to sell produces exactly this.",
        },
      },
    ],
    straightTalk:
      "The $3.91 on this site is a Texas number from El Paso, and part of why it is that low is the market, not only the work. In Dallas the same account structure would not produce it, and I would rather say that here than let you find out in month two.",
    firstMoves: {
      "meta-ads": [
        "Separate the metros. One campaign covering Dallas and El Paso optimises for the cheap one and starves the one you care about.",
        "Verify the tracking before anything else, with one test booking followed from your form into Ads Manager.",
        "Pick the single treatment worth concentrating budget on in your metro, and say out loud which ones we are not advertising.",
      ],
      seo: [
        "One page and one Google Business Profile per location, with its own reviews. This is the most common Texas fault and the easiest to fix.",
        "Build treatment pages for your metro rather than for Texas, because nobody searches for a medspa in Texas.",
        "Check what the chains near you have published at treatment level. It is usually a national template, which is the opening.",
      ],
    },
    localFaqs: {
      "meta-ads": [
      {
        q: "Will the El Paso result repeat in Dallas or Austin?",
        a: "No, and anyone who tells you it will is selling you something. El Paso is a cheaper auction than either. What transfers is the method that produced it: fix the measurement, narrow the audience, then fix the creative, in that order. The published case says plainly that $3.91 was the winning campaign of 35 and rested on 27 leads.",
      },
      {
        q: "Our clinic is in a smaller Texas city. Is that a disadvantage?",
        a: "It is usually an advantage on cost and a limit on volume. A thinner auction means cheaper attention; a smaller population means a ceiling you can hit. The El Paso account on this site is exactly that trade, and the published numbers show both sides of it.",
      },
      ],
      seo: [
      {
        q: "Should we build pages for every Texas city we serve?",
        a: "Only for the ones you have a location in. A page for a city you can reach but do not operate in is the kind Google treats as a doorway, and it puts the pages that do work at risk. Where patients travel to you, the answer is a radius in the targeting and an honest page about where you actually are.",
      },
      {
        q: "Is it worth ranking for Texas as a whole?",
        a: "No. Nobody searches for a medspa in Texas, they search for one in their suburb. State-level terms look impressive in a report and bring enquiries from four hours away. The metro and the neighbourhood are the units that convert.",
      },
      ],
    },
    cities: [
      {
        slug: "el-paso",
        name: "El Paso",
        tier: "emerging-market",
        caseSlug: "scalp-shop",
        metaClaim: "The published $86 to $3.91 cost per lead case was run here.",
        lede: {
          "meta-ads":
            "The one US city on this site with a published client behind it. A hair and scalp clinic here went from $86 a lead to $3.91, and you can read the screenshot and the limits of it.",
          seo: "A market thin enough that the local result is genuinely winnable, and close enough to the border that the language your pages are written in is a real decision rather than an afterthought.",
        },
        marketRead:
          "El Paso is a large city that behaves like a smaller one: fewer clinics than its population suggests, a long border catchment, and a noticeably cheaper advertising auction than the Texas Triangle. Spanish is not a secondary consideration here. A clinic that answers in both languages and says so is competing on something the chains are slow to copy.",
        pains: [
          {
            q: "Our costs are low but the volume is not there.",
            a: {
              "meta-ads":
                "A thin auction gives you cheap attention and a hard ceiling. Once the audience is covered, more budget buys frequency rather than people.",
              seo: "Thin demand ranks easily, so the work shifts from winning the position to widening what you rank for, treatment by treatment.",
            },
          },
          {
            q: "Half our enquiries come in Spanish.",
            a: {
              "meta-ads":
                "Then run Spanish creative as its own ad set, written rather than translated, with the reply ready in the same language the ad was in.",
              seo: "Then you need real Spanish pages with hreflang set, not a translate widget. Most clinics here do not have them, which is the whole opportunity.",
            },
          },
          {
            q: "We get enquiries from people who will not travel to us.",
            a: {
              "meta-ads":
                "Set the radius by how far someone will actually drive for the treatment, which is different for a first consultation than for a follow up.",
              seo: "Name your neighbourhood and your cross streets on the page. Vague location copy pulls enquiries from the wrong side of a long city.",
            },
          },
        ],
        straightTalk:
          "The $3.91 came out of this market, and the market is part of the reason. That makes El Paso the fairest place on this site to judge me, because you can compare your own numbers with a documented account in your own city.",
        firstMoves: {
          "meta-ads": [
            "Read the published El Paso case first and decide whether the method looks like something you want. It is the whole argument.",
            "Fix measurement before touching the budget. On the documented account that step alone took the cost per lead from $86 to roughly $14.",
            "Decide the Spanish question deliberately, and run it as its own ad set if the answer is yes.",
          ],
          seo: [
            "Claim and finish the Google Business Profile, services listed individually, which in a market this size is most of local search.",
            "Publish Spanish treatment pages with hreflang. Most competing clinics here have none.",
            "Name the neighbourhood on the page, because El Paso is long and patients sort by drive time.",
          ],
        },
        localFaqs: {
          "meta-ads": [
          {
            q: "You have actually worked in El Paso?",
            a: "Yes, and it is the only US city where I can say that and show you the account. The Scalp Shop case study carries the Ads Manager screenshot, the date range, the sample size and the caveat that $3.91 was the best of 35 campaigns rather than a blended average. It is a hair and scalp clinic rather than a medspa, which the case says too.",
          },
          {
            q: "Can you reach patients from across the border?",
            a: "Meta's targeting can, and whether you should is a business question rather than a technical one: appointment times, payment and follow-up care all get harder. I would rather map your current patient list first and target where your bookings actually come from.",
          },
          ],
          seo: [
          {
            q: "Do Spanish language pages really matter here?",
            a: "In El Paso, yes, more than almost anywhere else I would build. A meaningful share of searches happen in Spanish and most clinic sites answer none of them, so the pages face far less competition than their English equivalents. Built properly means real pages with hreflang, not a translation widget.",
          },
          {
            q: "We compete with clinics in Las Cruces and across the border.",
            a: "Then your pages should be explicit about where you are and what is quick to reach. Proximity drives local results, so the clinic that names its neighbourhood and its cross streets wins the searches that are genuinely yours rather than fighting for ones that are not.",
          },
          ],
        },
      },
      {
        slug: "austin",
        name: "Austin",
        tier: "growth-metro",
        areas: ["Downtown", "West Lake Hills", "Domain", "South Congress", "Round Rock", "Cedar Park"],
        metaClaim: "Built for a metro where a large share of patients moved here recently.",
        lede: {
          "meta-ads":
            "Austin keeps gaining people who have no clinic and no loyalty to one. Most local advertising here is written as though everyone already knows the brand, which leaves the cheapest demand in the market unclaimed.",
          seo: "Someone who moved to Austin this year searches for a clinic the way they search for a dentist: near me, now, with reviews. That is a winnable search and it is not the one most clinic sites are built for.",
        },
        marketRead:
          "Austin has two populations buying aesthetics: established residents with a clinic they already use, and a steady inflow of people choosing one for the first time. The second group is where a newer clinic can win, because nothing about reputation or review count is settled for them yet. Competition is real but the chains have not locked the market the way they have in Dallas.",
        pains: [
          {
            q: "Our cost per lead is creeping up every quarter.",
            a: {
              "meta-ads":
                "More clinics are bidding than last year. The answer is a sharper offer rather than a higher bid, and creative replaced before fatigue shows.",
              seo: "This is the argument for owning the organic result now. The auction gets dearer every year; a treatment page does not.",
            },
          },
          {
            q: "We have 20 reviews and the clinic next door has 300.",
            a: {
              "meta-ads":
                "Ads can carry you while the reviews build, but put the social proof you do have in the creative rather than hiding it.",
              seo: "Review velocity matters more than total here. A steady recent stream reads as a clinic that is busy now, which is what the map pack rewards.",
            },
          },
          {
            q: "People book a consultation then ghost us.",
            a: {
              "meta-ads":
                "Often an offer that promised something the consultation does not deliver. The fix is in the ad and the confirmation sequence, not the bid.",
              seo: "Usually a page that never says what the visit involves or what it costs. Answering both filters out the people who were never going to attend.",
            },
          },
        ],
        straightTalk:
          "If you are new here and competing on reviews, you will lose that fight for a year. Compete on being the clearest answer for one treatment instead, and let the reviews accumulate behind it.",
        firstMoves: {
          "meta-ads": [
            "Build one campaign aimed at people new to Austin rather than at the whole metro. It is the cheapest audience in this market.",
            "Verify tracking end to end, with one test booking followed into Ads Manager.",
            "Put whatever social proof you have into the creative, even if it is twelve reviews and a named practitioner.",
          ],
          seo: [
            "Fix the Google Business Profile, then start a deliberate review routine. Velocity is the gap to the incumbents, not content.",
            "Build the treatment pages people search with Austin attached, and say what a visit involves and roughly what it costs.",
            "Check whether AI assistants name you when asked for a recommendation here. In a newcomer market that answer gets acted on.",
          ],
        },
        localFaqs: {
          "meta-ads": [
          {
            q: "Is Austin too competitive for a small clinic now?",
            a: "Less than it looks. The clinics with the biggest budgets are advertising to the whole metro, which means they are paying to reach people who already have a clinic. A narrower campaign aimed at recent arrivals and one treatment is cheaper and converts better than a broad one you cannot fund.",
          },
          {
            q: "Does the tech industry audience here change anything?",
            a: "Mainly in the creative. A market with a lot of transplants on good incomes responds to specifics and detail rather than to urgency and discounts, and it is unusually quick to spot a stock photo. The offer can be less aggressive here than it needs to be elsewhere.",
          },
          ],
          seo: [
          {
            q: "We are new in Austin. Can we rank against clinics with hundreds of reviews?",
            a: "For the broadest term, not soon. For a specific treatment plus a part of the city, often yes within a quarter, because those pages mostly do not exist. Reviews decide the map pack and content decides the treatment search, so the honest plan runs both and expects them to pay off at different speeds.",
          },
          {
            q: "Which Austin searches are actually worth having?",
            a: "The treatment plus a part of town, and the comparison searches people run before booking. The broad near me term for the whole metro is contested by clinics with a decade of reviews, and it converts worse than you would think because the drive is often implausible.",
          },
          ],
        },
      },
      {
        slug: "dallas",
        name: "Dallas",
        tier: "ultra-competitive",
        areas: ["Uptown", "Highland Park", "Preston Hollow", "Plano", "Frisco", "Southlake"],
        metaClaim: "For a metro where chains and high auction prices are the real constraint.",
        lede: {
          "meta-ads":
            "Dallas is a chain market with the auction prices to match. Outspending them is not a plan, so the work is being the obvious choice for one treatment rather than a cheaper version of everyone else.",
          seo: "The map pack here is held by clinics with a decade of reviews. The winnable ground is treatment-level content and the AI answer, where a clear page can be cited ahead of a bigger clinic with a vaguer site.",
        },
        marketRead:
          "Dallas and its northern suburbs are among the most heavily marketed aesthetics markets in the country. Chains run always-on campaigns, the same three offers circulate, and a single clinic bidding broadly simply funds the auction. What is not saturated is treatment-level depth: most competitors publish a thin page per service and a lot of stock photography.",
        pains: [
          {
            q: "We are spending more than last year for fewer bookings.",
            a: {
              "meta-ads":
                "Rising frequency against falling click-through in a crowded auction. It reads as an audience problem and it is almost always creative.",
              seo: "Paid costs here rise every year by default. Organic is the only channel where last year's work still pays this year.",
            },
          },
          {
            q: "Everyone is running the same offer and ours gets ignored.",
            a: {
              "meta-ads":
                "Then stop running theirs. Pick the treatment where your practitioner or your access genuinely beats a chain and concentrate on it.",
              seo: "Depth is the differentiator chains do not copy quickly. A page that answers the real questions outranks a template.",
            },
          },
          {
            q: "Our brand name gets bookings and nothing else does.",
            a: {
              "meta-ads":
                "Branded demand caps out. Ads exist to reach the people who have not heard of you, which is most of this metro.",
              seo: "You are visible only to people already looking for you. Treatment pages are how you get found by people who are not.",
            },
          },
        ],
        straightTalk:
          "In this metro I would rather run one treatment properly on a modest budget than five badly on a large one. If you want presence across every service you offer, you are funding the chains' auction and calling it marketing.",
        firstMoves: {
          "meta-ads": [
            "Pull every competitor in your catchment from the Meta Ad Library and find the offer none of them is making.",
            "Rebuild around one treatment, with the budget concentrated and the others explicitly paused.",
            "Put creative on a replacement schedule now, before fatigue shows up in the cost per enquiry.",
          ],
          seo: [
            "Audit your treatment pages against the three clinics taking your bookings, page by page. The gap is usually depth, not keywords.",
            "Check whether AI assistants name you when asked to compare providers in Dallas, then fix the pages that decide that answer.",
            "Work reviews continuously, because against a decade-old incumbent recency is the only review number you can move.",
          ],
        },
        localFaqs: {
          "meta-ads": [
          {
            q: "How do we compete with the chains' budgets here?",
            a: "By not competing with their budget. A chain spreads spend across every service and every location it owns, so its spend on one treatment in your catchment is smaller than its total suggests. Concentrating everything you have on that single treatment is the one arithmetic that works in your favour.",
          },
          {
            q: "Should we advertise across Dallas and Fort Worth?",
            a: "Only if you have a location in both. They are a single statistical metro and two separate practical ones, and a radius spanning them pays to reach people who will never make the drive. One tight radius per location beats one wide radius across two.",
          },
          ],
          seo: [
          {
            q: "Is ranking in Dallas realistic for an independent clinic?",
            a: "Not for the broadest term, and I will not pretend otherwise. For a specific treatment, for a suburb, and for the AI answer, yes. Those are the searches with buying intent anyway, and they are the ones the chains' national templates answer worst.",
          },
          {
            q: "We are in Plano or Frisco, not Dallas proper. Which do we target?",
            a: "Your own suburb, first and almost exclusively. Those searches are cheaper to win, the drive is plausible, and they convert better than the Dallas ones. A Dallas page makes sense once the suburb is genuinely won, not before.",
          },
          ],
        },
      },
      {
        slug: "houston",
        name: "Houston",
        tier: "growth-metro",
        areas: ["River Oaks", "The Woodlands", "Memorial", "Katy", "Sugar Land", "Heights"],
        metaClaim: "Built for a city where the catchment is a drive time, not a city limit.",
        lede: {
          "meta-ads":
            "Houston is big enough that targeting the city is close to meaningless. Your real audience is a drive time around your door, and getting that radius right matters more here than any bidding decision.",
          seo: "A patient in Katy is not searching the same way as one in River Oaks, and one page for Houston serves neither. The neighbourhood is the unit that works here.",
        },
        marketRead:
          "Houston is enormous, sprawling and fragmented by neighbourhood, with very different incomes and very different traffic between them. The practical consequence is that the city name is the wrong target for both channels: people search and travel locally, so a clinic in The Woodlands and one in Sugar Land are not really competitors even though both are in Houston.",
        pains: [
          {
            q: "We get enquiries from people 40 minutes away who never show up.",
            a: {
              "meta-ads":
                "The radius is set by the city rather than by a realistic drive. Tighten it and the cost per booked consultation usually falls even if cost per lead rises.",
              seo: "Your page probably says Houston and nothing more specific. Naming the neighbourhood and the cross streets sorts the enquiry before it arrives.",
            },
          },
          {
            q: "Our bookings are seasonal in a way we cannot explain.",
            a: {
              "meta-ads":
                "Compare a month with the same month last year rather than with last month, or ordinary seasonality will read as campaign performance.",
              seo: "Treatment demand genuinely moves through the year here. The fix is content that covers more of the calendar, not panic in a slow month.",
            },
          },
          {
            q: "We rank for Houston but not for our own area.",
            a: {
              "meta-ads":
                "Ads can cover the local gap immediately while the organic work catches up, targeted on your actual catchment.",
              seo: "A citywide page cannot win a neighbourhood search. The page for where you are is usually the fastest ranking you will get.",
            },
          },
        ],
        straightTalk:
          "Houston rewards a small radius and punishes a big one. If you are advertising to the whole metro on a single clinic's budget, most of what you are paying for cannot reach you through the traffic.",
        firstMoves: {
          "meta-ads": [
            "Reset the radius to a realistic drive time for the treatment, then measure cost per booked consultation rather than cost per lead.",
            "Verify tracking end to end before any budget moves.",
            "Split creative by neighbourhood where the incomes and the offers genuinely differ.",
          ],
          seo: [
            "Build the page for your own part of Houston first. It will rank faster than anything aimed at the city.",
            "Finish the Google Business Profile with accurate hours and services, because near me is how this city searches.",
            "Add the treatment pages people search with your neighbourhood attached rather than with Houston.",
          ],
        },
        localFaqs: {
          "meta-ads": [
          {
            q: "Should we target all of Houston?",
            a: "Almost never. Traffic makes a 40 minute drive a real decision, so a citywide radius buys enquiries that cannot practically attend. I would rather pay more per lead inside a tight radius and more of them turn up.",
          },
          {
            q: "Our two Houston locations compete with each other in the auction.",
            a: "That is real and fixable. Overlapping radii mean you bid against yourself and pay more for both. Separate campaigns, separate catchments, with the overlap assigned to whichever location you actually want the patient to attend.",
          },
          ],
          seo: [
          {
            q: "Do we need a page for every Houston neighbourhood?",
            a: "No. One page for where you actually are, and pages for neighbourhoods only where you have a location or a genuine concentration of patients. Pages for every suburb you can reach is the doorway pattern, and it puts the pages that work at risk.",
          },
          {
            q: "Can one Houston site rank for several neighbourhoods?",
            a: "Yes, where you genuinely serve them and each gets a real page with its own content, its own map and its own reason to exist. What does not work is the same page duplicated with the neighbourhood name swapped, which is the pattern Google treats as a doorway.",
          },
          ],
        },
      },
    ],
  },
  {
    slug: "arizona",
    name: "Arizona",
    region: "Southwest",
    timeZone: "Mountain, and no daylight saving",
    tier: "growth-metro",
    areas: ["Phoenix", "Scottsdale", "Tucson", "Mesa", "Chandler", "Gilbert"],
    metaClaim: "Scottsdale is a chain market, the rest of the valley is not. Different work.",
    lede: {
      "meta-ads":
        "Arizona is really two markets: Scottsdale, where you are bidding against chains and destination clinics, and the rest of the valley, where the auction is still reasonable.",
      seo: "Arizona does not change its clocks, which quietly shifts when your ads and your inbox are busy relative to the coasts. The bigger decision is whether you are competing in Scottsdale's market or your own.",
    },
    marketRead:
      "The Phoenix valley has been gaining residents and clinics for a decade, and Scottsdale has become a destination aesthetics market with pricing and competition to match. Ten miles away in Mesa or Chandler the same treatment is a different business: fewer chains, cheaper attention, and patients who are choosing locally rather than shopping a reputation.",
    pains: [
      {
        q: "We are near Scottsdale and our costs look like Scottsdale's.",
        a: {
          "meta-ads":
            "Check the radius. Most valley accounts are quietly advertising into Scottsdale, paying its auction prices for patients who would never drive out.",
          seo: "If your pages are written to compete with Scottsdale clinics, you are chasing terms you cannot win instead of the ones next door.",
        },
      },
      {
        q: "Winter is busy and summer collapses.",
        a: {
          "meta-ads":
            "Seasonal population here is real. Build a campaign for the season rather than reading the drop as a campaign failure.",
          seo: "Plan content against the calendar. The slow months are when you build the pages that pay off in the busy ones.",
        },
      },
      {
        q: "Patients compare us with destination clinics.",
        a: {
          "meta-ads":
            "Then compete on access rather than prestige: how soon they can be seen, and who actually performs the treatment.",
          seo: "Say who does the treatment and what the visit involves. Destination clinics are often vaguest exactly there.",
        },
      },
    ],
    straightTalk:
      "If you are not in Scottsdale, the most expensive mistake available to you is advertising as though you are. Half the valley accounts I would look at are funding a market they cannot reach.",
    firstMoves: {
      "meta-ads": [
        "Check whether your radius is paying Scottsdale prices for patients who will not travel.",
        "Verify tracking, then split the seasonal campaign from the always-on one.",
        "Lead on access and the named practitioner rather than on prestige.",
      ],
      seo: [
        "Target your own part of the valley before anything that competes with Scottsdale.",
        "Finish the Google Business Profile, then build the treatment pages your suburb searches for.",
        "Use the slow season to publish, because rankings bought in summer pay in winter.",
      ],
    },
    localFaqs: {
      "meta-ads": [
      {
        q: "Does Arizona not changing its clocks affect campaigns?",
        a: "In a small, practical way. For part of the year you share business hours with the Pacific coast and for part with the Mountain states, which moves when your enquiries arrive and when your team needs to be ready to answer. It matters for scheduling delivery and reply cover, not for targeting.",
      },
      {
        q: "How should we handle the winter visitor season?",
        a: "As its own campaign with its own offer and its own budget, running inside the window rather than all year. Then compare each month against the same month last year, so a seasonal drop is not read as a campaign failure and a seasonal rise is not read as skill.",
      },
      ],
      seo: [
      {
        q: "Should a Mesa or Chandler clinic target Scottsdale terms?",
        a: "Only if you want to lose slowly. Scottsdale searches are dominated by clinics with destination budgets and long review histories. Your own suburb's searches are cheaper to win, convert better because the drive is plausible, and nobody is seriously contesting them.",
      },
      {
        q: "Do we need separate pages for Phoenix and Scottsdale?",
        a: "Only if you operate in both. If you have one location, you get one location page and the targeting does the rest. Two pages for one clinic under two city names is the duplicate pattern, and it usually ends with neither ranking.",
      },
      ],
    },
    cities: [
      {
        slug: "phoenix",
        name: "Phoenix",
        tier: "growth-metro",
        areas: ["Arcadia", "Biltmore", "Ahwatukee", "Desert Ridge", "Downtown"],
        metaClaim: "A growing metro where the newcomer audience is still the cheapest one.",
        lede: {
          "meta-ads":
            "Phoenix keeps adding residents who have not chosen a clinic yet. That audience is cheaper than the one already deciding between two incumbents, and most local advertising ignores it.",
          seo: "Near me searches across a spread-out metro are decided by your Google Business Profile far more than by your website, and most clinic profiles here are half finished.",
        },
        marketRead:
          "Phoenix proper is a growth market rather than a saturated one: a large, spread-out metro gaining people steadily, with competition concentrated in a few affluent pockets rather than evenly. For most of the city the constraint is being found at all, not being outbid.",
        pains: [
          {
            q: "We are invisible outside our own neighbourhood.",
            a: {
              "meta-ads":
                "Which is usually correct and fixable: a tight radius around the clinic is where your money works, and the rest was never realistic.",
              seo: "Proximity drives local results, so visibility falls off fast with distance. Widening it is a profile and content job, not a budget one.",
            },
          },
          {
            q: "Our ads do well and our Google listing does nothing.",
            a: {
              "meta-ads":
                "Then paid is carrying a gap rather than solving it, and you are renting demand you could be earning.",
              seo: "Nearly always an unfinished profile: wrong categories, treatments not listed as services, old photos, no review replies.",
            },
          },
          {
            q: "New patients ask questions our site already answers.",
            a: {
              "meta-ads":
                "They have not read it. Put the answer in the ad, because the question being asked is the objection costing you bookings.",
              seo: "If people ask it, the page is not answering it clearly enough to be found or read. That is a structure problem.",
            },
          },
        ],
        straightTalk:
          "In Phoenix the cheapest win available to most clinics is not an ad account at all. It is finishing the Google Business Profile properly, and that takes a week.",
        firstMoves: {
          "meta-ads": [
            "Tighten the radius to a realistic drive, then measure cost per booked consultation.",
            "Build the newcomer campaign separately from the general one.",
            "Verify tracking with a test booking before any budget decision.",
          ],
          seo: [
            "Finish the Google Business Profile completely. In this metro it decides most of what you get.",
            "Start a deliberate review routine, because recency is what the map pack reads.",
            "Add the treatment pages your own part of the city searches for.",
          ],
        },
        localFaqs: {
          "meta-ads": [
          {
            q: "What budget does a Phoenix clinic need to start?",
            a: "Enough to get one objective past the learning phase rather than four objectives nowhere. I will not quote a figure without seeing your treatment prices and your catchment, because the honest number depends on both. The audit tells you, and it costs nothing.",
          },
          {
            q: "How far will patients drive to us in the valley?",
            a: "Less than owners expect, and it depends entirely on the treatment. A first consultation is a short drive; a course someone is committed to stretches further. I set the radius from your existing patient list rather than from the metro boundary.",
          },
          ],
          seo: [
          {
            q: "What is the single highest-value fix for a Phoenix clinic?",
            a: "The Google Business Profile, almost every time: correct primary category, every treatment listed as a service, recent photos, accurate hours, and replies on reviews. In a spread-out metro where people search near me, that profile is doing more work than your homepage.",
          },
          {
            q: "We rank well but get few calls from the listing.",
            a: "Usually a profile that ranks and does not convert: no recent photos, no services listed, questions unanswered, hours wrong on holidays. The listing is a storefront, and in a spread-out metro it is the one most patients actually see.",
          },
          ],
        },
      },
      {
        slug: "scottsdale",
        name: "Scottsdale",
        tier: "ultra-competitive",
        areas: ["Old Town", "North Scottsdale", "McCormick Ranch", "DC Ranch", "Gainey Ranch"],
        metaClaim: "A destination aesthetics market: chains, high auction prices, and comparison shoppers.",
        lede: {
          "meta-ads":
            "Scottsdale is a destination market, which means you are advertising against chains and against clinics people fly in for. Concentration beats coverage here by a wide margin.",
          seo: "Patients here compare three or four clinics before they book, and increasingly they ask an AI assistant to do the comparing. Being the clearest, most specific page is how you win that.",
        },
        marketRead:
          "Scottsdale has one of the densest concentrations of aesthetic clinics in the Southwest, a seasonal influx of affluent visitors, and marketing budgets that reflect both. Patients shop deliberately and read a lot before booking. The usual failure is a clinic trying to be present for every treatment on a budget that can only credibly win one.",
        pains: [
          {
            q: "Our cost per enquiry doubled in two years.",
            a: {
              "meta-ads":
                "That is the market, not you. The response is a sharper offer and faster creative replacement, not a higher bid against a chain.",
              seo: "And it will keep rising. Organic is the only channel here where last year's investment still works this year.",
            },
          },
          {
            q: "Patients price shop us against four other clinics.",
            a: {
              "meta-ads":
                "Then give them something to compare that is not price: the practitioner, the protocol, the follow up. Put it in the ad.",
              seo: "Publish the comparison yourself, honestly. The clinic that answers what it costs and who it suits wins the shopper who was going to ask anyway.",
            },
          },
          {
            q: "We are spread across six treatments and lead on none.",
            a: {
              "meta-ads":
                "Pick one. A chain's spend on any single treatment in your catchment is far smaller than its total, and that is the gap you can afford.",
              seo: "Depth on one treatment outranks shallow pages on six, and it is the thing a national template cannot match.",
            },
          },
        ],
        straightTalk:
          "You will not outspend a chain in Scottsdale and you do not need to. Their budget is spread across every service and every location they own; yours can sit entirely behind one treatment in one city.",
        firstMoves: {
          "meta-ads": [
            "Pull every competitor in the catchment from the Meta Ad Library and find the offer nobody is making.",
            "Concentrate the whole budget behind one treatment and pause the rest explicitly.",
            "Set a creative replacement schedule before fatigue appears, because here it appears fast.",
          ],
          seo: [
            "Audit your treatment pages against the clinics actually taking your bookings, page by page.",
            "Check what AI assistants say when asked to compare Scottsdale providers, then fix what decides that answer.",
            "Publish the specifics shoppers want: who performs it, what it costs, who it does not suit.",
          ],
        },
        localFaqs: {
          "meta-ads": [
          {
            q: "Is Scottsdale worth advertising in at these costs?",
            a: "If your average treatment value is high and your consultation converts, yes, because the patients are here and they are spending. If your margin per patient is thin, this is the market where that gets exposed fastest, and I would say so before you commit a budget.",
          },
          {
            q: "Our audience here is partly visitors. Does that work on Meta?",
            a: "To a degree, using location and behaviour signals plus an offer that only makes sense to someone here briefly. The targeting is never a clean split, so the offer does the filtering the targeting cannot, and the campaign is judged on booked appointments rather than enquiry volume.",
          },
          ],
          seo: [
          {
            q: "How do we get recommended by AI assistants in this market?",
            a: "By publishing the things an assistant needs to say something specific about you: who performs the treatment and their credentials, what a visit involves, honest price ranges, and who the treatment is not for. Clinics competing on prestige are usually vaguest exactly there, which is the opening.",
          },
          {
            q: "Is it worth publishing our prices in this market?",
            a: "In Scottsdale, yes, as ranges with what changes them. Patients here compare three or four clinics and will find a price somewhere. A page that answers it honestly loses the enquiries that were never going to book and wins the shopper who was going to ask your receptionist anyway.",
          },
          ],
        },
      },
    ],
  },
  {
    slug: "new-mexico",
    name: "New Mexico",
    region: "Southwest",
    timeZone: "Mountain",
    tier: "emerging-market",
    areas: ["Albuquerque", "Santa Fe", "Las Cruces"],
    metaClaim: "One real metro, an affluent arts town, and a border city that shops in El Paso.",
    lede: {
      "meta-ads":
        "New Mexico has one real metro, one wealthy arts town and a border city whose patients often cross into Texas. Which of those three you are in changes everything.",
      seo: "Albuquerque, Santa Fe and Las Cruces are three different markets. The local result in each is thin enough to own, which is rare and worth moving on.",
    },
    marketRead:
      "Albuquerque is the only market with real scale, Santa Fe has unusual wealth and a tourist season for a town its size, and Las Cruces sits close enough to El Paso that a good deal of its demand leaks across the state line. Clinic competition statewide is light, which makes local search genuinely winnable and paid media a question of whether the audience is big enough.",
    pains: [
      {
        q: "Our patients go to El Paso or Phoenix for treatments.",
        a: {
          "meta-ads":
            "Then advertise what they will have locally rather than paying to argue against a trip they have already decided to make.",
          seo: "Capture the searches with your own city attached. Those come from people who intend to stay.",
        },
      },
      {
        q: "There is not much search volume here.",
        a: {
          "meta-ads":
            "Which caps the campaign rather than disqualifying it. A small budget on one objective is the honest shape.",
          seo: "Thin volume still ranks easily, so a modest amount of work can own the whole local result for years.",
        },
      },
      {
        q: "Santa Fe and Albuquerque behave nothing alike.",
        a: {
          "meta-ads":
            "They do not, so do not run them together. Santa Fe carries a season and higher incomes; Albuquerque is steady and price-aware.",
          seo: "Two sets of pages. A combined one will read as written for neither.",
        },
      },
    ],
    straightTalk:
      "New Mexico is a market where I will sometimes tell you the ad budget belongs in local search instead. The demand is real and finite, and the cheapest way to capture it is usually a finished Google Business Profile.",
    firstMoves: {
      "meta-ads": [
        "Check the addressable audience in your city before committing a budget, and plan for a ceiling.",
        "Advertise only what patients will genuinely have locally rather than travel for.",
        "Run Spanish creative as its own ad set if your enquiries arrive in Spanish, which in Las Cruces they often do.",
      ],
      seo: [
        "Claim the local result while it is thin, which in all three cities it currently is.",
        "Name your own city consistently rather than New Mexico.",
        "Publish Spanish pages where your market needs them, with hreflang set properly.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is there enough demand in New Mexico for paid campaigns?",
          a: "In Albuquerque usually yes, on a modest budget. In Santa Fe seasonally. In Las Cruces it depends how much of your catchment already drives to El Paso. The audit sizes it before you commit, and sometimes the answer is to spend on search instead.",
        },
        {
          q: "Should a Las Cruces clinic target El Paso?",
          a: "Only if you are genuinely competing for patients who would otherwise cross the line, and even then it is an expensive argument to win. Capturing the local demand that wants to stay is cheaper and converts better.",
        },
      ],
      seo: [
        {
          q: "Can a New Mexico clinic rank first locally?",
          a: "Realistically, yes, in all three cities. There is very little competing treatment-level content, so a finished profile plus a handful of genuinely useful pages can own the local result inside a quarter and then hold it cheaply.",
        },
        {
          q: "Do we need Spanish pages?",
          a: "In Las Cruces and much of Albuquerque, if a meaningful share of your enquiries arrive in Spanish, then yes, as real pages with hreflang rather than a widget. Most competing sites have none, so the pages face almost no competition.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "oklahoma",
    name: "Oklahoma",
    region: "Southwest",
    timeZone: "Central",
    tier: "emerging-market",
    areas: ["Oklahoma City", "Tulsa", "Edmond", "Norman"],
    metaClaim: "Two metros of similar size a hundred miles apart: pick one, do not average them.",
    lede: {
      "meta-ads":
        "Oklahoma has two metros of similar size a hundred miles apart. A campaign covering both drifts to whichever is cheaper rather than whichever needs patients.",
      seo: "Oklahoma City and Tulsa are separate results with separate competitors, and Edmond and Norman are separate again. The city is the unit that works.",
    },
    marketRead:
      "Oklahoma City and Tulsa are unusually similar in size and roughly a hundred miles apart, with no shared catchment, and the affluent suburbs of each behave differently again. Clinic competition is modest and price sensitivity is real. The local result is winnable, and the common error is a statewide campaign that reports an average meaning nothing.",
    pains: [
      {
        q: "Our reporting averages two cities and tells us nothing.",
        a: {
          "meta-ads":
            "Because one campaign covers both metros. Split them and the answer appears within a fortnight.",
          seo: "Separate city pages do the same thing and let Search Console show you where demand actually sits.",
        },
      },
      {
        q: "Patients ask the price first, every time.",
        a: {
          "meta-ads":
            "Then qualify in the ad rather than after it. The enquiry you avoid is cheaper than the one you cannot convert.",
          seo: "Answer price on the page as a range with what moves it. It filters before your front desk has to.",
        },
      },
      {
        q: "The affluent suburbs behave differently from the city.",
        a: {
          "meta-ads":
            "They do, so target Edmond or Norman specifically rather than the metro and watch the cost per booking fall.",
          seo: "A suburb page outranks a metro page for the people who live there, and they are the ones who will attend.",
        },
      },
    ],
    straightTalk:
      "If you are in Edmond or Norman and marketing as Oklahoma City, you are competing with every clinic in the metro for patients who live minutes from you. Naming your own suburb is free and changes the price of every booking.",
    firstMoves: {
      "meta-ads": [
        "Split Oklahoma City and Tulsa into separate campaigns with separate budgets.",
        "Target your own suburb rather than the metro if that is where your patients live.",
        "Qualify on price in the creative rather than leaving it to the first call.",
      ],
      seo: [
        "Name your own city and suburb consistently rather than the state.",
        "Publish price ranges, because this market asks first and will find a number somewhere.",
        "Claim the local result while competition is still modest.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Can one campaign cover Oklahoma City and Tulsa?",
          a: "It can run, and it will quietly favour whichever metro delivers cheaper impressions rather than whichever needs patients. They share no catchment at a hundred miles apart, so two campaigns is the only structure that produces reporting you can act on.",
        },
        {
          q: "Is this a price-sensitive market?",
          a: "More than the coasts, yes, which changes the creative rather than the mechanics. Leading with access and a clear range outperforms leading with prestige, and qualifying in the ad saves your team conversations that were never going to convert.",
        },
      ],
      seo: [
        {
          q: "Which Oklahoma searches are worth having?",
          a: "Your city, and your suburb if you are in one. Edmond or Norman plus the treatment is specific, winnable and reflects where patients actually live. Statewide terms barely exist and would bring enquiries a hundred miles away.",
        },
        {
          q: "Is publishing prices wise here?",
          a: "In this market, yes. Price is the first question, so answering it on the page as a range with what changes it costs you the enquiries that were never going to book and saves your front desk the same conversation daily.",
        },
      ],
    },
    cities: [],
  },
];
