import type { StateMarket } from "../usa-locations";

/** Southeast. Florida is the second most contested aesthetics market in the country. */
export const southeast: StateMarket[] = [
  {
    slug: "florida",
    name: "Florida",
    region: "Southeast",
    timeZone: "Eastern, with the panhandle on Central",
    tier: "ultra-competitive",
    areas: ["Miami", "Tampa", "Orlando", "Fort Lauderdale", "Boca Raton", "Naples", "Jacksonville", "West Palm Beach"],
    metaClaim: "The second most contested aesthetics market in the country, and highly seasonal.",
    lede: {
      "meta-ads":
        "Florida is the second most contested aesthetics market in the country and one of the most seasonal. Both facts have to be in the campaign structure or the reporting is fiction.",
      seo: "Miami, Tampa and Naples are separate markets with separate competitors and separate languages. There is no Florida search worth ranking for.",
    },
    marketRead:
      "Florida combines dense clinic competition, year-round aesthetics demand and a seasonal population that arrives and leaves on a schedule. Miami and the southeast coast are saturated and multilingual; Tampa and Orlando are growing fast with lighter competition; the southwest coast is wealthy, older and highly seasonal. Treating any two of those as one market is the standard mistake.",
    pains: [
      {
        q: "Our numbers look great in March and terrible in August.",
        a: {
          "meta-ads":
            "Seasonal population, not campaign performance. Compare each month against the same month last year or you will optimise against the weather.",
          seo: "Plan content against the calendar and use the quiet season to publish what the busy one will need.",
        },
      },
      {
        q: "Half our enquiries are in Spanish and we answer in English.",
        a: {
          "meta-ads":
            "Run Spanish creative as its own ad set, written rather than translated, with the reply ready in the same language.",
          seo: "Real Spanish pages with hreflang, not a widget. In South Florida that is a large share of the demand.",
        },
      },
      {
        q: "We are competing with clinics advertising constantly.",
        a: {
          "meta-ads":
            "Their budget is spread across everything. Put yours behind one treatment and one catchment, which is the only arithmetic that favours you.",
          seo: "At treatment level most of them are thin, which is where an independent clinic genuinely wins.",
        },
      },
    ],
    straightTalk:
      "If your reporting compares this month with last month, Florida's seasonality will tell you a campaign is broken when it is fine and brilliant when it is failing. Year on year is the only honest comparison in this state.",
    firstMoves: {
      "meta-ads": [
        "Re-baseline reporting year on year so seasonality stops masquerading as performance.",
        "Decide the language question deliberately and split Spanish into its own ad set if the answer is yes.",
        "Concentrate budget on one treatment in one catchment rather than covering the metro.",
      ],
      seo: [
        "Target your own metro and neighbourhood, because no useful search contains the word Florida.",
        "Publish Spanish pages properly with hreflang where your market needs them.",
        "Use the off season to build what the season will need, and judge rankings year on year.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "How should we handle the seasonal population?",
          a: "As its own campaign with its own offer, running inside the window rather than all year, and with every comparison made against the same month last year. Most Florida accounts I would look at are reading seasonality as skill in winter and failure in summer.",
        },
        {
          q: "Is it worth advertising across several Florida metros?",
          a: "Only with a location in each. Miami to Tampa is four hours, and a state-wide radius buys impressions from people who will never attend. One tight catchment per location is both cheaper and more measurable.",
        },
      ],
      seo: [
        {
          q: "Do we need Spanish language pages?",
          a: "In Miami and the southeast coast, usually yes, and done properly: real pages per language with hreflang set so Google serves the right one. In Tampa or Jacksonville it depends on your patient mix, and the honest way to decide is to look at what language your current enquiries arrive in.",
        },
        {
          q: "Is there any value in ranking for Florida terms?",
          a: "Almost none. Nobody searches for a medspa in Florida; they search in Boca Raton or South Tampa. State-level rankings produce enquiries from four hours away and look impressive in a report that nobody can act on.",
        },
      ],
    },
    cities: [
      {
        slug: "miami",
        name: "Miami",
        tier: "ultra-competitive",
        areas: ["Brickell", "Coral Gables", "Coconut Grove", "Aventura", "South Beach", "Doral"],
        metaClaim: "Saturated, multilingual and image-led: the hardest US market to enter cheaply.",
        lede: {
          "meta-ads":
            "Miami is saturated, multilingual and unusually image-led. It is the hardest US market to enter cheaply and the easiest to waste a budget in.",
          seo: "Brickell, Coral Gables and Aventura are separate results, and a meaningful share of the searching happens in Spanish. Both facts have to shape the pages.",
        },
        marketRead:
          "Miami has one of the highest clinic densities in the country, aggressive promotional marketing, a strongly visual culture and a patient base that searches in more than one language. Competitors advertise heavily and discount frequently. What is scarce here is credibility at treatment level: a great deal of polish, far less willingness to say who performs a procedure or what the real range is.",
        pains: [
          {
            q: "Every competitor is discounting and we cannot match it.",
            a: {
              "meta-ads":
                "Then do not. A discount war in Miami buys patients who leave for the next discount. Credibility and access outlast it.",
              seo: "Publish the specifics discounters avoid: the practitioner, the protocol, the honest range.",
            },
          },
          {
            q: "Our Spanish-speaking enquiries go cold.",
            a: {
              "meta-ads":
                "Usually because the ad was Spanish and the follow-up was not. Match the language all the way through or do not run it.",
              seo: "An English-only site answers none of the Spanish search demand, which here is a large share of the market.",
            },
          },
          {
            q: "We look like everyone else.",
            a: {
              "meta-ads":
                "Because the creative conventions here are so uniform. The named practitioner is the one thing a competitor cannot copy.",
              seo: "Same answer in longer form, and it is what an AI assistant needs in order to name you.",
            },
          },
        ],
        straightTalk:
          "Miami is the US market where I am most likely to say your budget is too small to enter properly. One treatment, one neighbourhood, one language, done well, or do not start.",
        firstMoves: {
          "meta-ads": [
            "Pick one treatment, one neighbourhood and one language, and fund only that.",
            "Match the language end to end, from creative through to the person replying.",
            "Replace the discount with access and the named practitioner, then measure booked consultations.",
          ],
          seo: [
            "Build real Spanish pages with hreflang if your enquiries arrive in Spanish.",
            "Publish the practitioner, the protocol and the range, which competitors here avoid.",
            "Target your neighbourhood rather than Miami, because the city term is contested by hundreds.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "What budget does Miami realistically need?",
              a: "More than most markets to achieve the same learning, because the auction is crowded and creative fatigues fast. I would rather tell you your budget suits one treatment in Coral Gables than spread it across the metro and have both of us pretend it was enough.",
            },
            {
              q: "Should we run Spanish and English in one campaign?",
              a: "No. Separate ad sets with creative written in each language, and the reply ready in whichever language the ad was in. A Spanish enquiry answered in English converts badly, and it is the most common avoidable loss in this market.",
            },
          ],
          seo: [
            {
              q: "Can a new clinic rank in Miami?",
              a: "For a neighbourhood plus a treatment, yes, within a quarter or two. For broad Miami terms, no, and those terms are dominated by clinics with years of reviews. The neighbourhood searches convert better anyway because the drive is plausible.",
            },
            {
              q: "How much does the visual side matter for SEO here?",
              a: "For conversion, a lot; for ranking, less than owners think. Real photography of your actual clinic and practitioners helps both, while stock imagery is noticed instantly in this market and quietly costs you the booking after the click.",
            },
          ],
        },
      },
      {
        slug: "tampa",
        name: "Tampa",
        tier: "growth-metro",
        areas: ["South Tampa", "Westshore", "Carrollwood", "St. Petersburg", "Clearwater", "Wesley Chapel"],
        metaClaim: "Growing fast, competitively lighter than South Florida, and full of newcomers.",
        lede: {
          "meta-ads":
            "Tampa is growing fast and is noticeably lighter in the auction than South Florida. A large share of patients here moved recently and have no clinic at all.",
          seo: "South Tampa, St. Petersburg and Wesley Chapel are separate local results, and the newcomer searching near me has no incumbent in mind.",
        },
        marketRead:
          "Tampa Bay has absorbed a decade of arrivals, many from the Northeast and the Midwest, and clinic competition has not kept pace with the population. The result is a market with real demand, moderate competition and an unusual share of patients choosing a clinic for the first time. It is also spread across a bay, which makes the drive a genuine factor.",
        pains: [
          {
            q: "We are busy but cannot predict a month.",
            a: {
              "meta-ads":
                "Seasonality plus a mixed audience. Split newcomers from established residents and the pattern becomes legible.",
              seo: "Compare year on year, and use the quiet months to publish for the busy ones.",
            },
          },
          {
            q: "People enquire from across the bay and never attend.",
            a: {
              "meta-ads":
                "The radius crosses a bridge. Tighten it and cost per booked consultation falls even if cost per lead rises.",
              seo: "Name your side of the bay on the page. Vague city copy pulls enquiries from 40 minutes away.",
            },
          },
          {
            q: "Chains are arriving and we feel it.",
            a: {
              "meta-ads":
                "Then establish the treatment you want to own now, while the auction is still reasonable.",
              seo: "And claim the local result before they do, because defending one is far cheaper than taking it back.",
            },
          },
        ],
        straightTalk:
          "Tampa is the kind of market where acting this year is worth more than acting better next year. Competition is still light enough that an established position will be expensive for a chain to dislodge.",
        firstMoves: {
          "meta-ads": [
            "Split newcomers from established residents, with separate offers.",
            "Set the radius inside the bridge rather than across the bay.",
            "Verify tracking end to end, then build toward the treatment you want to own.",
          ],
          seo: [
            "Claim your own side of the bay in the profile and the location page.",
            "Build the treatment pages people search with South Tampa or St. Petersburg attached.",
            "Start a review routine now, because a newcomer compares reviews before anything else.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Should we advertise across Tampa and St. Petersburg?",
              a: "Only with a location on both sides. The bridges turn a map-short trip into a real decision, so a bay-wide radius buys enquiries that will not attend. One side, tightly targeted, outperforms both sides loosely.",
            },
            {
              q: "How do we reach the people who just moved here?",
              a: "With a campaign built around having no clinic yet: how soon they can be seen, who they would see, what the first visit involves. In a market absorbing this many arrivals, that is the cheapest and least contested audience available.",
            },
          ],
          seo: [
            {
              q: "Is Tampa easier to rank in than Miami?",
              a: "Materially, yes. Fewer clinics are competing seriously on content, review counts are lower, and the local results are winnable with a finished profile and a handful of good treatment pages. That gap is closing, which is the argument for doing it now.",
            },
            {
              q: "Which Tampa searches are worth having?",
              a: "Your own neighbourhood plus the treatment: South Tampa, Westshore, Carrollwood. Those convert because the drive is plausible. The metro-wide term brings enquiries from across a bridge they will not cross for a consultation.",
            },
          ],
        },
      },
      {
        slug: "boca-raton",
        name: "Boca Raton",
        tier: "ultra-competitive",
        areas: ["Downtown Boca", "Mizner Park", "Delray Beach", "Highland Beach", "West Boca"],
        metaClaim: "Affluent, older and seasonal, with competition to match the treatment values.",
        lede: {
          "meta-ads":
            "Boca is affluent, older and strongly seasonal. Treatment values are high enough that a high cost per enquiry can still be comfortably profitable, which changes what a good campaign looks like.",
          seo: "This patient reads properly and asks direct questions. Specificity beats polish, and most competitors here have chosen polish.",
        },
        marketRead:
          "Boca Raton and the surrounding Palm Beach County coast combine high incomes, an older patient base with substantial lifetime value, and a seasonal swing as residents arrive for the winter. Clinic competition is dense and well funded. The common gap is credibility at treatment level rather than budget: expensive-looking sites that never name the practitioner or the range.",
        pains: [
          {
            q: "Our cost per lead is far above the benchmarks we read.",
            a: {
              "meta-ads":
                "Those benchmarks come from cheaper markets and cheaper treatments. Against your revenue per patient the number may be entirely healthy.",
              seo: "And it compounds annually, which is the argument for owning the result rather than renting attention.",
            },
          },
          {
            q: "The season ends and everything stops.",
            a: {
              "meta-ads":
                "Build a seasonal campaign that runs inside the window, and compare year on year rather than month on month.",
              seo: "Publish in the off season. Rankings earned in July are what make January work.",
            },
          },
          {
            q: "Our best patients come back for years and we market as though nobody does.",
            a: {
              "meta-ads":
                "Then the campaign is being judged on the wrong number. Acquisition cost that looks high against one visit often looks cheap against three winters.",
              seo: "Write for the returning patient as well as the new one: what maintenance looks like, and on what schedule.",
            },
          },
        ],
        straightTalk:
          "Here a high cost per lead can be perfectly healthy and a low one can be worthless. If your reporting stops at cost per lead rather than revenue per patient, you will switch off the campaign that was working.",
        firstMoves: {
          "meta-ads": [
            "Build the season as its own campaign with its own offer, then reduce rather than switch off in summer.",
            "Reinstate the phone as a measured conversion path, because this patient still uses it and most accounts no longer track it.",
            "Judge the account on the second and third visit, not the first, since lifetime value here is where the money actually is.",
          ],
          seo: [
            "Write longer and plainer. An older, careful reader converts on clarity, not on design.",
            "Get the practical access detail right: parking, entrances, accessibility, and who they will see on a follow-up.",
            "Publish in the summer for the winter, because the season arrives faster than a ranking does.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Does the older patient base change the targeting?",
              a: "It changes the creative and the channel mix more than the targeting. Longer, clearer copy outperforms short promotional creative, the phone still matters as a conversion path, and lifetime value is high enough that patience on cost per enquiry is usually justified.",
            },
            {
              q: "How do we handle the off season?",
              a: "Reduce rather than stop, and shift the message toward residents who are here year round. Switching a campaign off entirely means relearning the audience every winter, which costs more than the saving.",
            },
          ],
          seo: [
            {
              q: "Will publishing prices lose us enquiries?",
              a: "Some, and mostly the ones that were never going to book. In a market where every competitor hides the number, a range with context reads as confidence and saves your consultation slots for patients who already accept the order of magnitude.",
            },
            {
              q: "Boca Raton or Palm Beach County in our pages?",
              a: "Boca Raton, with the nearby towns named honestly. Proximity drives local results, and a county-level page competes with clinics 40 minutes away while winning nothing specific. Delray and Highland Beach belong on your page as context, not as separate pages.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "georgia",
    name: "Georgia",
    region: "Southeast",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Atlanta", "Buckhead", "Alpharetta", "Savannah", "Augusta"],
    metaClaim: "Atlanta is really a dozen suburban markets, and Buckhead is its own auction.",
    lede: {
      "meta-ads":
        "Georgia is Atlanta and then everywhere else, and Atlanta is really a dozen suburban markets stitched together by traffic. The radius decision matters more than the bid.",
      seo: "Buckhead, Alpharetta and Decatur are separate local results. A page aimed at Atlanta competes with everyone and wins nobody.",
    },
    marketRead:
      "Georgia's clinic market concentrates almost entirely in metro Atlanta, which is sprawling, traffic-bound and sharply divided by suburb. Buckhead and the northern suburbs carry the competition and the incomes; much of the rest of the metro is comparatively open. Outside Atlanta, Savannah and Augusta are small markets where a finished profile does most of the work.",
    pains: [
      {
        q: "Enquiries come from an hour away and never attend.",
        a: {
          "meta-ads":
            "Atlanta traffic makes a short map distance a long trip. Tighten the radius and judge on booked consultations.",
          seo: "Name your suburb rather than Atlanta, which sorts the enquiry before it reaches you.",
        },
      },
      {
        q: "We cannot compete with Buckhead clinics.",
        a: {
          "meta-ads":
            "You should not be trying. Their auction is a different market, and your own suburb is cheaper and closer to your patients.",
          seo: "Win your suburb's result. Proximity is an advantage their budget cannot buy away from you.",
        },
      },
      {
        q: "Our growth stalled after a strong first year.",
        a: {
          "meta-ads":
            "Usually a single saturated catchment. The next step is a second treatment or a wider radius, chosen deliberately rather than by drift.",
          seo: "Add the treatments adjacent to the one that worked, rather than more pages about the same one.",
        },
      },
    ],
    straightTalk:
      "In metro Atlanta the drive is the whole story. A clinic in Alpharetta and one in Decatur are not competitors, and any campaign that treats them as one market is paying for traffic in both senses.",
    firstMoves: {
      "meta-ads": [
        "Set the radius by drive time at the hours people actually travel, not by distance.",
        "Stop bidding into Buckhead unless you are in it.",
        "Verify tracking end to end before any budget moves.",
      ],
      seo: [
        "Target your own suburb in the profile, the titles and the location page.",
        "Build the treatment pages your suburb searches for rather than Atlanta's.",
        "Start a deliberate review routine, which in a fragmented metro is what proximity plus trust looks like.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "How wide should an Atlanta radius be?",
          a: "Narrower than the map suggests and set by drive time at the hours patients actually travel. A 20 mile radius in this metro can be a 70 minute trip at five in the afternoon, and those enquiries do not become appointments.",
        },
        {
          q: "Is it worth advertising in Savannah or Augusta?",
          a: "If you have a location there, yes, with a small budget and a tight radius. Those are thin auctions where a modest spend goes a long way, and the honest first step is usually the Google Business Profile rather than Meta.",
        },
      ],
      seo: [
        {
          q: "Should we target Atlanta or our suburb?",
          a: "Your suburb, almost always. Atlanta terms are contested metro-wide and bring enquiries from the other side of the traffic. Alpharetta, Decatur or Marietta plus the treatment is easier to win and far more likely to produce somebody who attends.",
        },
        {
          q: "We have two Atlanta locations. How should that be structured?",
          a: "A page and a Google Business Profile for each, with its own address, hours, photos and reviews, and the treatment pages shared. One combined page for two locations is the most common reason a multi-site clinic in this metro ranks for neither.",
        },
      ],
    },
    cities: [
      {
        slug: "atlanta",
        name: "Atlanta",
        tier: "growth-metro",
        areas: ["Midtown", "Decatur", "Virginia-Highland", "West Midtown", "Sandy Springs"],
        metaClaim: "A dozen suburban markets separated by traffic rather than distance.",
        lede: {
          "meta-ads":
            "Atlanta is a dozen markets separated by traffic rather than distance. Your catchment is a drive time at five in the afternoon, and that single setting decides most of your cost per booking.",
          seo: "Midtown and Decatur return different clinics. The suburb is the unit that ranks, and the city term is the one that drains a budget.",
        },
        marketRead:
          "Metro Atlanta is large, sprawling and defined by traffic. Clinic competition is real but concentrated, so a clinic outside the affluent northern corridor often faces far less competition than the metro-wide auction prices suggest. Patients choose on convenience more than almost anything else, which favours whoever is genuinely nearest and visible.",
        pains: [
          {
            q: "Our cost per booking is far worse than our cost per lead.",
            a: {
              "meta-ads":
                "Classic Atlanta symptom: cheap leads from across the metro that cannot practically attend. Tighten the radius and the gap closes.",
              seo: "Vague city-level pages do the same thing organically. Specific location copy filters it.",
            },
          },
          {
            q: "We are strong in one suburb and invisible elsewhere.",
            a: {
              "meta-ads":
                "Which is the market working normally. Fund where patients are, and add a catchment deliberately rather than widening by accident.",
              seo: "Proximity drives local results. Widening is a second location or a second page, not a bigger budget.",
            },
          },
          {
            q: "Patients book then cancel because of the drive.",
            a: {
              "meta-ads":
                "Then the targeting is promising a convenience you cannot deliver. Say where you are in the ad.",
              seo: "Put the drive-time reality on the page: parking, cross streets, nearest interstate exit.",
            },
          },
        ],
        straightTalk:
          "The single highest-leverage setting in an Atlanta account is the radius, and most are set far too wide. Cheap leads from 40 minutes away are the most expensive thing in this market.",
        firstMoves: {
          "meta-ads": [
            "Reset the radius by rush-hour drive time and re-measure on booked consultations.",
            "Split catchments so you can see which suburb actually converts.",
            "Verify tracking with one test booking followed into Ads Manager.",
          ],
          seo: [
            "Build your suburb's page before anything aimed at Atlanta.",
            "Put the practical detail on it: parking, cross streets, nearest exit.",
            "Finish the profile and run reviews continuously, because convenience plus trust decides this market.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Why are our Atlanta leads cheap but low quality?",
              a: "Almost always radius. A wide radius finds the cheapest impressions, which tend to be furthest away, and those people enquire and then weigh a 50 minute drive. Tightening it usually raises cost per lead and lowers cost per booked consultation, which is the number that pays you.",
            },
            {
              q: "Should we target Buckhead from outside it?",
              a: "No. Buckhead patients have clinics within a few minutes and its auction prices reflect its incomes. Paying those prices to ask somebody to drive out of Buckhead is the worst trade available in this metro.",
            },
          ],
          seo: [
            {
              q: "Which Atlanta searches convert best?",
              a: "The suburb plus the treatment, consistently. Those searchers are nearby, the competition is a handful of clinics rather than the whole metro, and the drive is plausible. Atlanta plus the treatment is contested by everyone and attended by few.",
            },
            {
              q: "Does traffic really affect SEO here?",
              a: "It affects what a ranking is worth. Google weights proximity in local results, which works in your favour locally, but a metro-wide ranking brings visitors who will abandon at the drive. Writing the practical access detail onto the page converts better than another thousand words about the treatment.",
            },
          ],
        },
      },
      {
        slug: "buckhead",
        name: "Buckhead",
        tier: "ultra-competitive",
        areas: ["Peachtree Road", "Lenox", "Garden Hills", "Chastain Park", "Brookhaven"],
        metaClaim: "Atlanta's most contested and most affluent clinic market, in a few square miles.",
        lede: {
          "meta-ads":
            "Buckhead concentrates Atlanta's wealth and its clinic competition into a few square miles. Concentration is the only strategy that works at a single clinic's scale here.",
          seo: "A Buckhead patient compares clinics properly. The page that names the practitioner and the protocol beats the one that says premium.",
        },
        marketRead:
          "Buckhead carries the highest clinic density and the highest incomes in Georgia, with patients who expect a polished experience and will compare several providers. Competition is well funded and advertises continuously. What is scarce is specificity: a lot of handsome sites that never say who performs the treatment or what the realistic range is.",
        pains: [
          {
            q: "Our cost per enquiry is the highest in the metro.",
            a: {
              "meta-ads":
                "As it should be. Against Buckhead patient values it can still be comfortably profitable, and cost per lead is the wrong number to judge it by.",
              seo: "And it rises annually, which is the argument for owning the organic result instead.",
            },
          },
          {
            q: "We are one of twenty clinics on the same road.",
            a: {
              "meta-ads":
                "Then be unmistakable for one treatment rather than present for ten. That is the only budget arithmetic that favours you.",
              seo: "Depth on that one treatment is what a competitor's template cannot match quickly.",
            },
          },
          {
            q: "Patients expect a level of polish we cannot fund.",
            a: {
              "meta-ads":
                "Polish is cheaper than you think and less decisive than you fear. Real photography of your own clinic and people beats stock at any budget.",
              seo: "Specific, checkable detail outperforms design here, including with AI assistants.",
            },
          },
        ],
        straightTalk:
          "Twenty clinics within a mile means being slightly better at everything is worthless. Pick the treatment your practitioner is genuinely best at and spend everything there.",
        firstMoves: {
          "meta-ads": [
            "Concentrate the entire budget behind one treatment and one practitioner.",
            "Replace stock imagery with real photography of your clinic and your team.",
            "Judge the account on revenue per patient rather than cost per lead.",
          ],
          seo: [
            "Build the practitioner page with full credentials, since this market buys a person.",
            "Publish honest ranges and what moves them.",
            "Check what AI assistants say when asked to compare Buckhead clinics, then fix the pages behind it.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Can a small clinic compete in Buckhead?",
              a: "On one treatment, yes. The well funded clinics spread spend across everything they offer, so their investment in any single treatment in these few square miles is smaller than their total implies. Your whole budget behind one treatment is a fight you can actually win.",
            },
            {
              q: "Is Buckhead worth it at these costs?",
              a: "If your treatment values and your consultation conversion are strong, yes, because the patients are here and they spend. If your margin per patient is thin, this is the market that exposes it fastest, and I would say so before you commit.",
            },
          ],
          seo: [
            {
              q: "How do we rank among twenty nearby clinics?",
              a: "Not on the Buckhead term alone. On the specific treatment, on the practitioner's name, and in the AI answer, where a page with checkable specifics gets cited ahead of a vaguer competitor with more reviews. Those are the searches with real buying intent.",
            },
            {
              q: "Does our site need to look as expensive as theirs?",
              a: "It needs to look credible and load fast; it does not need to out-design them. Real photography of your own space and people, clear credentials and honest ranges convert better in this market than another round of visual polish.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "north-carolina",
    name: "North Carolina",
    region: "Southeast",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Charlotte", "Raleigh", "Durham", "Greensboro", "Wilmington"],
    metaClaim: "Two fast-growing metros with lighter competition than their growth suggests.",
    lede: {
      "meta-ads":
        "North Carolina has two metros growing fast and competition that has not caught up with either. That gap is the opportunity, and it closes every year.",
      seo: "Charlotte and the Triangle are separate markets with separate competitors. A state-level page competes in both and wins in neither.",
    },
    marketRead:
      "North Carolina's growth has been concentrated in Charlotte and the Research Triangle, both of which have absorbed large numbers of arrivals from more expensive states. Clinic competition has grown but still lags the population, which makes local results more winnable than in a comparable Sunbelt market. The patient is often choosing a clinic for the first time rather than switching.",
    pains: [
      {
        q: "We grew on word of mouth and it has flattened.",
        a: {
          "meta-ads":
            "Referral growth is capped by the people who already know you. Ads reach the arrivals who have never heard your name.",
          seo: "And the newcomer checks reviews and the profile first, which is where most independents quietly lose.",
        },
      },
      {
        q: "A chain opened and started advertising heavily.",
        a: {
          "meta-ads":
            "Concentrate on the treatment you can own rather than matching their breadth, and defend your branded search.",
          seo: "Claim the local result now. Defending a position costs far less than taking one back.",
        },
      },
      {
        q: "We serve two metros from one site.",
        a: {
          "meta-ads":
            "Two campaigns, two radii. One campaign across both drifts to whichever is cheaper, not whichever needs patients.",
          seo: "Two location pages and two Google Business Profiles, or neither metro ranks.",
        },
      },
    ],
    straightTalk:
      "North Carolina is a market where moving now beats moving well later. Competition is still light enough that an established local result will be expensive for an incoming chain to take.",
    firstMoves: {
      "meta-ads": [
        "Add a campaign aimed at recent arrivals, which is the cheapest audience in both metros.",
        "Separate Charlotte and the Triangle into their own campaigns and radii.",
        "Verify tracking end to end before any budget moves.",
      ],
      seo: [
        "Claim the local result while competition still lags the population.",
        "Give each metro its own location page and profile, with its own reviews.",
        "Start a deliberate review routine, because newcomers compare reviews first.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is North Carolina competitive yet?",
          a: "Less than its growth implies, which is the point. Auction prices here are well below Florida or Georgia for comparable incomes, and the clinics advertising seriously are still a minority. That window is open now and narrowing.",
        },
        {
          q: "Can one campaign cover Charlotte and Raleigh?",
          a: "It can run, and it will quietly favour whichever metro is cheaper to reach rather than whichever needs patients. They are two and a half hours apart with no shared catchment, so two campaigns with two budgets is the only structure that gives you usable reporting.",
        },
      ],
      seo: [
        {
          q: "Which North Carolina market is easier to rank in?",
          a: "Both are comparatively open, and the Triangle is usually the thinner of the two for treatment-level content. In either, a finished Google Business Profile plus a handful of genuinely good treatment pages can win the local result inside a quarter or two.",
        },
        {
          q: "Should we build pages for Greensboro and Wilmington?",
          a: "Only with a location there. They are real markets but separate ones, hours away, and a page claiming to serve them from Charlotte will not rank and would not convert. Where you do open, each gets its own page and its own profile.",
        },
      ],
    },
    cities: [
      {
        slug: "charlotte",
        name: "Charlotte",
        tier: "growth-metro",
        areas: ["SouthPark", "Ballantyne", "Dilworth", "NoDa", "Uptown", "Matthews"],
        metaClaim: "Corporate relocations, new residents, and competition concentrated in SouthPark.",
        lede: {
          "meta-ads":
            "Charlotte gains residents through corporate relocation, which means a steady supply of patients with good incomes and no clinic. Competition concentrates in SouthPark and Ballantyne, not across the metro.",
          seo: "SouthPark and NoDa return different clinics. Your own neighbourhood is the winnable result and the one where the drive makes sense.",
        },
        marketRead:
          "Charlotte's growth is driven heavily by corporate relocation into banking and professional services, producing a patient base with solid incomes who arrived recently and chose nothing yet. Clinic competition clusters into the affluent southern suburbs, leaving much of the metro comparatively open. Relocation also means branded loyalty is weak, which cuts both ways.",
        pains: [
          {
            q: "New arrivals find the chains before they find us.",
            a: {
              "meta-ads":
                "Chains win the default search. A campaign built around having just moved reaches those people before that search happens.",
              seo: "Reviews and a finished profile are what a newcomer compares, and that is usually where an independent loses.",
            },
          },
          {
            q: "Our SouthPark competitors outspend us.",
            a: {
              "meta-ads":
                "Then do not fight in SouthPark unless you are in it. Your own suburb is cheaper and closer to your patients.",
              seo: "Proximity drives the local result, which is the advantage their budget cannot take from you.",
            },
          },
          {
            q: "Patients ask about treatments we do not offer.",
            a: {
              "meta-ads":
                "Your creative is attracting the wrong intent. Point it at what you actually want to sell.",
              seo: "And the pages are ranking for the wrong thing, which is traffic rather than demand.",
            },
          },
        ],
        straightTalk:
          "The most valuable audience in Charlotte is the person who moved here four months ago, and almost nobody is speaking to them directly. Everything else in this market is more contested and more expensive.",
        firstMoves: {
          "meta-ads": [
            "Build a campaign around having recently moved, not around a treatment discount.",
            "Set the radius to your own suburb rather than the metro.",
            "Verify tracking with one test booking before any budget decision.",
          ],
          seo: [
            "Finish the profile and start a review routine, since newcomers compare both first.",
            "Build the page for your own neighbourhood before anything aimed at Charlotte.",
            "Publish the treatments you want more of rather than the ones that bring traffic.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "How do we reach corporate relocations?",
              a: "Not through job titles, which is unreliable targeting. Through an offer built for somebody with no clinic: how soon they can be seen, who they would see, what the first visit involves. The message does the work the targeting cannot.",
            },
            {
              q: "Should we advertise in SouthPark from another suburb?",
              a: "Generally no. Those patients have clinics within minutes, so you would pay premium auction prices to request a drive nobody needs to make. Your own catchment converts better and costs less.",
            },
          ],
          seo: [
            {
              q: "Which Charlotte neighbourhoods are worth targeting?",
              a: "The one you are in, plus adjacent suburbs where the drive is genuinely short. Ballantyne, Dilworth or Matthews plus the treatment are winnable and convert. The metro-wide term is contested by the SouthPark clinics and brings visitors who will not cross town.",
            },
            {
              q: "How quickly can a new Charlotte clinic rank?",
              a: "A finished Google Business Profile with a steady review stream shows up in weeks. A well-built treatment page for your own suburb typically takes a quarter. Both are faster here than in a saturated market because fewer clinics are competing seriously on content.",
            },
          ],
        },
      },
      {
        slug: "raleigh",
        name: "Raleigh",
        tier: "growth-metro",
        areas: ["North Hills", "Cary", "Durham", "Chapel Hill", "Apex", "Wake Forest"],
        metaClaim: "A research-heavy Triangle audience that reads before it books.",
        lede: {
          "meta-ads":
            "The Triangle's patient reads before booking and distrusts urgency. Educational creative outperforms promotional creative here by a wide margin, which suits an independent clinic.",
          seo: "Raleigh, Cary, Durham and Chapel Hill are four local results, not one Triangle. Pick the one you are in and win it properly.",
        },
        marketRead:
          "The Research Triangle combines universities, hospitals and technology employers, producing an unusually educated and research-driven patient base. They compare carefully, ask about evidence and respond badly to pressure. Clinic competition is moderate and spread across four distinct towns rather than concentrated in one centre, which makes local results genuinely winnable.",
        pains: [
          {
            q: "Our promotional ads get ignored here.",
            a: {
              "meta-ads":
                "Correct read. Lead with the explanation and the practitioner's credentials; save urgency for a market that rewards it.",
              seo: "Which is what this audience searches for anyway, so both channels want the same content.",
            },
          },
          {
            q: "Patients ask for evidence and we have nothing to show.",
            a: {
              "meta-ads":
                "Then that is your creative. A specific claim with a credential behind it beats a discount in the Triangle.",
              seo: "Publish what the evidence does and does not support. Competitors here will not, and this audience notices.",
            },
          },
          {
            q: "We are spread across four towns and strong in none.",
            a: {
              "meta-ads":
                "Pick the catchment where your patients already come from and fund that, rather than a Triangle-wide radius.",
              seo: "One town's result won properly beats four half-built pages, which is also how you avoid duplicate pages.",
            },
          },
        ],
        straightTalk:
          "This is the rare market where writing honestly about what a treatment cannot do will win you more bookings than any offer. Lean into it, because the chains' national templates cannot.",
        firstMoves: {
          "meta-ads": [
            "Rebuild creative around explanation and credentials rather than urgency.",
            "Pick one town as the catchment and fund that rather than the whole Triangle.",
            "Verify tracking end to end before any budget moves.",
          ],
          seo: [
            "Write the thorough, evidence-led pages this audience reads and competitors avoid.",
            "Target your own town rather than the Triangle.",
            "Finish the profile and run reviews steadily, because careful researchers read them closely.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Why do discounts work badly in the Triangle?",
              a: "Because this audience treats a medical decision as a research project rather than a purchase. A discount reads as a reason to be suspicious, while a named practitioner, a clear protocol and an honest limitation read as competence. The same creative would underperform in a transactional market.",
            },
            {
              q: "Should we run one campaign for the whole Triangle?",
              a: "No. Raleigh, Durham and Chapel Hill are separate towns with separate patients, and a Triangle-wide radius drifts to whichever is cheapest. One catchment, properly funded, produces better reporting and better bookings.",
            },
          ],
          seo: [
            {
              q: "What content works best in Raleigh and the Triangle?",
              a: "Long, specific and honest: what the treatment involves, what the evidence supports, who it does not suit, and what it costs. That is exactly what competitors avoid writing and exactly what this audience searches for, which is an unusually clean opportunity.",
            },
            {
              q: "Raleigh, Cary or the Triangle in our titles?",
              a: "The town you are in. These are four separate local results and proximity decides them. A Triangle-level page competes against clinics in all four towns and is nearest to none of the patients it reaches.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "tennessee",
    name: "Tennessee",
    region: "Southeast",
    timeZone: "Eastern and Central",
    tier: "growth-metro",
    areas: ["Nashville", "Franklin", "Memphis", "Knoxville", "Chattanooga"],
    metaClaim: "Nashville grew fast and its suburbs grew faster, with lighter competition.",
    lede: {
      "meta-ads":
        "Nashville grew fast and Williamson County grew faster. The affluent suburbs are where the patients moved and where the competition has not fully followed.",
      seo: "Nashville and Franklin are separate results with very different difficulty. Picking the wrong one costs you a year.",
    },
    marketRead:
      "Tennessee's clinic market concentrates in Nashville and its southern suburbs, which have absorbed a decade of relocations and considerable wealth. Nashville proper is competitive and image-led; Franklin and Brentwood are affluent, growing and noticeably less contested. Memphis, Knoxville and Chattanooga are smaller markets where a finished profile does most of the work.",
    pains: [
      {
        q: "Our patients are in Williamson County but our marketing says Nashville.",
        a: {
          "meta-ads":
            "Then you are paying Nashville auction prices for suburban patients who would rather not drive into the city.",
          seo: "And competing against every Nashville clinic instead of the handful in your own town.",
        },
      },
      {
        q: "Competition appeared from nowhere in two years.",
        a: {
          "meta-ads":
            "It followed the population. Establish the treatment you want to own now while the auction is still reasonable.",
          seo: "Claim the local result before the next arrival does, because holding one is cheap and taking one back is not.",
        },
      },
      {
        q: "We cannot tell whether Nashville or the suburbs work better.",
        a: {
          "meta-ads":
            "One campaign covering both will not tell you. Separate catchments answer it in a fortnight.",
          seo: "Separate pages do the same thing, and Search Console then shows you where the demand actually is.",
        },
      },
    ],
    straightTalk:
      "Most Tennessee clinics I would look at are calling themselves Nashville clinics while drawing their patients from Franklin and Brentwood. Naming the suburb is cheaper, easier to rank and closer to the truth.",
    firstMoves: {
      "meta-ads": [
        "Target the suburb your patients actually come from rather than the Nashville metro.",
        "Establish one treatment now while the auction is still affordable.",
        "Verify tracking end to end before any budget moves.",
      ],
      seo: [
        "Make the profile and the titles name your own town consistently.",
        "Build treatment pages with your suburb attached rather than Nashville.",
        "Start a review routine, because a fast-growing suburb checks reviews before calling.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Nashville or the suburbs for a Williamson County clinic?",
          a: "The suburbs, almost always. Nashville's auction is priced by clinics competing for a city-wide audience, while your patients are a few minutes away in Franklin or Brentwood and would prefer not to drive in. The same budget buys materially more bookings aimed locally.",
        },
        {
          q: "Is Memphis or Knoxville worth advertising in?",
          a: "With a location there, yes, with a small budget and a tight radius. They are thin auctions where modest spend goes far, and in both the honest first step is usually the Google Business Profile rather than a Meta campaign.",
        },
      ],
      seo: [
        {
          q: "Which Tennessee market is easiest to rank in?",
          a: "The suburbs, clearly. Franklin and Brentwood have high incomes, fast growth and far fewer clinics competing on content than Nashville, so the local result is winnable in a quarter or two rather than a year.",
        },
        {
          q: "Should one clinic target both Nashville and Franklin?",
          a: "Only with a location in each. Otherwise you get two thin pages competing with each other, and the one for the town you are not in will not rank anyway. Name where you are, and let the targeting reach the rest.",
        },
      ],
    },
    cities: [
      {
        slug: "nashville",
        name: "Nashville",
        tier: "growth-metro",
        areas: ["The Gulch", "12 South", "Green Hills", "East Nashville", "Midtown"],
        metaClaim: "Image-led, fast-growing, and full of people who arrived recently.",
        lede: {
          "meta-ads":
            "Nashville is image-led and growing fast, with a large share of patients who arrived in the last few years and chose nothing yet.",
          seo: "Green Hills and East Nashville are different results with different patients. The neighbourhood is the unit that wins here.",
        },
        marketRead:
          "Nashville has grown quickly, attracted a younger and more image-conscious patient base than most Southeastern cities, and seen clinic competition rise with it. Competition clusters into a few neighbourhoods rather than spreading evenly. The recent-arrival share of the population is large enough that first-time clinic choice is a meaningful part of the market.",
        pains: [
          {
            q: "Our creative looks dated next to the new clinics.",
            a: {
              "meta-ads":
                "In this market presentation genuinely matters. Real photography of your own clinic and team beats stock and beats polish you cannot afford.",
              seo: "Same photography fixes the conversion problem after the click, which is usually the bigger leak.",
            },
          },
          {
            q: "We get enquiries from tourists.",
            a: {
              "meta-ads":
                "Exclude or embrace it deliberately. If your availability suits a short trip it is real demand; if not, it is wasted spend.",
              seo: "Say on the page what suits a visitor and what needs follow-up care they will not be here for.",
            },
          },
          {
            q: "Growth has brought competitors into our neighbourhood.",
            a: {
              "meta-ads":
                "Defend the branded search first, then concentrate on the treatment you can own locally.",
              seo: "Claim the neighbourhood result properly, because proximity is still the strongest local signal.",
            },
          },
        ],
        straightTalk:
          "Nashville rewards looking like the clinic you actually are. Real photographs of your space and your people will do more here than another month of campaign tuning.",
        firstMoves: {
          "meta-ads": [
            "Replace stock imagery with real photography of your clinic and team.",
            "Decide the tourist question deliberately rather than paying for it by accident.",
            "Set the radius to your own neighbourhood and the ones adjacent.",
          ],
          seo: [
            "Build the neighbourhood page before anything aimed at the metro.",
            "Finish the profile with recent photos, which this market judges you on.",
            "Run reviews continuously, since a fast-growing city checks recency.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Does the tourist traffic help or hurt?",
              a: "It depends entirely on your availability. If somebody can be seen within a few days and the treatment suits a short trip, it is real demand nobody is structuring for. If your first opening is three weeks out, it is spend you should exclude rather than tolerate.",
            },
            {
              q: "How much does creative quality matter in Nashville?",
              a: "More than in most markets. This is an image-conscious city and stock photography reads as a red flag. Real photographs of your actual clinic, practitioners and results you are permitted to show outperform higher spend on better targeting.",
            },
          ],
          seo: [
            {
              q: "Which Nashville neighbourhoods are worth a page?",
              a: "Yours, and any adjacent one where the drive is a few minutes. Green Hills, 12 South or East Nashville plus the treatment are winnable and convert. The metro term is contested and brings people across a city that has grown faster than its roads.",
            },
            {
              q: "What is the fastest ranking win here?",
              a: "The Google Business Profile with current photographs and a steady review stream. In an image-led market the profile is doing conversion work as well as ranking work, and most clinics here have not updated theirs in a year.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "virginia",
    name: "Virginia",
    region: "Southeast",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Arlington", "Tysons", "Fairfax", "Richmond", "Virginia Beach"],
    metaClaim: "Northern Virginia is a premium DC market; Richmond and the coast are not.",
    lede: {
      "meta-ads":
        "Northern Virginia is effectively a Washington DC market, with the incomes and the auction prices to match. Richmond and Virginia Beach are different businesses entirely.",
      seo: "Arlington, Tysons and Richmond return different clinics. Which part of Virginia you are in decides both the competition and how long ranking takes.",
    },
    marketRead:
      "Northern Virginia, from Arlington through Tysons and Fairfax, carries federal and contractor incomes and competes directly with DC clinics, which lifts both expectations and costs. Richmond is a steady regional market with modest competition, and Virginia Beach adds a military population and a summer season. Treating the state as one market produces a plan too expensive for Richmond and too cautious for Tysons.",
    pains: [
      {
        q: "Our costs look like Washington's.",
        a: {
          "meta-ads":
            "Check whether the radius crosses into DC or Maryland. Northern Virginia sits close enough to import those prices by accident.",
          seo: "And pages aimed at the DC metro compete with hundreds of clinics instead of the handful in your own county.",
        },
      },
      {
        q: "Patients compare us with DC clinics.",
        a: {
          "meta-ads":
            "Then answer it directly: no bridge, no Metro, parking you actually have, and seen sooner.",
          seo: "Write that comparison on the page honestly. It is the strongest thing a Northern Virginia clinic can say.",
        },
      },
      {
        q: "Richmond advice does not fit Tysons.",
        a: {
          "meta-ads":
            "It should not. One is a premium comparison market, the other steady and price-aware. Separate campaigns and separate offers.",
          seo: "Separate pages, and separate expectations about how quickly they work.",
        },
      },
    ],
    straightTalk:
      "In Northern Virginia your competitor is a DC clinic your patient already passes on the Metro. Beat it on parking, hours and availability, because you will not beat it on budget.",
    firstMoves: {
      "meta-ads": [
        "Pull the radius back inside your county so you stop buying DC impressions.",
        "Build the anti-commute argument into the creative: no bridge, no Metro, parking, seen sooner.",
        "Separate Northern Virginia from Richmond and the coast if you serve more than one.",
      ],
      seo: [
        "Name your own county or city rather than Virginia or the DC metro.",
        "Write the DC comparison honestly, including travel time and parking.",
        "Claim the Richmond result, where competition on content is lighter than the metro size suggests.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Why are our Northern Virginia ads so expensive?",
          a: "Usually because the radius reaches into DC or Maryland. The area sits close enough that a generous radius imports capital-city auction prices for patients who would not cross a bridge for a consultation. Tightening to the county normally cuts cost per booking straight away.",
        },
        {
          q: "Is Richmond worth advertising in?",
          a: "Yes, on a modest budget with a tight radius. It is a steady market with light competition, so attention is comparatively cheap. Expect lower volume than Northern Virginia and set the budget to the market rather than copying a Tysons plan.",
        },
      ],
      seo: [
        {
          q: "Can a Virginia clinic outrank DC clinics?",
          a: "For Virginia searches, usually yes, because proximity weighs heavily in local results. For general DC metro terms, no, and those bring comparison traffic from people with closer options rather than bookings.",
        },
        {
          q: "Should we build pages for both Arlington and Richmond?",
          a: "Only with a location in each. They are two hours apart and share no patients, so a page for the city you are not in will not rank and would not convert if it did.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "maryland",
    name: "Maryland",
    region: "Southeast",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Bethesda", "Silver Spring", "Columbia", "Baltimore", "Annapolis"],
    metaClaim: "Bethesda is a DC market, Baltimore is its own, and they price nothing alike.",
    lede: {
      "meta-ads":
        "Maryland contains a very affluent DC commuter belt and a separate Baltimore market. Running them together produces a campaign that fits neither.",
      seo: "Bethesda and Baltimore are 40 miles and an entire market apart. Pick the one you are in and win it properly.",
    },
    marketRead:
      "Montgomery County, through Bethesda and Silver Spring, is one of the wealthiest areas in the country and competes directly with Washington DC clinics. Baltimore is a separate market with its own competition and considerably lower treatment values. Annapolis and Columbia sit between the two. Federal and biotech employment means a patient base that researches thoroughly and expects credentials.",
    pains: [
      {
        q: "Patients also look in DC.",
        a: {
          "meta-ads":
            "Then compete on the drive, the parking and the appointment you can offer this week rather than on prestige.",
          seo: "Put that comparison on the page with honest travel times. Few local competitors bother.",
        },
      },
      {
        q: "Our Baltimore numbers look nothing like Bethesda's.",
        a: {
          "meta-ads":
            "They should not. Treatment values and auction prices differ sharply, so one campaign averaging both tells you nothing useful.",
          seo: "Separate pages per market, or Search Console cannot show you where the demand sits.",
        },
      },
      {
        q: "Patients ask for credentials we have not published.",
        a: {
          "meta-ads":
            "Then that is the creative. In a federal and biotech market the credential outperforms the discount.",
          seo: "Publish the practitioner's training in full. Competitors here often bury it behind a team grid.",
        },
      },
    ],
    straightTalk:
      "Montgomery County is a DC market wearing a Maryland address. If you are there, price and plan accordingly; if you are in Baltimore, do not let a Bethesda benchmark tell you your account is failing.",
    firstMoves: {
      "meta-ads": [
        "Decide which market you are actually in and set the radius to it, not to the state.",
        "Lead with credentials rather than offers, because this audience evaluates them.",
        "Separate Baltimore and the DC belt if you serve both.",
      ],
      seo: [
        "Name your own county or city rather than Maryland.",
        "Publish the practitioner's credentials and training in full.",
        "Write the honest DC comparison: travel, parking, availability.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is Montgomery County the same as advertising in DC?",
          a: "Commercially, close to it. You are competing for the same patients against clinics a short drive away, so expect DC-level auction prices and plan the budget around high treatment values rather than low cost per lead.",
        },
        {
          q: "Does federal employment change anything?",
          a: "It changes the creative more than the targeting. This audience responds to credentials, specifics and clear process, and poorly to urgency. It also books around a predictable working week, which is worth reflecting in scheduling.",
        },
      ],
      seo: [
        {
          q: "Bethesda or Maryland in our titles?",
          a: "Bethesda, or whichever town you are in. Maryland as a term spans two unrelated markets and is nearest to nobody. The town plus the treatment is specific, winnable and matches how patients here describe where they live.",
        },
        {
          q: "How competitive is Baltimore for SEO?",
          a: "Moderately, and noticeably less than the DC belt. Fewer clinics compete seriously on treatment-level content, so a finished profile and a handful of good pages can win the local result inside a quarter or two.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "south-carolina",
    name: "South Carolina",
    region: "Southeast",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Charleston", "Greenville", "Columbia", "Myrtle Beach"],
    metaClaim: "Four separate markets, one of them almost entirely seasonal.",
    lede: {
      "meta-ads":
        "South Carolina has four markets that behave nothing alike, and one of them, Myrtle Beach, is almost entirely seasonal.",
      seo: "Charleston, Greenville, Columbia and Myrtle Beach are four local results. A statewide page competes in all four and belongs to none.",
    },
    marketRead:
      "Charleston combines affluence with heavy tourism, Greenville has grown quickly and attracted relocations with relatively light competition, Columbia is a steady government and university market, and Myrtle Beach runs on a short, intense season. Each needs its own targeting and its own calendar, and the common error is one campaign averaging a resort market against a university town.",
    pains: [
      {
        q: "Our season swings wildly.",
        a: {
          "meta-ads":
            "On the coast that is the market rather than the campaign. Build the season as its own push and compare year on year.",
          seo: "Publish ahead of the season, because a page takes a quarter to work and the season does not wait.",
        },
      },
      {
        q: "Greenville and Charleston need different messages.",
        a: {
          "meta-ads":
            "They do. Charleston sells to visitors and affluent locals; Greenville sells to people who moved here recently.",
          seo: "Separate pages for separate arguments, or both read as written for somebody else.",
        },
      },
      {
        q: "Tourists enquire and never attend.",
        a: {
          "meta-ads":
            "Only a problem if your availability does not suit them. If it does, give them their own campaign and a same-week offer.",
          seo: "State what suits a short stay and what needs follow-up care they will not be here for.",
        },
      },
    ],
    straightTalk:
      "Myrtle Beach and Columbia are not comparable in any month of the year. If one account covers both, every number you look at is an average of two unrelated businesses.",
    firstMoves: {
      "meta-ads": [
        "Split the four markets into their own campaigns with their own calendars.",
        "Build the coastal season as a separate push rather than an annual budget.",
        "Decide the visitor question deliberately and give it a same-week offer if availability suits.",
      ],
      seo: [
        "Name your own city rather than South Carolina.",
        "Claim the Greenville result, which is the lightest of the four on content.",
        "Publish ahead of the season rather than during it.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Which South Carolina market is cheapest to enter?",
          a: "Greenville, usually. It has grown fast, attracted relocations and still has relatively few clinics competing seriously, so attention costs less than in Charleston. Columbia is cheaper again with lower treatment values to match.",
        },
        {
          q: "How should we handle Myrtle Beach?",
          a: "As a seasonal campaign with its own offer, judged against the same months last year. A year-round flat budget there spends heavily into months when the audience is simply not present.",
        },
      ],
      seo: [
        {
          q: "Can a Charleston clinic rank against the tourism sites?",
          a: "For treatment searches, yes, because tourism content competes for different queries. Your competition is other clinics, and at treatment level most of them are thinner than their marketing suggests.",
        },
        {
          q: "Is Greenville genuinely winnable?",
          a: "More than the other three. Growth has outpaced clinic marketing, so a finished profile and a handful of good treatment pages can take the local result inside a quarter. That window narrows every year.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "louisiana",
    name: "Louisiana",
    region: "Southeast",
    timeZone: "Central",
    tier: "growth-metro",
    areas: ["New Orleans", "Baton Rouge", "Lafayette", "Shreveport"],
    metaClaim: "New Orleans runs on events and visitors; Baton Rouge runs on neither.",
    lede: {
      "meta-ads":
        "New Orleans demand moves with events and visitors in a way Baton Rouge's does not. One campaign across both will read the calendar as performance.",
      seo: "New Orleans, Baton Rouge and Lafayette are separate results. The New Orleans one also competes with a wall of tourism content.",
    },
    marketRead:
      "New Orleans demand is shaped by events, conventions and a visitor population, producing sharp peaks that have nothing to do with campaign quality. Baton Rouge is a steadier government and university market an hour away, and Lafayette and Shreveport are smaller regional centres. Humidity and heat genuinely shift which treatments people ask about through the year.",
    pains: [
      {
        q: "Our bookings spike and collapse around events.",
        a: {
          "meta-ads":
            "That is the city's calendar. Plan campaigns around it and compare against the same period last year.",
          seo: "Publish ahead of the peaks, because a page cannot be built in the week of an event.",
        },
      },
      {
        q: "Visitors enquire for things we cannot do quickly.",
        a: {
          "meta-ads":
            "Then advertise only what suits a short stay, and say so. It saves both sides a wasted consultation.",
          seo: "State plainly what needs aftercare they will not be here for.",
        },
      },
      {
        q: "Baton Rouge behaves nothing like New Orleans.",
        a: {
          "meta-ads":
            "It does not. Steady, less event-driven, more price-aware. Separate campaign and separate offer.",
          seo: "Separate pages, and do not let the New Orleans numbers set expectations for either.",
        },
      },
    ],
    straightTalk:
      "If your reporting compares this month with last month in New Orleans, the city's event calendar will tell you a campaign is broken when it is fine. Year on year is the only honest comparison here.",
    firstMoves: {
      "meta-ads": [
        "Map the campaign to the city's event calendar rather than to a flat month.",
        "Separate New Orleans and Baton Rouge into their own campaigns.",
        "Advertise only what genuinely suits a visitor if you target them at all.",
      ],
      seo: [
        "Name your own city rather than Louisiana.",
        "Publish ahead of the seasonal and event peaks.",
        "Claim the Baton Rouge and Lafayette results, which are thinner than New Orleans.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Do events really affect clinic demand here?",
          a: "Enough to plan around. Convention and festival weeks change both who is in the city and how much local attention costs, which is why comparisons against the same period last year matter more here than in a steady market.",
        },
        {
          q: "Is the visitor audience worth it?",
          a: "Only if you can see somebody within days and the treatment suits a short stay. If your first opening is three weeks out, it is spend to exclude rather than tolerate.",
        },
      ],
      seo: [
        {
          q: "Is New Orleans hard to rank in?",
          a: "Harder than its size suggests, because tourism publishers dominate many local queries. Treatment-level searches are a different queue though, and there your competition is other clinics rather than travel sites.",
        },
        {
          q: "Should we target the whole state?",
          a: "No. New Orleans to Shreveport is over five hours. Name your own city, and add others only where you have a location.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "kentucky",
    name: "Kentucky",
    region: "Southeast",
    timeZone: "Eastern and Central",
    tier: "growth-metro",
    areas: ["Louisville", "Lexington", "Bowling Green"],
    metaClaim: "Louisville's metro crosses into Indiana, and the state spans two time zones.",
    lede: {
      "meta-ads":
        "Louisville's practical catchment crosses the river into Indiana, and Kentucky spans two time zones. Both facts belong in the campaign setup.",
      seo: "Louisville and Lexington are separate results 80 miles apart, and both are lighter on treatment content than their size suggests.",
    },
    marketRead:
      "Louisville sits on the Ohio River and its metro extends into southern Indiana, so a clinic's honest catchment often crosses a state line. Lexington is a separate market with a university and horse-industry economy. The state also spans Eastern and Central time, which matters for scheduling delivery and reply cover more than for targeting.",
    pains: [
      {
        q: "Half our catchment is in another state.",
        a: {
          "meta-ads":
            "Which is fine as a radius. Patients crossing the river care about the bridge and the drive, not the state line.",
          seo: "Name both sides honestly on your location page. A page ignoring the river reads as written by an outsider.",
        },
      },
      {
        q: "Louisville and Lexington get averaged together.",
        a: {
          "meta-ads":
            "Split them. They are 80 miles apart with no shared catchment, and the average describes neither.",
          seo: "Separate pages so Search Console can show you where the demand actually is.",
        },
      },
      {
        q: "Our scheduling is a mess across time zones.",
        a: {
          "meta-ads":
            "Schedule ad delivery to the hours your team answers rather than running flat out across both zones.",
          seo: "Get the profile hours exactly right for your own zone. It is a small detail that costs bookings.",
        },
      },
    ],
    straightTalk:
      "A Louisville clinic's real catchment usually includes southern Indiana and excludes most of Kentucky. Draw it around the bridges and the commute rather than the state.",
    firstMoves: {
      "meta-ads": [
        "Draw the radius around the bridges and the commute rather than the state boundary.",
        "Split Louisville and Lexington into separate campaigns.",
        "Schedule delivery to the hours you can genuinely answer.",
      ],
      seo: [
        "Name your own city and be honest about which side of the river you are on.",
        "Claim the local result, which in both metros is lighter than their size implies.",
        "Get the profile hours right for your time zone, including holidays.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should a Louisville clinic advertise into Indiana?",
          a: "Usually yes. Southern Indiana is part of the same practical commute and the auction there is often cheaper. The state line matters for your licensing and bookkeeping, not for how far a patient will drive.",
        },
        {
          q: "Does the time zone split cause problems?",
          a: "Only for scheduling. Most of the population is on Eastern time, so build around that and make sure delivery and reply cover match the hours your own team works.",
        },
      ],
      seo: [
        {
          q: "Which Kentucky market is easier to rank in?",
          a: "Both are comparatively open, and Lexington is usually the thinner of the two on treatment content. In either, a finished profile plus a few genuinely useful pages can win the local result within a quarter or two.",
        },
        {
          q: "Should we mention Indiana on our pages?",
          a: "If you genuinely serve it, yes, by name. A southern Indiana patient needs to recognise that you are a realistic option, and most Louisville clinic pages never say so.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "alabama",
    name: "Alabama",
    region: "Southeast",
    timeZone: "Central",
    tier: "growth-metro",
    areas: ["Birmingham", "Huntsville", "Montgomery", "Mobile"],
    metaClaim: "Huntsville is growing on aerospace money; Birmingham has the medical sector.",
    lede: {
      "meta-ads":
        "Alabama's two real markets are Birmingham, with a large medical sector, and Huntsville, which has grown on aerospace and defence money. They do not behave alike.",
      seo: "Birmingham, Huntsville, Montgomery and Mobile are four separate results, and competition in all four is lighter than the state's population suggests.",
    },
    marketRead:
      "Birmingham is the largest market and carries an unusually prominent medical sector, which makes patients more credential-aware than in comparable cities. Huntsville has grown quickly on aerospace and defence employment, producing good incomes and a steady supply of recent arrivals. Montgomery and Mobile are smaller regional markets, with Mobile adding a coastal season.",
    pains: [
      {
        q: "New arrivals in Huntsville never hear about us.",
        a: {
          "meta-ads":
            "Then speak to them directly. A campaign built around having just moved is the cheapest audience in that market.",
          seo: "A newcomer checks reviews and the profile first, which is usually where local clinics lose.",
        },
      },
      {
        q: "Birmingham patients ask medical questions we are not ready for.",
        a: {
          "meta-ads":
            "Good sign, and it is your creative. Credentials and process outperform offers in a medical-sector city.",
          seo: "Publish the practitioner's training and what the evidence supports. Competitors mostly will not.",
        },
      },
      {
        q: "Our market is price-sensitive.",
        a: {
          "meta-ads":
            "Then qualify on price in the ad rather than after it, and lead with access instead of prestige.",
          seo: "Answer price on the page as a range with what moves it. It filters before your front desk has to.",
        },
      },
    ],
    straightTalk:
      "Huntsville is the most under-marketed growth market in the state and Birmingham is the most credential-aware. Those need different campaigns, and most accounts I would look at run neither.",
    firstMoves: {
      "meta-ads": [
        "Build a recent-arrivals campaign if you are in Huntsville, which is the cheapest audience there.",
        "Lead with credentials in Birmingham and with access elsewhere.",
        "Qualify on price in the creative rather than leaving it to the first call.",
      ],
      seo: [
        "Name your own city rather than Alabama.",
        "Publish credentials and price ranges, both of which competitors avoid.",
        "Claim the local result while competition remains light.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Which Alabama market is the best opportunity?",
          a: "Huntsville, usually. It has grown quickly, the incomes are good, and very few clinics are marketing seriously to the arrivals. Birmingham is larger but more competitive and more credential-driven.",
        },
        {
          q: "Is the state price-sensitive?",
          a: "More than the coasts, which changes the creative rather than the mechanics. Access and a clear range outperform prestige, and qualifying in the ad saves conversations that were never going to convert.",
        },
      ],
      seo: [
        {
          q: "Can an Alabama clinic rank quickly?",
          a: "Yes, in all four markets, because competing treatment-level content is thin. A finished Google Business Profile and a handful of genuinely useful pages can take the local result inside a quarter.",
        },
        {
          q: "Does Birmingham's medical sector affect SEO?",
          a: "It raises the bar on content rather than the difficulty of ranking. Patients there read credentials and process closely, so pages that publish both convert better and are exactly what an AI assistant can quote.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "mississippi",
    name: "Mississippi",
    region: "Southeast",
    timeZone: "Central",
    tier: "emerging-market",
    areas: ["Jackson", "Gulfport", "Biloxi", "Hattiesburg"],
    metaClaim: "Jackson inland, a casino coast, and demand leaking to New Orleans and Mobile.",
    lede: {
      "meta-ads":
        "Mississippi has one inland metro, a casino coast with its own visitor economy, and a good deal of demand that leaks to New Orleans and Mobile.",
      seo: "Jackson and the coast are separate results, both thin enough to own outright, and both losing searches to bigger cities nearby.",
    },
    marketRead:
      "Jackson is the only inland market with scale, while Gulfport and Biloxi run partly on a casino and visitor economy with a coastal season. Patients near the state edges routinely travel to New Orleans or Mobile for anything they cannot get locally. Competition is light throughout, which makes the local result cheap to win and the paid audience the limiting factor.",
    pains: [
      {
        q: "Patients drive to New Orleans or Mobile.",
        a: {
          "meta-ads":
            "Then advertise what they will genuinely have locally rather than arguing against a trip already decided.",
          seo: "Own the searches with your own city attached, which come from people intending to stay.",
        },
      },
      {
        q: "The coast and Jackson are different businesses.",
        a: {
          "meta-ads":
            "They are. The coast carries visitors and a season; Jackson is steady and inland. Separate campaigns.",
          seo: "Separate pages, with the coastal one written around availability and season.",
        },
      },
      {
        q: "There is not much search volume.",
        a: {
          "meta-ads":
            "Which caps the campaign rather than disqualifying it. Small budget, one objective, agreed ceiling.",
          seo: "Thin volume ranks quickly though, so the organic result is cheap to take and keep.",
        },
      },
    ],
    straightTalk:
      "Mississippi is a market where the first money usually belongs in local search rather than media. The demand is real and finite, and a finished Google Business Profile captures most of it.",
    firstMoves: {
      "meta-ads": [
        "Size the audience before committing, and accept the answer is sometimes no.",
        "Advertise only what patients will stay local for.",
        "Treat the coast separately if you serve it, with its own season.",
      ],
      seo: [
        "Claim the local result, which here is a matter of weeks.",
        "Name your own city rather than the state.",
        "Finish the Google Business Profile first; it is most of local search in this market.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should a Mississippi clinic run paid ads?",
          a: "Often not as the first spend. Local search is cheaper, compounds and faces almost no competition. Where ads do make sense it is a small budget on one objective with an agreed stopping point.",
        },
        {
          q: "Can we compete with New Orleans clinics?",
          a: "Not for patients who have already decided to travel, and you do not need to. Capturing the local demand that would rather stay is cheaper and more likely to produce somebody who attends.",
        },
      ],
      seo: [
        {
          q: "How fast can we rank here?",
          a: "Quickly, because competing content barely exists. A finished profile and a couple of genuinely useful pages can own the local result in weeks. The limit is the size of the audience, not the difficulty.",
        },
        {
          q: "Is the coast worth separate pages?",
          a: "If you have a location there, yes, written around availability and the visitor season. From Jackson it would be a page about a market you do not serve.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "arkansas",
    name: "Arkansas",
    region: "Southeast",
    timeZone: "Central",
    tier: "emerging-market",
    areas: ["Little Rock", "Fayetteville", "Bentonville", "Fort Smith"],
    metaClaim: "Northwest Arkansas has corporate money and is a separate market from Little Rock.",
    lede: {
      "meta-ads":
        "Arkansas has two unrelated markets: Little Rock, and the Northwest Arkansas corridor where corporate headquarters money has changed what patients expect.",
      seo: "Little Rock and the Fayetteville to Bentonville corridor are three hours apart and share nothing. The corridor is the faster growing of the two.",
    },
    marketRead:
      "The Northwest Arkansas corridor through Fayetteville, Bentonville and Rogers has grown rapidly on corporate headquarters employment, bringing incomes and expectations that look nothing like the rest of the state. Little Rock is a steadier government and medical market three hours away. Competition in both is light, and the corridor is the one adding population fastest.",
    pains: [
      {
        q: "Corridor patients expect more than we offer.",
        a: {
          "meta-ads":
            "Corporate relocation raises expectations fast. Lead on credentials and process rather than price.",
          seo: "Publish the detail those patients are used to seeing, which most local sites do not.",
        },
      },
      {
        q: "Little Rock and the corridor get run together.",
        a: {
          "meta-ads":
            "Three hours apart with no shared catchment. One campaign averages two unrelated markets.",
          seo: "Separate pages, or neither market's demand is visible in the data.",
        },
      },
      {
        q: "New arrivals choose before we reach them.",
        a: {
          "meta-ads":
            "A recent-arrivals campaign is the cheapest audience in the corridor and almost nobody runs one.",
          seo: "Reviews and a finished profile do the same work passively, and newcomers check both first.",
        },
      },
    ],
    straightTalk:
      "Northwest Arkansas is the opportunity in this state and it is still cheap. Most clinics there market as though the corridor had not changed in a decade, which is the gap worth taking now.",
    firstMoves: {
      "meta-ads": [
        "Separate Little Rock and the Northwest corridor into their own campaigns.",
        "Build a recent-arrivals campaign in the corridor, which is its cheapest audience.",
        "Lead with credentials and process rather than price in the corridor.",
      ],
      seo: [
        "Name your own city rather than Arkansas.",
        "Claim the corridor result while competition still lags the growth.",
        "Publish the credential and process detail relocated patients expect.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Which Arkansas market should we focus on?",
          a: "Whichever you are in, and they need different plans. The Northwest corridor has higher incomes, faster growth and patients used to bigger-city standards. Little Rock is steadier, more price-aware and cheaper to reach.",
        },
        {
          q: "Is the corridor competitive yet?",
          a: "Less than its growth implies, which is the point. Auction prices there remain modest and the clinics marketing seriously are still a minority.",
        },
      ],
      seo: [
        {
          q: "Can we own the local result in Northwest Arkansas?",
          a: "Realistically, yes, and within a quarter or two. There is little competing treatment-level content against a fast-growing and increasingly affluent population, which is an unusually good combination.",
        },
        {
          q: "Should one site target both markets?",
          a: "Only with a location in each, and then as two location pages with their own profiles and reviews. One page claiming both will rank for neither.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "west-virginia",
    name: "West Virginia",
    region: "Southeast",
    timeZone: "Eastern",
    tier: "emerging-market",
    areas: ["Charleston", "Morgantown", "Huntington"],
    metaClaim: "Small markets, long drives, and demand leaking to Pittsburgh and Columbus.",
    lede: {
      "meta-ads":
        "West Virginia's markets are small and its drives are long, and a good deal of demand leaks north to Pittsburgh and west to Columbus.",
      seo: "Charleston, Morgantown and Huntington are small, separate and almost uncontested. Each local result is cheap to win and cheap to hold.",
    },
    marketRead:
      "West Virginia has no large metro, and its three main centres serve wide rural catchments where patients routinely drive an hour or more. Morgantown has a university population and sits close enough to Pittsburgh that demand leaks north; Huntington looks toward Ohio and Kentucky. Competition is minimal and so is volume, which makes the organic result the sensible first investment.",
    pains: [
      {
        q: "Patients travel to Pittsburgh or Columbus.",
        a: {
          "meta-ads":
            "Then advertise what is genuinely better done locally: being seen quickly and the follow-up they get nearby.",
          seo: "Say on the page what does not require a trip. That is what people are researching.",
        },
      },
      {
        q: "Patients drive an hour to reach us.",
        a: {
          "meta-ads":
            "Then set the radius in driving time and have the creative say what justifies the trip.",
          seo: "Name the towns patients travel from, which in a rural catchment is useful rather than padding.",
        },
      },
      {
        q: "The audience is small and we have covered it.",
        a: {
          "meta-ads":
            "Then more budget buys repetition. A stop rule is the honest answer.",
          seo: "Hold the organic position instead, which costs very little once you have it.",
        },
      },
    ],
    straightTalk:
      "West Virginia is a state where I would spend on local search first and treat paid media as optional. Owning the local result here takes weeks, not quarters.",
    firstMoves: {
      "meta-ads": [
        "Size the audience honestly and agree a ceiling before any spend.",
        "Set the radius in driving hours and justify the trip in the creative.",
        "Advertise only what patients will stay local for.",
      ],
      seo: [
        "Claim the local result, which here can happen in weeks.",
        "Name your own city and the towns patients travel from.",
        "Finish the Google Business Profile, because it is most of local search here.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should a West Virginia clinic run Meta Ads?",
          a: "Usually not first. Local search is cheaper to win and compounds, and the paid audience reaches its ceiling quickly. Where ads do fit, it is a small budget on one objective with an agreed stopping point.",
        },
        {
          q: "Can we target Pittsburgh from Morgantown?",
          a: "You can, and you would be bidding into a much larger auction against clinics closer to those patients. Capturing the local demand that would rather not drive is cheaper and converts better.",
        },
      ],
      seo: [
        {
          q: "How fast can we rank here?",
          a: "Faster than almost anywhere, because competing content barely exists. A finished profile and a couple of useful pages can own the local result in weeks, and holding it afterwards costs little.",
        },
        {
          q: "Is it worth targeting the state as a term?",
          a: "No. Nobody searches for a medspa in West Virginia. Charleston, Morgantown or Huntington plus the treatment is what people actually type.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "delaware",
    name: "Delaware",
    region: "Southeast",
    timeZone: "Eastern",
    tier: "emerging-market",
    areas: ["Wilmington", "Dover", "Newark"],
    metaClaim: "The whole state sits between Philadelphia and Baltimore, and shops in both.",
    lede: {
      "meta-ads":
        "Delaware is small enough to cross in under two hours and sits between Philadelphia and Baltimore, both of which take its patients.",
      seo: "Wilmington, Newark and Dover are small, winnable results, and most of their demand currently leaks to Philadelphia.",
    },
    marketRead:
      "Delaware's population is concentrated in the north around Wilmington and Newark, which function partly as Philadelphia's southern commuter belt, while Dover and the south are rural with a summer coastal season nearby. The absence of a state sales tax reinforces a habit of buying locally. Competition is light and the local result is cheap to take.",
    pains: [
      {
        q: "Our patients go to Philadelphia.",
        a: {
          "meta-ads":
            "Then compete on the bridge, the parking and the appointment you can offer sooner, and say it plainly.",
          seo: "Write the comparison honestly on the page, including where Philadelphia genuinely wins.",
        },
      },
      {
        q: "There is very little local volume.",
        a: {
          "meta-ads":
            "Which caps the campaign. One objective, a tight radius, and a ceiling agreed in advance.",
          seo: "Thin volume ranks almost immediately though, which is why search comes first here.",
        },
      },
      {
        q: "North and south Delaware are different.",
        a: {
          "meta-ads":
            "They are. The north is a commuter belt, the south is rural and seasonal. Do not average them.",
          seo: "Separate pages if you serve both, or name the one you actually operate in.",
        },
      },
    ],
    straightTalk:
      "Delaware's competitor is Philadelphia, not the clinic down the road. Argue against the drive and the parking, because that is the decision your patient is actually making.",
    firstMoves: {
      "meta-ads": [
        "Keep the radius inside the state rather than reaching toward Philadelphia's auction.",
        "Build the anti-commute argument into the creative.",
        "Size the audience and agree a stop rule before launch.",
      ],
      seo: [
        "Claim the local result, which here takes weeks.",
        "Name your own city rather than Delaware.",
        "Write the Philadelphia comparison with honest travel times.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should we advertise into Pennsylvania or Maryland?",
          a: "Rarely. Both put you into much larger auctions against clinics closer to those patients. The better trade is capturing the Delaware residents who already prefer to spend locally.",
        },
        {
          q: "Is the audience big enough?",
          a: "In the Wilmington and Newark corridor, for most treatments, on a modest budget. Further south the honest answer is usually that local search will do more for the same money.",
        },
      ],
      seo: [
        {
          q: "Can a Delaware clinic rank quickly?",
          a: "Yes, unusually so, because there is very little competing treatment-level content. A finished profile and a couple of good pages can own the local result in weeks.",
        },
        {
          q: "Should our pages mention Philadelphia?",
          a: "As a comparison rather than a target. Setting out honestly what the drive and the parking cost answers the question your patient is already weighing, and no local competitor has written it.",
        },
      ],
    },
    cities: [],
  },
];
