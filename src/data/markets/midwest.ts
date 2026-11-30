import type { StateMarket } from "../usa-locations";

/** Midwest. Chicago carries the competition; the suburbs carry the incomes. */
export const midwest: StateMarket[] = [
  {
    slug: "illinois",
    name: "Illinois",
    region: "Midwest",
    timeZone: "Central",
    tier: "growth-metro",
    areas: ["Chicago", "Naperville", "Oak Brook", "Evanston", "Schaumburg"],
    metaClaim: "Chicago is contested; the collar suburbs have the incomes and far less competition.",
    lede: {
      "meta-ads":
        "Illinois is Chicago and its collar suburbs, and they are not the same market. The suburbs hold much of the income and a fraction of the competition.",
      seo: "A Chicago search and a Naperville search return different clinics. Which one you target decides how long ranking takes.",
    },
    marketRead:
      "Illinois concentrates almost entirely into Chicagoland. The city itself is competitive and neighbourhood-driven, while the collar suburbs along the DuPage and North Shore corridors combine high incomes with noticeably lighter clinic competition. Winters are long enough to shift treatment demand seasonally, which most local accounts never plan for.",
    pains: [
      {
        q: "We are in the suburbs and marketing as Chicago.",
        a: {
          "meta-ads":
            "Then you have opted into the city's auction for patients who would rather not drive in. Naming the suburb is cheaper.",
          seo: "And you are ranking against every Chicago clinic rather than the few in your own town.",
        },
      },
      {
        q: "Demand collapses in January and we panic.",
        a: {
          "meta-ads":
            "Winter shifts the treatment mix rather than removing demand. Change what you advertise instead of cutting the budget.",
          seo: "Publish for the season ahead. The pages that carry spring were written in the winter.",
        },
      },
      {
        q: "Our enquiries come from across the metro and never attend.",
        a: {
          "meta-ads":
            "Chicago traffic makes a short distance a long trip. Tighten the radius and judge on booked consultations.",
          seo: "Name the neighbourhood or suburb, which filters the enquiry before it reaches you.",
        },
      },
    ],
    straightTalk:
      "The collar suburbs are the best value in Illinois and most of the clinics in them market as Chicago clinics. Naming your own town costs nothing and changes the price of every booking.",
    firstMoves: {
      "meta-ads": [
        "Target your own town or neighbourhood rather than the metro, then compare the cost per booking.",
        "Change the treatment mix you advertise by season rather than cutting spend in winter.",
        "Verify tracking end to end before any budget moves.",
      ],
      seo: [
        "Name your suburb or neighbourhood consistently in the profile, titles and location page.",
        "Build treatment pages for the season ahead rather than the one you are in.",
        "Finish the profile and run reviews steadily, because the suburbs compare carefully.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "City or suburbs for a Chicagoland clinic?",
          a: "Wherever you actually are. A suburban clinic advertising as Chicago inherits the city's auction prices and asks patients to drive in past closer options. A city clinic advertising metro-wide pays for suburbs that will not come downtown for a consultation.",
        },
        {
          q: "How should we handle Chicago winters?",
          a: "By changing what you advertise rather than how much. Demand shifts toward treatments with downtime people are happy to take in January and away from anything tied to being outdoors. Accounts that simply cut budget in winter lose the learning and pay to rebuild it in spring.",
        },
      ],
      seo: [
        {
          q: "Which Illinois searches are worth targeting?",
          a: "Your neighbourhood or suburb plus the treatment. Naperville, Oak Brook or Lincoln Park plus a treatment name is winnable and converts because the drive is plausible. Chicago-wide terms are contested across the metro and bring enquiries from an hour away in traffic.",
        },
        {
          q: "Is Naperville easier than Chicago?",
          a: "Considerably, and with comparable incomes. Fewer clinics compete seriously on content in the collar suburbs, so a finished profile and a few good treatment pages can win the local result in a quarter or two rather than a year.",
        },
      ],
    },
    cities: [
      {
        slug: "chicago",
        name: "Chicago",
        tier: "ultra-competitive",
        areas: ["Gold Coast", "Lincoln Park", "River North", "West Loop", "Wicker Park", "Streeterville"],
        metaClaim: "Competitive, neighbourhood-driven, and seasonal in a way accounts ignore.",
        lede: {
          "meta-ads":
            "Chicago is competitive, neighbourhood-driven and more seasonal than most accounts plan for. The catchment is a few neighbourhoods and the line that connects them.",
          seo: "Gold Coast and Wicker Park are separate results with different patients. The neighbourhood is the unit that ranks here.",
        },
        marketRead:
          "Chicago has substantial clinic competition concentrated in the lakefront and near-north neighbourhoods, with patients who choose locally and travel less than the map suggests. Long winters shift the treatment mix meaningfully across the year. The common failure is a metro-wide campaign that pays for suburbs which will never come downtown.",
        pains: [
          {
            q: "Cheap leads from the suburbs that never attend.",
            a: {
              "meta-ads":
                "The radius is metro-wide and finding the cheapest impressions furthest out. Tighten to your neighbourhoods.",
              seo: "City-level pages do the same organically. Neighbourhood copy filters the enquiry.",
            },
          },
          {
            q: "January is dead and we cut everything.",
            a: {
              "meta-ads":
                "Change the treatment you advertise rather than the budget. Winter demand moves; it does not vanish.",
              seo: "And write in winter for spring, because the pages take a quarter to work.",
            },
          },
          {
            q: "We are one of many clinics in the same few blocks.",
            a: {
              "meta-ads":
                "Then be unmistakable for one treatment rather than present for all of them.",
              seo: "Depth at treatment level, which is where a well funded competitor is usually thinnest.",
            },
          },
        ],
        straightTalk:
          "A Chicago account that does not change what it advertises between January and June is leaving money on the table twice a year. Seasonality here is a planning opportunity, not a problem.",
        firstMoves: {
          "meta-ads": [
            "Tighten the radius to your own neighbourhoods and the transit that serves them.",
            "Build a seasonal plan that changes the advertised treatment rather than the budget.",
            "Concentrate on one treatment rather than covering the menu.",
          ],
          seo: [
            "Build the neighbourhood page before anything aimed at Chicago.",
            "Plan content a season ahead, publishing in winter for spring demand.",
            "Audit your treatment pages against the nearest well funded competitor.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Why are our Chicago leads cheap and poor?",
              a: "Almost always a metro-wide radius finding the cheapest impressions, which are furthest from you. Tightening to your own neighbourhoods usually raises cost per lead and lowers cost per booked consultation, which is the figure that pays you.",
            },
            {
              q: "Should we advertise to the collar suburbs?",
              a: "Only with a location there. Naperville and Oak Brook patients have closer clinics and little reason to drive downtown for a consultation, so reaching them from the city is paying for a trip nobody needs to make.",
            },
          ],
          seo: [
            {
              q: "Which Chicago neighbourhoods are worth a page?",
              a: "Yours, plus adjacent ones on the same transit line where the trip is genuinely short. Lincoln Park, West Loop or Gold Coast plus the treatment are specific and winnable. A Chicago-wide page competes with the entire metro and is nearest to very few patients.",
            },
            {
              q: "Does winter affect search demand here?",
              a: "It changes which treatments get searched rather than the total. Anything with visible downtime rises when people are indoors and covered up, and anything tied to being outside falls. Publishing against that calendar is a straightforward advantage because almost nobody local does it.",
            },
          ],
        },
      },
      {
        slug: "naperville",
        name: "Naperville",
        tier: "growth-metro",
        areas: ["Downtown Naperville", "Wheaton", "Oak Brook", "Lisle", "Aurora"],
        metaClaim: "DuPage County incomes, suburban convenience, and far less competition than the city.",
        lede: {
          "meta-ads":
            "Naperville and the DuPage corridor have strong incomes, suburban convenience and far less competition than Chicago. Advertising as a Chicago clinic here is the expensive way to reach your own neighbours.",
          seo: "A Naperville resident searches Naperville. If your pages say Chicago, you are in the wrong queue entirely.",
        },
        marketRead:
          "Naperville and the surrounding DuPage County towns are affluent, family-oriented and large enough to support real demand, with clinic competition well below the city's. Patients here strongly prefer staying local over driving into Chicago, and a good deal of demand leaks downtown only because local clinics never argue against the trip.",
        pains: [
          {
            q: "Patients drive into the city for treatments we offer.",
            a: {
              "meta-ads":
                "They do not know you offer them. Local awareness here costs a fraction of the city's auction.",
              seo: "A page naming the treatment and the town intercepts the search that sends them downtown.",
            },
          },
          {
            q: "We market as Chicago and wonder why it is expensive.",
            a: {
              "meta-ads":
                "Because you joined the city's auction. Retarget on DuPage and the cost per booking usually falls immediately.",
              seo: "And you are competing with hundreds of city clinics instead of a handful of local ones.",
            },
          },
          {
            q: "Our growth stalled after the first year.",
            a: {
              "meta-ads":
                "A single saturated catchment. Widen deliberately along the corridor or add the adjacent treatment.",
              seo: "Add the next town's page or the adjacent treatment rather than more content on the same one.",
            },
          },
        ],
        straightTalk:
          "Your real competitor is the drive into Chicago, and almost no clinic here argues against it. Saying the same treatment is available fifteen minutes away is the cheapest marketing available to you.",
        firstMoves: {
          "meta-ads": [
            "Retarget on Naperville and DuPage rather than the Chicago metro.",
            "Build the creative around not having to drive into the city.",
            "Verify tracking with one test booking followed into Ads Manager.",
          ],
          seo: [
            "Name Naperville and your corridor towns consistently in the profile and titles.",
            "Publish the treatments patients currently drive downtown for.",
            "Start a deliberate review routine, because affluent suburbs read them closely.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Is Naperville big enough on its own?",
              a: "For most treatments, yes, and the DuPage corridor through Wheaton, Lisle and Oak Brook widens it considerably. Where a specific treatment has too little local demand, widening along the corridor is honest; claiming to be a Chicago clinic is not.",
            },
            {
              q: "Why is this cheaper than advertising in Chicago?",
              a: "Fewer clinics bid for the same affluent audience, because much of the local market still presents itself as part of the city. That is a pricing gap created by habit, which is exactly the kind worth taking while it lasts.",
            },
          ],
          seo: [
            {
              q: "Can we outrank Chicago clinics for local searches?",
              a: "For Naperville and DuPage searches, usually yes. Google weights proximity heavily in local results, so a well kept local profile with real reviews can sit above a far larger city clinic. For Chicago-wide terms, no, and those would not convert for you anyway.",
            },
            {
              q: "Should we mention Chicago at all?",
              a: "As a comparison rather than a target. A page that honestly sets out the difference in drive time, parking and waiting lists between you and a downtown clinic answers the question local patients are already weighing, and none of your local competitors has written it.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "ohio",
    name: "Ohio",
    region: "Midwest",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Columbus", "Cleveland", "Cincinnati", "Dublin", "Dayton"],
    metaClaim: "Three unrelated metros, and Cincinnati's catchment crosses two state lines.",
    lede: {
      "meta-ads":
        "Ohio has three metros that share nothing but a state, and Cincinnati's practical catchment crosses into Kentucky and Indiana.",
      seo: "Columbus, Cleveland and Cincinnati are three separate results. A statewide page competes in all three and is nearest to nobody.",
    },
    marketRead:
      "Columbus has grown quickly and skews younger, with affluent northern suburbs like Dublin carrying much of the income. Cleveland is a steadier market with a strong medical sector that makes patients credential-aware. Cincinnati sits on the river and its metro extends into Kentucky and Indiana, so a clinic's honest catchment often spans three states. Competition is moderate in all three and lighter in the suburbs.",
    pains: [
      {
        q: "One campaign covers the whole state.",
        a: {
          "meta-ads":
            "Which means it optimises for whichever metro is cheapest rather than whichever needs patients. Split them.",
          seo: "Separate pages per metro, or Search Console cannot tell you where the demand sits.",
        },
      },
      {
        q: "We are in Dublin and marketing as Columbus.",
        a: {
          "meta-ads":
            "Then you have joined the metro auction for patients minutes from your door. Naming your suburb is cheaper.",
          seo: "And you rank against every Columbus clinic rather than the few in your own suburb.",
        },
      },
      {
        q: "Cleveland patients ask medical questions.",
        a: {
          "meta-ads":
            "A strong medical sector makes this normal. Lead with credentials rather than offers.",
          seo: "Publish the practitioner's training and what the evidence supports. Competitors mostly do not.",
        },
      },
    ],
    straightTalk:
      "Columbus, Cleveland and Cincinnati are three businesses. If one account covers all three, every figure you look at is an average that describes none of them.",
    firstMoves: {
      "meta-ads": [
        "Split the three metros into separate campaigns with separate budgets.",
        "Target your own suburb rather than the metro if that is where your patients live.",
        "Draw a Cincinnati radius around the bridges rather than the state line.",
      ],
      seo: [
        "Name your own metro and suburb rather than Ohio.",
        "Claim the suburban results, which are lighter than the city ones.",
        "Publish credentials, which a medical-sector market reads closely.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Can one campaign cover all of Ohio?",
          a: "It can run and it will mislead you. Columbus to Cleveland is well over two hours and they share no patients, so a combined campaign drifts to whichever metro delivers cheaper impressions. One campaign per metro is the only usable structure.",
        },
        {
          q: "Should a Cincinnati clinic target Kentucky?",
          a: "Usually yes. Northern Kentucky is part of the same commute and the auction there is often cheaper. The state line matters for licensing and bookkeeping, not for how far somebody will drive.",
        },
      ],
      seo: [
        {
          q: "Which Ohio market is easiest to rank in?",
          a: "The suburbs, consistently. Dublin, Westerville or the Cleveland eastern suburbs have high incomes and far fewer clinics competing on content than the cities, so the local result is winnable in a quarter or two.",
        },
        {
          q: "Should we build pages for all three metros?",
          a: "Only with a location in each, and then as separate location pages with their own profiles and reviews. One page claiming three metros will rank for none.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "michigan",
    name: "Michigan",
    region: "Midwest",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Detroit", "Grand Rapids", "Ann Arbor", "Troy", "Birmingham"],
    metaClaim: "Detroit's affluent suburbs are the market; the city and the suburbs price nothing alike.",
    lede: {
      "meta-ads":
        "In Michigan the money and the clinic competition are in Detroit's northern suburbs, not in the city. Which side of that line you are on changes everything.",
      seo: "Birmingham, Troy and Ann Arbor are separate results with separate competitors. A Detroit-wide page competes with all of them and belongs to none.",
    },
    marketRead:
      "Metro Detroit's aesthetics market concentrates in the affluent northern suburbs through Birmingham, Troy and Bloomfield, which carry high incomes and most of the competition. The city itself is a different market again. Grand Rapids has grown steadily on the west side with lighter competition, and Ann Arbor's university and medical population is unusually credential-aware.",
    pains: [
      {
        q: "Our suburb and the city get averaged together.",
        a: {
          "meta-ads":
            "They should not. Treatment values and auction prices differ sharply across that boundary, so one campaign tells you nothing.",
          seo: "Separate pages, because a metro-level page cannot win a suburb search.",
        },
      },
      {
        q: "Patients will not drive across the metro.",
        a: {
          "meta-ads":
            "Correct, and the targeting should respect it. Detroit's suburbs are a series of short catchments, not one wide one.",
          seo: "Name your own suburb and the cross roads. Vague metro copy pulls enquiries from 40 minutes away.",
        },
      },
      {
        q: "Ann Arbor patients interrogate us.",
        a: {
          "meta-ads":
            "A university and hospital town behaves that way. Specific claims with credentials attached outperform offers.",
          seo: "Publish the evidence and the limitations. It is what this audience searches for and what competitors avoid.",
        },
      },
    ],
    straightTalk:
      "If you are in Birmingham or Troy and advertising to metro Detroit, you are paying for a city-wide audience to reach patients who live within ten minutes. Naming the suburb is free.",
    firstMoves: {
      "meta-ads": [
        "Target your own suburb rather than metro Detroit, then compare cost per booking.",
        "Separate Grand Rapids and Ann Arbor if you serve them, because they behave differently.",
        "Lead with credentials in Ann Arbor and with access in the suburbs.",
      ],
      seo: [
        "Name your own suburb consistently in the profile, titles and location page.",
        "Build treatment pages for your suburb rather than Detroit.",
        "Publish the credential and evidence detail Ann Arbor expects.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Detroit or the suburbs for targeting?",
          a: "Wherever you actually are, and almost always the narrower of the two. The northern suburbs hold the incomes and the competition, and patients there have clinics within minutes, so a metro-wide radius buys reach you cannot convert.",
        },
        {
          q: "Is Grand Rapids worth a separate campaign?",
          a: "Yes, if you have a location there. It is two and a half hours from Detroit with no shared catchment, growing steadily, and noticeably cheaper to reach.",
        },
      ],
      seo: [
        {
          q: "Can we outrank the Birmingham and Troy clinics?",
          a: "For your own suburb, often yes, because proximity drives local results. For the metro-wide term, that is a contest between clinics with far longer review histories and it converts worse anyway.",
        },
        {
          q: "Does Ann Arbor need different content?",
          a: "Yes. A university and hospital town reads claims critically, so pages that cite what the evidence supports and who a treatment does not suit convert better there than anywhere else in the state.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "minnesota",
    name: "Minnesota",
    region: "Midwest",
    timeZone: "Central",
    tier: "growth-metro",
    areas: ["Minneapolis", "St. Paul", "Edina", "Rochester"],
    metaClaim: "Edina holds the money, Rochester holds the Mayo Clinic, and winters move demand.",
    lede: {
      "meta-ads":
        "Minnesota's clinic money concentrates in Edina and the western suburbs, and Rochester is a medical town where credentials matter more than anywhere in the state.",
      seo: "Minneapolis, St. Paul, Edina and Rochester are four separate results, and the long winter genuinely changes which treatments get searched.",
    },
    marketRead:
      "The Twin Cities split into two downtowns and a ring of affluent suburbs, with Edina and the western suburbs carrying much of the aesthetics spend. Rochester is dominated by the Mayo Clinic, producing a patient base that evaluates clinical credentials seriously. Winters are long enough to shift demand toward treatments with visible downtime, which most local accounts never plan for.",
    pains: [
      {
        q: "Demand collapses in January and we cut spend.",
        a: {
          "meta-ads":
            "Winter shifts the treatment mix rather than removing demand. Change what you advertise instead of the budget.",
          seo: "Publish for the season ahead, because a page takes a quarter and the season does not wait.",
        },
      },
      {
        q: "Minneapolis and Edina get run together.",
        a: {
          "meta-ads":
            "They price differently and convert differently. Separate catchments, separate offers.",
          seo: "A metro page cannot win a suburb search. The suburb page is the faster ranking.",
        },
      },
      {
        q: "Rochester patients ask for clinical detail.",
        a: {
          "meta-ads":
            "A Mayo town will. Credentials and protocol outperform any offer you could run there.",
          seo: "Publish the practitioner's training in full. Competitors there often bury it.",
        },
      },
    ],
    straightTalk:
      "The clinics here that cut budget every January are leaving money on the table twice a year. Winter is a different treatment mix, not an absence of demand.",
    firstMoves: {
      "meta-ads": [
        "Change the advertised treatment by season rather than cutting the budget in winter.",
        "Target Edina or your own suburb rather than the Twin Cities metro.",
        "Lead with credentials if you are in or near Rochester.",
      ],
      seo: [
        "Name your own suburb rather than Minneapolis.",
        "Plan content a season ahead, publishing in autumn for winter demand.",
        "Publish credentials and protocol, which this market reads closely.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "How should we handle Minnesota winters?",
          a: "By changing what you advertise rather than how much. Treatments with visible downtime rise when people are indoors and covered up, and anything tied to being outdoors falls. Accounts that simply switch off in January lose the learning and pay to rebuild it in spring.",
        },
        {
          q: "Does Rochester need its own approach?",
          a: "Yes. The Mayo Clinic shapes how patients there evaluate a provider, so credentials, protocol and evidence carry far more weight than an offer. It is also a small market, so size the budget accordingly.",
        },
      ],
      seo: [
        {
          q: "Which Twin Cities searches are worth having?",
          a: "Your own suburb plus the treatment. Edina, Wayzata or Woodbury plus a treatment name is specific and winnable, and the drive is plausible. The metro term is contested and brings enquiries from across two downtowns.",
        },
        {
          q: "Does winter affect search demand?",
          a: "It changes which treatments get searched rather than the total. Publishing against that calendar is a straightforward advantage because almost nobody local does it.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "missouri",
    name: "Missouri",
    region: "Midwest",
    timeZone: "Central",
    tier: "growth-metro",
    areas: ["St. Louis", "Kansas City", "Clayton", "Springfield"],
    metaClaim: "Two metros 250 miles apart, and the Kansas City state line runs through one of them.",
    lede: {
      "meta-ads":
        "Missouri has two metros 250 miles apart, and the Kansas City state line runs straight through the middle of one of them.",
      seo: "St. Louis and Kansas City are separate results, and a Kansas City clinic's catchment usually includes Kansas.",
    },
    marketRead:
      "St. Louis and Kansas City share nothing but a state, and each has affluent suburbs carrying most of the aesthetics spend: Clayton and the western suburbs in St. Louis, Overland Park across the line in Kansas for Kansas City. The Kansas City metro genuinely spans two states, which means the honest catchment for many clinics crosses a border patients ignore entirely.",
    pains: [
      {
        q: "Our Kansas City radius stops at the state line.",
        a: {
          "meta-ads":
            "Which cuts your catchment in half. Patients cross between Missouri and Kansas without thinking about it.",
          seo: "Name both sides on your location page, because a page that ignores the line reads as written by an outsider.",
        },
      },
      {
        q: "One campaign covers both metros.",
        a: {
          "meta-ads":
            "Then it optimises for whichever is cheaper rather than whichever needs patients. Split them.",
          seo: "Separate pages, or the data cannot tell you where demand actually sits.",
        },
      },
      {
        q: "We are in Clayton and marketing as St. Louis.",
        a: {
          "meta-ads":
            "Then you are competing metro-wide for patients minutes away. Naming your suburb is cheaper and converts better.",
          seo: "And ranking against every St. Louis clinic instead of a handful.",
        },
      },
    ],
    straightTalk:
      "In Kansas City the state line is invisible to patients and visible only in your ad account. Draw the radius around the commute and ignore the border.",
    firstMoves: {
      "meta-ads": [
        "Draw the Kansas City radius across the state line, because patients already do.",
        "Split St. Louis and Kansas City into separate campaigns.",
        "Target your own suburb rather than either metro.",
      ],
      seo: [
        "Name your own suburb and, in Kansas City, both sides of the line.",
        "Build treatment pages for your suburb rather than the metro.",
        "Claim the suburban result, which is lighter than the city one.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should a Kansas City clinic target Kansas?",
          a: "Almost certainly. Overland Park and the Johnson County suburbs are part of the same metro and carry much of the income. Excluding them because of a state line removes a large part of your realistic catchment.",
        },
        {
          q: "Can one campaign cover St. Louis and Kansas City?",
          a: "No usefully. They are 250 miles apart with no shared patients, so a combined campaign produces an average that describes neither market.",
        },
      ],
      seo: [
        {
          q: "Which Missouri searches convert best?",
          a: "Your own suburb plus the treatment. Clayton, Ladue or Overland Park plus a treatment name is specific and winnable, and the drive is short. Metro terms bring enquiries from the far side of a large area.",
        },
        {
          q: "Do we need pages for both sides of the Kansas City line?",
          a: "Only with a location on each side. One strong location page that names the towns on both sides honestly serves the metro better than two thin pages competing with each other.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "indiana",
    name: "Indiana",
    region: "Midwest",
    timeZone: "Eastern, with the north west on Central",
    tier: "growth-metro",
    areas: ["Indianapolis", "Carmel", "Fort Wayne", "Bloomington"],
    metaClaim: "Carmel is one of the wealthiest suburbs in the Midwest; the northwest belongs to Chicago.",
    lede: {
      "meta-ads":
        "Indiana's aesthetics money concentrates in Carmel and the northern Indianapolis suburbs, and the state's northwest corner belongs commercially to Chicago.",
      seo: "Indianapolis and Carmel are separate results, and northwest Indiana searches alongside Chicago rather than Indianapolis.",
    },
    marketRead:
      "Carmel, Zionsville and the northern Indianapolis suburbs carry high incomes and much of the state's aesthetics spend, with competition lighter than those incomes would suggest. Indianapolis proper is a steadier market. Fort Wayne and Bloomington are smaller regional centres, and the northwest corner around Gary operates within Chicago's orbit and even its time zone.",
    pains: [
      {
        q: "We are in Carmel and marketing as Indianapolis.",
        a: {
          "meta-ads":
            "Then you have joined the metro auction for patients minutes away. Naming your suburb lowers the price of the same booking.",
          seo: "And you are ranking against every Indianapolis clinic rather than the few in your own suburb.",
        },
      },
      {
        q: "Patients in the northwest never find us.",
        a: {
          "meta-ads":
            "They are looking at Chicago. If you are not there, they are not your catchment.",
          seo: "If you are in the northwest, write for the Chicago market and your own town, not for Indianapolis.",
        },
      },
      {
        q: "Our market is more price-aware than we expected.",
        a: {
          "meta-ads":
            "Then qualify on price in the creative rather than after it, and lead with access.",
          seo: "Answer price on the page as a range. It filters before your front desk does.",
        },
      },
    ],
    straightTalk:
      "Carmel is among the wealthiest suburbs in the Midwest and one of the least contested for its income level. If you are there, stop calling yourself an Indianapolis clinic.",
    firstMoves: {
      "meta-ads": [
        "Target Carmel or your own suburb rather than the Indianapolis metro.",
        "If you are in the northwest, target the Chicago catchment instead.",
        "Qualify on price in the creative rather than leaving it to the first call.",
      ],
      seo: [
        "Name your own suburb consistently rather than Indiana or Indianapolis.",
        "Claim the suburban result, which is light relative to the incomes there.",
        "Publish price ranges, because this market asks early.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is Carmel really a separate market?",
          a: "Commercially, yes. The incomes are far above the metro average and the clinic competition has not caught up, which makes it one of the better value markets in the Midwest. Advertising as Indianapolis gives that advantage away.",
        },
        {
          q: "What about northwest Indiana?",
          a: "It belongs to Chicago. Patients there shop, commute and search toward Illinois, so a clinic in that corner should target the Chicago catchment rather than anything Indianapolis-shaped.",
        },
      ],
      seo: [
        {
          q: "Can we own the Carmel result?",
          a: "Realistically yes, within a quarter or two. There is comparatively little treatment-level content against a very affluent population, which is an unusually good combination in the Midwest.",
        },
        {
          q: "Should we target Indiana as a term?",
          a: "No. Nobody searches for a medspa in Indiana. The suburb or the city plus the treatment is what people type, and it is both easier to win and more likely to convert.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "wisconsin",
    name: "Wisconsin",
    region: "Midwest",
    timeZone: "Central",
    tier: "growth-metro",
    areas: ["Milwaukee", "Madison", "Green Bay"],
    metaClaim: "Madison and Milwaukee behave differently, and Chicago pulls from the southeast.",
    lede: {
      "meta-ads":
        "Milwaukee and Madison behave differently enough to need separate campaigns, and Chicago quietly pulls patients out of the state's southeast corner.",
      seo: "Milwaukee, Madison and Green Bay are three separate results, all lighter on treatment content than their size suggests.",
    },
    marketRead:
      "Milwaukee is a steady market with affluent northern suburbs, Madison combines university and state government employment with a research-driven patient base, and Green Bay serves a wide regional catchment. The southeast corner sits close enough to Chicago that higher-value patients will consider the drive, which a local clinic can argue against and rarely does.",
    pains: [
      {
        q: "Patients drive to Chicago for bigger treatments.",
        a: {
          "meta-ads":
            "Then compete on the hour saved and the local follow-up. Both are true and seldom said.",
          seo: "Write the comparison honestly, including where Chicago genuinely wins.",
        },
      },
      {
        q: "Madison patients research everything.",
        a: {
          "meta-ads":
            "A university and government town will. Explanation and credentials outperform urgency there.",
          seo: "Publish the thorough page. In Madison that is the content that ranks and converts.",
        },
      },
      {
        q: "Winter flattens demand.",
        a: {
          "meta-ads":
            "It shifts the treatment mix rather than removing it. Change what you advertise instead of the budget.",
          seo: "Publish ahead of the season rather than inside it.",
        },
      },
    ],
    straightTalk:
      "Southeastern Wisconsin's real competitor is a Chicago clinic ninety minutes away. Argue against the drive, because you will not win on reputation or budget.",
    firstMoves: {
      "meta-ads": [
        "Separate Milwaukee and Madison into their own campaigns.",
        "Build the anti-Chicago argument into the creative if you are in the southeast.",
        "Change the advertised treatment by season rather than cutting winter spend.",
      ],
      seo: [
        "Name your own city rather than Wisconsin.",
        "Write the thorough explanatory pages Madison rewards.",
        "Publish ahead of the season rather than during it.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should we advertise toward Chicago?",
          a: "Generally no. You would bid into a far larger auction against clinics closer to those patients. The better trade is keeping the Wisconsin demand that currently drives south.",
        },
        {
          q: "Does Madison need a different approach?",
          a: "Yes. A university and state government town reads claims critically and responds to explanation rather than urgency, which is closer to how Boulder or the Research Triangle behave than to Milwaukee.",
        },
      ],
      seo: [
        {
          q: "Which Wisconsin market is easiest to rank in?",
          a: "All three are comparatively open, and Madison is often the thinnest on treatment-level content despite its income and education levels. A finished profile plus a few good pages can win a local result in a quarter or two.",
        },
        {
          q: "Is Green Bay worth separate content?",
          a: "With a location there, yes. It serves a wide regional catchment two hours from Milwaukee, and a page claiming it from the south would not rank or convert.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "iowa",
    name: "Iowa",
    region: "Midwest",
    timeZone: "Central",
    tier: "emerging-market",
    areas: ["Des Moines", "Cedar Rapids", "Davenport"],
    metaClaim: "Des Moines is steady and winnable; the Quad Cities catchment crosses into Illinois.",
    lede: {
      "meta-ads":
        "Des Moines is a steady, under-marketed metro, and the Quad Cities catchment crosses into Illinois without patients thinking about it.",
      seo: "Des Moines, Cedar Rapids and Davenport are separate results, all thin enough to own outright.",
    },
    marketRead:
      "Des Moines has grown steadily on insurance and finance employment, with good incomes and very little clinic marketing. Cedar Rapids and Davenport serve smaller regional catchments, and Davenport sits in the Quad Cities where the metro spans the Mississippi into Illinois. Competition statewide is light, so local search is cheap to win and the paid audience is the limiting factor.",
    pains: [
      {
        q: "Nobody here is advertising, so should we?",
        a: {
          "meta-ads":
            "Yes, carefully. A thin auction makes attention cheap, but the audience is finite and a ceiling should be planned.",
          seo: "Thin competition also means the local result is available now, which is the cheaper of the two.",
        },
      },
      {
        q: "Our Quad Cities radius stops at the river.",
        a: {
          "meta-ads":
            "Which halves your catchment. Patients cross between Iowa and Illinois routinely.",
          seo: "Name both sides on your location page, honestly.",
        },
      },
      {
        q: "Patients travel to Chicago or Minneapolis.",
        a: {
          "meta-ads":
            "Then advertise what is genuinely better done locally: being seen quickly and local follow-up.",
          seo: "Say on the page what does not need a trip, because that is what people research.",
        },
      },
    ],
    straightTalk:
      "Iowa is a market where local search is almost unclaimed. I would take the organic result first and treat paid media as the second step rather than the first.",
    firstMoves: {
      "meta-ads": [
        "Size the audience and agree a ceiling before launch.",
        "Draw the Quad Cities radius across the river, because patients already do.",
        "Advertise what patients will stay local for.",
      ],
      seo: [
        "Claim the local result, which here is a matter of weeks.",
        "Name your own city rather than Iowa.",
        "Finish the Google Business Profile first; it is most of local search here.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is Des Moines worth a campaign?",
          a: "Yes, on a modest budget. Incomes are solid, the auction is thin and almost no clinics advertise seriously. Expect a ceiling, because the metro is not large.",
        },
        {
          q: "Should a Davenport clinic target Illinois?",
          a: "Yes. The Quad Cities is one metro across a river and patients cross it without thinking. The state line matters for your licensing, not for the drive.",
        },
      ],
      seo: [
        {
          q: "How fast can an Iowa clinic rank?",
          a: "Quickly, because competing treatment content barely exists. A finished profile and a couple of genuinely useful pages can own a local result in weeks and hold it cheaply.",
        },
        {
          q: "Is it worth targeting Iowa as a term?",
          a: "No. Des Moines, Cedar Rapids or Davenport plus the treatment is what people type, and the state term has almost no volume.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "kansas",
    name: "Kansas",
    region: "Midwest",
    timeZone: "Central",
    tier: "emerging-market",
    areas: ["Overland Park", "Wichita", "Kansas City"],
    metaClaim: "Overland Park is really Kansas City, and that is the state's wealthiest market.",
    lede: {
      "meta-ads":
        "Overland Park is commercially part of Kansas City rather than part of Kansas, and it holds the state's wealthiest clinic market.",
      seo: "Overland Park and Wichita are unrelated markets three hours apart. One of them shares a metro with Missouri.",
    },
    marketRead:
      "Johnson County, through Overland Park and Leawood, is affluent and functions as part of the Kansas City metro, which spans the Missouri line. Wichita is a separate regional market three hours away with lower treatment values and light competition. Treating Kansas as one market misses that its best catchment belongs to a metro in another state.",
    pains: [
      {
        q: "Our radius stops at the Missouri line.",
        a: {
          "meta-ads":
            "Which cuts the Kansas City metro in half. Patients cross it without noticing.",
          seo: "Name both sides on the location page, because your catchment genuinely spans them.",
        },
      },
      {
        q: "Wichita advice does not fit Overland Park.",
        a: {
          "meta-ads":
            "It should not. One is an affluent metro suburb, the other a standalone regional market.",
          seo: "Separate pages, and separate expectations about treatment values and ranking speed.",
        },
      },
      {
        q: "We are invisible outside our own county.",
        a: {
          "meta-ads":
            "Which is usually correct. Johnson County is where the income is and where the drive is plausible.",
          seo: "Proximity drives local results, so widening is a second location rather than a bigger budget.",
        },
      },
    ],
    straightTalk:
      "If you are in Overland Park, you are in the Kansas City market and should be targeting it across the state line. Treating Kansas as your market gives away the better half of your catchment.",
    firstMoves: {
      "meta-ads": [
        "Draw the radius across the Missouri line if you are in Johnson County.",
        "Separate Wichita from the Kansas City suburbs entirely.",
        "Target your own county rather than the state.",
      ],
      seo: [
        "Name Overland Park or your own city rather than Kansas.",
        "Claim the Johnson County result, which is light relative to its incomes.",
        "Build treatment pages for your suburb rather than the metro.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should an Overland Park clinic advertise into Missouri?",
          a: "Yes. It is one metro across a state line and patients move freely between the two. Excluding Missouri removes much of your realistic catchment and raises your effective cost per booking.",
        },
        {
          q: "Is Wichita worth advertising in?",
          a: "Yes, on a small budget with a tight radius. It is a thin auction with lower treatment values, so set expectations and the budget to the market rather than copying a Johnson County plan.",
        },
      ],
      seo: [
        {
          q: "Can we own the Johnson County result?",
          a: "Realistically yes, within a quarter or two. The incomes are high and clinic content is comparatively thin, which is the combination that makes local SEO pay fastest.",
        },
        {
          q: "Overland Park or Kansas City in our titles?",
          a: "Overland Park, with Kansas City as context. Patients there search their own suburb, and proximity decides local results. The metro term is contested across two states.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "nebraska",
    name: "Nebraska",
    region: "Midwest",
    timeZone: "Central, with the west on Mountain",
    tier: "emerging-market",
    areas: ["Omaha", "Lincoln", "Bellevue"],
    metaClaim: "Omaha is the market, and its catchment crosses the river into Iowa.",
    lede: {
      "meta-ads":
        "Omaha is effectively Nebraska's only aesthetics market, and its catchment crosses the river into Iowa.",
      seo: "Omaha and Lincoln are separate results an hour apart, and both are thin enough to own.",
    },
    marketRead:
      "Omaha has a steady economy built on insurance, finance and healthcare, with good incomes and very little clinic marketing. Its metro crosses the Missouri River into Council Bluffs, Iowa. Lincoln is a separate university and government market an hour away, and the rest of the state is rural with a western corner on Mountain time.",
    pains: [
      {
        q: "Our radius stops at the river.",
        a: {
          "meta-ads":
            "Which cuts the Omaha metro short. Council Bluffs is part of the same commute.",
          seo: "Name both sides honestly on the location page.",
        },
      },
      {
        q: "Nobody here advertises, so is it worth it?",
        a: {
          "meta-ads":
            "Yes, carefully, because attention is cheap. The audience is finite though, so plan a ceiling rather than an open budget.",
          seo: "And the local result is almost unclaimed, which is the cheaper first move.",
        },
      },
      {
        q: "Lincoln and Omaha get run together.",
        a: {
          "meta-ads":
            "An hour apart with little shared catchment. Separate campaigns give you usable reporting.",
          seo: "Separate pages, so you can see which market actually has demand.",
        },
      },
    ],
    straightTalk:
      "Omaha is a steady, under-marketed metro where local search is nearly unclaimed. I would take the organic result first and treat media as the second step.",
    firstMoves: {
      "meta-ads": [
        "Draw the radius across the river to include Council Bluffs.",
        "Separate Omaha and Lincoln into their own campaigns.",
        "Size the audience and agree a ceiling before launch.",
      ],
      seo: [
        "Claim the local result, which here takes weeks rather than quarters.",
        "Name your own city rather than Nebraska.",
        "Finish the Google Business Profile, because it is most of local search here.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is Omaha big enough for a campaign?",
          a: "Yes, for most treatments, on a modest budget. Incomes are solid and the auction is thin. Expect a ceiling, and include Council Bluffs in the catchment rather than stopping at the state line.",
        },
        {
          q: "Should we advertise statewide?",
          a: "No. Outside Omaha and Lincoln the population is rural and spread over long distances, and a statewide radius would buy impressions from people hours away.",
        },
      ],
      seo: [
        {
          q: "How fast can an Omaha clinic rank?",
          a: "Quickly, because competing treatment content is thin. A finished profile and a couple of good pages can own the local result in weeks.",
        },
        {
          q: "Is Lincoln worth separate content?",
          a: "With a location there, yes. It is a distinct university and government market an hour away, and a page claiming it from Omaha would not rank well or convert.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "north-dakota",
    name: "North Dakota",
    region: "Midwest",
    timeZone: "Central, with the south west on Mountain",
    tier: "emerging-market",
    areas: ["Fargo", "Bismarck", "Grand Forks"],
    metaClaim: "Fargo's metro crosses into Minnesota, and the winter is long enough to plan around.",
    lede: {
      "meta-ads":
        "Fargo is North Dakota's main market and its metro crosses into Minnesota. The winter here is long enough to change what people ask for.",
      seo: "Fargo, Bismarck and Grand Forks are small, separate and almost uncontested results.",
    },
    marketRead:
      "Fargo has grown steadily and its metro extends across the river into Moorhead, Minnesota, so the honest catchment spans two states. Bismarck and Grand Forks are smaller regional centres serving wide rural areas. Winters are long and severe enough to shift demand toward treatments with visible downtime, and the state's southwest corner sits on Mountain time.",
    pains: [
      {
        q: "Our radius stops at the river.",
        a: {
          "meta-ads":
            "Which halves the Fargo metro. Moorhead is part of the same commute and patients cross daily.",
          seo: "Name both sides on the location page, honestly.",
        },
      },
      {
        q: "Winter changes what people ask for.",
        a: {
          "meta-ads":
            "It genuinely does. Advertise the treatments that suit being indoors and covered up rather than cutting spend.",
          seo: "Publish ahead of the season, because a page takes a quarter to work.",
        },
      },
      {
        q: "The audience is small and we covered it.",
        a: {
          "meta-ads":
            "Then extra budget buys repetition, and a stop rule is the honest answer.",
          seo: "Hold the organic result instead, which costs very little once won.",
        },
      },
    ],
    straightTalk:
      "Fargo is one metro across a state line and a market where local search is effectively unclaimed. Take the organic result first; media is optional after that.",
    firstMoves: {
      "meta-ads": [
        "Draw the radius across the river to include Moorhead.",
        "Advertise the treatments that suit a long winter rather than cutting the budget.",
        "Size the audience and agree a ceiling before launch.",
      ],
      seo: [
        "Claim the local result, which here can take weeks.",
        "Name your own city rather than the state.",
        "Publish ahead of the season rather than inside it.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should a Fargo clinic target Minnesota?",
          a: "Yes. Fargo and Moorhead are one metro across a river and patients cross without thinking. Stopping at the state line removes part of your realistic catchment for no reason.",
        },
        {
          q: "Does the winter really matter?",
          a: "Enough to plan around. Treatments with visible downtime rise when people are indoors for months, and anything tied to being outdoors falls. Planning the calendar around it is an easy advantage because nobody local does.",
        },
      ],
      seo: [
        {
          q: "Can we be the first result here?",
          a: "Almost certainly, and quickly, because competing content barely exists. The limit is the size of the audience rather than the difficulty of the ranking.",
        },
        {
          q: "Is Bismarck worth separate content?",
          a: "With a location there, yes. It is three hours from Fargo, serves its own rural catchment, and a page claiming it from the east would not rank or convert.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "south-dakota",
    name: "South Dakota",
    region: "Midwest",
    timeZone: "Central and Mountain",
    tier: "emerging-market",
    areas: ["Sioux Falls", "Rapid City"],
    metaClaim: "Sioux Falls is a healthcare hub; Rapid City runs partly on Black Hills tourism.",
    lede: {
      "meta-ads":
        "South Dakota has two markets in two time zones: Sioux Falls, a regional healthcare hub, and Rapid City, which runs partly on tourism.",
      seo: "Sioux Falls and Rapid City are five hours and one time zone apart. Both local results are thin and separately winnable.",
    },
    marketRead:
      "Sioux Falls has grown into a regional healthcare centre drawing patients from several surrounding states, which makes its catchment wider than its population suggests. Rapid City sits on Mountain time near the Black Hills and carries a summer visitor season. The two share nothing, and competition in both is minimal.",
    pains: [
      {
        q: "Patients drive in from other states.",
        a: {
          "meta-ads":
            "Then the radius should follow the drive rather than the border, and the creative should say what justifies the trip.",
          seo: "Name the regional towns patients travel from. In a wide catchment that is useful information.",
        },
      },
      {
        q: "Rapid City summers are a different business.",
        a: {
          "meta-ads":
            "They are. A visitor season needs its own campaign and a same-week offer if your availability suits.",
          seo: "A seasonal page about availability and what suits a short stay, separate from the rest.",
        },
      },
      {
        q: "Two time zones complicate scheduling.",
        a: {
          "meta-ads":
            "Schedule delivery to the hours your team answers rather than running across both.",
          seo: "Get the profile hours right for your own zone, including holidays.",
        },
      },
    ],
    straightTalk:
      "Sioux Falls draws from a wider area than its population implies, and Rapid City is a seasonal market in a different time zone. Running them together produces numbers that describe neither.",
    firstMoves: {
      "meta-ads": [
        "Separate Sioux Falls and Rapid City entirely, including their calendars.",
        "Set the Sioux Falls radius by drive time across state lines.",
        "Build Rapid City's summer as its own campaign if you serve visitors.",
      ],
      seo: [
        "Claim the local result, which here is thin and quick to win.",
        "Name the regional towns your patients travel from.",
        "Get hours right for your own time zone and the season.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is Sioux Falls bigger than it looks?",
          a: "Commercially, yes. As a regional healthcare hub it draws patients from surrounding states, so the honest catchment is a drive-time radius that crosses borders rather than the city population.",
        },
        {
          q: "Should we advertise in Rapid City year round?",
          a: "Only if the resident audience supports it. Much of the demand there is seasonal, so a flat annual budget spends heavily into months when the visitors are not present.",
        },
      ],
      seo: [
        {
          q: "How competitive is South Dakota?",
          a: "Barely. Competing treatment-level content is almost absent in both markets, so a finished profile and a couple of useful pages can own a local result within weeks.",
        },
        {
          q: "Should we target both cities from one site?",
          a: "Only with a location in each. They are five hours apart in different time zones, and a single page claiming both would rank for neither.",
        },
      ],
    },
    cities: [],
  },
];
