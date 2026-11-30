import type { StateMarket } from "../usa-locations";

/** Northeast. Dense, expensive, and divided by county lines patients actually respect. */
export const northeast: StateMarket[] = [
  {
    slug: "new-york",
    name: "New York",
    region: "Northeast",
    timeZone: "Eastern",
    tier: "ultra-competitive",
    areas: ["Manhattan", "Brooklyn", "Long Island", "Westchester", "Buffalo", "Rochester"],
    metaClaim: "Manhattan, Brooklyn, Long Island and Westchester are four markets, not one.",
    lede: {
      "meta-ads":
        "New York is four separate markets that happen to share a state. Manhattan prices have nothing to do with Westchester's, and a campaign spanning them optimises for the cheapest rather than the best.",
      seo: "There is no New York search worth ranking for. There are neighbourhood searches, borough searches and county searches, and they behave nothing alike.",
    },
    marketRead:
      "New York concentrates enormous clinic competition into Manhattan, with distinct and significantly different markets in Brooklyn, on Long Island and in Westchester. Manhattan patients will walk ten blocks and not travel thirty; suburban patients will drive twenty minutes and not take a train. Upstate is a different business again, with light competition and modest demand.",
    pains: [
      {
        q: "Our costs are Manhattan costs and our patients are not.",
        a: {
          "meta-ads":
            "Check the radius. A great many outer-borough and suburban accounts are quietly buying Manhattan impressions.",
          seo: "Same cause: pages written to compete with Manhattan clinics rather than to win their own neighbourhood.",
        },
      },
      {
        q: "Patients will not travel even short distances.",
        a: {
          "meta-ads":
            "Which is correct and should shape the targeting. In the city the catchment is walking distance and a subway stop, not a mile radius.",
          seo: "Name the neighbourhood and the nearest station. It sorts the enquiry before it arrives.",
        },
      },
      {
        q: "We are competing with clinics advertising continuously.",
        a: {
          "meta-ads":
            "Their spend is spread across everything. Yours can sit behind one treatment in one neighbourhood, which is the only arithmetic that favours you.",
          seo: "At treatment level most of them are thinner than their budgets suggest.",
        },
      },
    ],
    straightTalk:
      "A New York campaign that is not drawn tightly around a neighbourhood or a county is a donation to the auction. The state name is the least useful targeting decision available to you.",
    firstMoves: {
      "meta-ads": [
        "Draw the catchment around the neighbourhood or county your patients actually come from, not the metro.",
        "Concentrate on one treatment rather than covering your whole menu.",
        "Verify tracking server side, with no treatment detail in any URL or parameter.",
      ],
      seo: [
        "Target your neighbourhood, borough or county rather than New York.",
        "Name the nearest station and the cross streets, because that is how this market judges distance.",
        "Publish treatment-level depth, where better funded competitors are weakest.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Can one campaign cover the city and the suburbs?",
          a: "It can run and it will mislead you. Manhattan, Brooklyn, Long Island and Westchester have different auction prices and different travel behaviour, so a combined campaign drifts toward the cheapest impressions rather than the best patients. Separate catchments, separate budgets.",
        },
        {
          q: "Is upstate New York worth advertising in?",
          a: "With a location there, yes, on a small budget and a tight radius. Buffalo and Rochester are thin auctions where a modest spend goes far, and in both the honest first step is usually the Google Business Profile rather than paid media.",
        },
      ],
      seo: [
        {
          q: "What is the right geographic target in New York?",
          a: "The smallest unit you genuinely serve: the neighbourhood in the city, the town on Long Island, the county in Westchester. Proximity dominates local results here because patients will not travel far, so a broader page is both harder to win and worth less when you win it.",
        },
        {
          q: "Does the subway matter for local SEO?",
          a: "For conversion, considerably. Naming the nearest station and the walking time answers the question a city patient asks first, and it is the detail most clinic pages omit. It will not change your ranking much and it will change how many rankings turn into bookings.",
        },
      ],
    },
    cities: [
      {
        slug: "manhattan",
        name: "Manhattan",
        tier: "ultra-competitive",
        areas: ["Upper East Side", "Flatiron", "SoHo", "Midtown", "Tribeca", "Upper West Side"],
        metaClaim: "The densest, most expensive clinic market in the country, measured in blocks.",
        lede: {
          "meta-ads":
            "Manhattan is the densest and most expensive clinic market in the country, and the catchment is measured in blocks. Concentration is not a tactic here, it is the only option.",
          seo: "Upper East Side and SoHo are separate results. A Manhattan-wide page competes with hundreds of clinics and is nearest to almost none of the patients it reaches.",
        },
        marketRead:
          "Manhattan has an extraordinary concentration of aesthetic clinics, dermatologists and plastic surgeons, many with decades of reputation, and patients who will not travel across the island for a consultation. Competition is well funded and continuous. Specificity and credentials carry more weight than brand here, and the practitioner is what patients actually choose.",
        pains: [
          {
            q: "Our cost per enquiry is the highest we have ever seen.",
            a: {
              "meta-ads":
                "It should be, and against Manhattan treatment values it can still work. Cost per lead is the wrong number to judge this market by.",
              seo: "And it rises every year, which is the argument for owning the organic result rather than renting attention.",
            },
          },
          {
            q: "Patients will not cross town to us.",
            a: {
              "meta-ads":
                "Correct, so stop paying to ask them. A radius of a dozen blocks and a subway line is the honest catchment.",
              seo: "Name the neighbourhood and the station. That is the proximity signal that actually matters here.",
            },
          },
          {
            q: "We are competing with names everybody knows.",
            a: {
              "meta-ads":
                "Then compete on access and the specific treatment, not on reputation. A four week wait at a famous clinic is your opening.",
              seo: "Publish the practitioner's credentials in full. It is the one thing a famous competitor cannot lend you.",
            },
          },
        ],
        straightTalk:
          "In Manhattan the catchment is blocks, not miles. A clinic on the Upper East Side advertising to all of Manhattan is funding the auction for patients who will never walk that far.",
        firstMoves: {
          "meta-ads": [
            "Redraw the catchment to blocks and a subway line, then re-measure on booked consultations.",
            "Concentrate the entire budget behind one treatment and one practitioner.",
            "Lead with access, because a long wait at a famous clinic is the opening you have.",
          ],
          seo: [
            "Build the neighbourhood page and name the nearest station and cross streets.",
            "Publish the practitioner's credentials in full, which is what this market buys.",
            "Check what AI assistants say when asked to compare clinics in your neighbourhood.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "What is a realistic Manhattan radius?",
              a: "Far smaller than any default: a neighbourhood and the subway line that serves it. Patients here measure distance in blocks and minutes walked, and an enquiry from thirty blocks away is usually an enquiry that will not attend.",
            },
            {
              q: "Is Meta viable at Manhattan prices?",
              a: "On one treatment with high patient value, often yes, judged on revenue per patient rather than cost per lead. Spread across a full menu it is usually not, and that is the version most clinics try before concluding the channel does not work here.",
            },
          ],
          seo: [
            {
              q: "Can we outrank long-established Manhattan clinics?",
              a: "Not on the broad terms, and I will not pretend otherwise. On your neighbourhood plus the treatment, on the practitioner's name, and in AI answers, yes, because those depend on specificity rather than on decades of accumulated reviews.",
            },
            {
              q: "How much does the practitioner page matter here?",
              a: "It is often the most valuable page on the site. Manhattan patients choose a person, not a clinic, and an assistant asked to recommend somebody needs a named clinician with checkable credentials to point at. Most competitor sites bury that behind a team grid.",
            },
          ],
        },
      },
      {
        slug: "long-island",
        name: "Long Island",
        tier: "growth-metro",
        areas: ["Garden City", "Huntington", "Great Neck", "Manhasset", "Hamptons", "Massapequa"],
        metaClaim: "Affluent, car-based and seasonal at the eastern end: nothing like the city.",
        lede: {
          "meta-ads":
            "Long Island is affluent, car-based and nothing like the city twenty miles away. Patients here will drive twenty minutes and will not take the train into Manhattan for a consultation.",
          seo: "Nassau and Suffolk behave differently, and the eastern end is seasonal. The town is the unit that ranks and converts.",
        },
        marketRead:
          "Long Island combines high household incomes, a car-based population willing to drive a reasonable distance, and a sharp seasonal swing at the eastern end. Clinic competition is moderate and clustered in the wealthier Nassau towns. A meaningful share of patients would otherwise go into Manhattan, which makes local convenience a genuine selling point.",
        pains: [
          {
            q: "Our patients go into the city for treatments we offer.",
            a: {
              "meta-ads":
                "They do not know you offer them. Local awareness is cheaper here than Manhattan's auction by a wide margin.",
              seo: "A page naming the treatment and the town intercepts the search that currently sends them to Manhattan.",
            },
          },
          {
            q: "Summer is chaos and winter is quiet.",
            a: {
              "meta-ads":
                "At the eastern end that is the market, not the campaign. Separate the seasonal window and compare year on year.",
              seo: "Publish in winter for what summer will need, and judge rankings against the same month last year.",
            },
          },
          {
            q: "We cannot tell Nassau from Suffolk in the reporting.",
            a: {
              "meta-ads":
                "One campaign covering both will not show you. Separate catchments answer it quickly.",
              seo: "Separate town pages do the same, and then Search Console tells you where the demand is.",
            },
          },
        ],
        straightTalk:
          "Your strongest argument on Long Island is that somebody does not have to go into Manhattan. Most clinics here never actually say that, and it is cheaper to say than anything else you could buy.",
        firstMoves: {
          "meta-ads": [
            "Make the local convenience argument explicitly: the same treatment, no trip into the city.",
            "Separate Nassau and Suffolk catchments so the reporting means something.",
            "Treat the eastern seasonal window as its own campaign.",
          ],
          seo: [
            "Build the page for your own town rather than for Long Island.",
            "Say plainly what patients would otherwise travel into Manhattan for.",
            "Finish the profile and run reviews steadily, because affluent suburbs read them closely.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "Should we advertise into Manhattan from Long Island?",
              a: "Almost never. You would pay the most expensive auction in the country to ask somebody to travel away from clinics on their own block. The traffic runs the other way, and your campaign should too.",
            },
            {
              q: "How far will Long Island patients drive?",
              a: "Further than a Manhattan patient will walk and less far than owners hope: typically fifteen to twenty-five minutes for a first consultation, more for a practitioner they have chosen deliberately. I set it from your existing patient list rather than from a county map.",
            },
          ],
          seo: [
            {
              q: "Long Island or the town in our pages?",
              a: "The town, with the county as context. Garden City, Huntington or Great Neck plus the treatment is winnable and convert well because the drive is short. Long Island as a term spans two counties and a hundred miles, and it is nearest to nobody.",
            },
            {
              q: "Is the Hamptons worth separate content?",
              a: "Only with a presence there, and then as a genuinely seasonal page about availability and what suits a short stay. Written from a Nassau clinic it would be a page about a market you do not serve, which is the pattern that puts the rest of a site at risk.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "new-jersey",
    name: "New Jersey",
    region: "Northeast",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Paramus", "Hoboken", "Princeton", "Morristown", "Short Hills", "Cherry Hill"],
    metaClaim: "Affluent, dense and split between two metros, with county-level loyalty.",
    lede: {
      "meta-ads":
        "New Jersey is affluent, dense and split between the New York and Philadelphia metros. County is the unit that matters, and patients here are unusually unwilling to cross one.",
      seo: "Bergen, Essex, Mercer and Camden counties are separate markets. A state-level page competes in all of them and belongs to none.",
    },
    marketRead:
      "New Jersey has high incomes, dense population and a clinic market shaped by two metros pulling in opposite directions. Northern counties orient toward New York, southern ones toward Philadelphia, and patients tend to stay within their county for routine care. Competition is real in the affluent northern suburbs and lighter in the centre and south.",
    pains: [
      {
        q: "Our ads reach New York and we cannot afford it.",
        a: {
          "meta-ads":
            "A radius drawn around northern New Jersey spills into the most expensive auction in the country. Tighten it to your county.",
          seo: "And pages written against New York clinics compete with hundreds instead of a handful.",
        },
      },
      {
        q: "Patients will not cross the county line.",
        a: {
          "meta-ads":
            "Which is real here and should shape the targeting. County and adjacent town is the honest catchment.",
          seo: "Name the county and the town. It is how this market describes where it lives.",
        },
      },
      {
        q: "We cannot tell which towns our patients come from.",
        a: {
          "meta-ads":
            "Split catchments and it becomes obvious inside a month.",
          seo: "A town page plus Search Console gives you the same answer for free.",
        },
      },
    ],
    straightTalk:
      "Most northern New Jersey accounts are paying New York prices by accident. Pulling the radius back to the county line is usually the single biggest improvement available, and it costs nothing.",
    firstMoves: {
      "meta-ads": [
        "Pull the radius back inside your county so you stop buying New York impressions.",
        "Split catchments by county to see where patients actually come from.",
        "Verify tracking end to end before any budget moves.",
      ],
      seo: [
        "Name your county and town consistently in the profile, titles and location page.",
        "Build treatment pages with the town attached rather than New Jersey.",
        "Run reviews steadily, because affluent suburban patients compare them closely.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Why are our New Jersey ads so expensive?",
          a: "Usually because the radius reaches into New York City. Northern New Jersey sits close enough that a generous radius imports Manhattan auction prices for patients who would never cross the river for a consultation. Tightening to the county typically cuts the cost per booking immediately.",
        },
        {
          q: "Should we target Philadelphia from South Jersey?",
          a: "Only with a location there. Cherry Hill and Philadelphia are separated by a river and a toll, which patients treat as a real boundary. Your own county converts better and costs considerably less.",
        },
      ],
      seo: [
        {
          q: "What geographic term should a New Jersey clinic use?",
          a: "The town, with the county as support. New Jersey as a term is competed for by clinics in two different metros and is nearest to nobody. Paramus, Morristown or Princeton plus the treatment is specific, winnable and matches how patients here describe where they live.",
        },
        {
          q: "Do we need pages for every town we serve?",
          a: "No. One strong page for the town you are in, naming the neighbouring towns as context, and additional pages only where you have another location. Pages for every nearby town is the doorway pattern and it competes with your own strongest page.",
        },
      ],
    },
    cities: [
      {
        slug: "paramus",
        name: "Paramus",
        tier: "growth-metro",
        areas: ["Ridgewood", "Hackensack", "Fort Lee", "Englewood", "Teaneck"],
        metaClaim: "Bergen County incomes without Manhattan auction prices, if you set the radius right.",
        lede: {
          "meta-ads":
            "Paramus and Bergen County have strong incomes and sit just far enough from Manhattan to avoid its auction prices, as long as the radius is drawn properly.",
          seo: "Bergen County patients search their own town. Ridgewood and Fort Lee are separate results and both are winnable.",
        },
        marketRead:
          "Bergen County is affluent, densely populated and close enough to New York that clinic competition is real without being Manhattan-scale. Patients are accustomed to driving short distances between towns and routinely compare several clinics. A great deal of local demand leaks into Manhattan simply because local clinics never argue against the trip.",
        pains: [
          {
            q: "Patients mention they also looked in the city.",
            a: {
              "meta-ads":
                "Then answer it directly in the creative: the same treatment, no bridge, no parking, seen sooner.",
              seo: "Put that comparison on the page. It is the most persuasive thing a Bergen clinic can say.",
            },
          },
          {
            q: "Our radius keeps pulling in New York.",
            a: {
              "meta-ads":
                "Tighten it to the county. You are currently bidding against Manhattan clinics for people who live near you.",
              seo: "And write for Bergen towns rather than the metro, which is a far shorter queue.",
            },
          },
          {
            q: "Every clinic here looks the same.",
            a: {
              "meta-ads":
                "Because the offers are identical. The named practitioner and the wait time are what differ.",
              seo: "Publish both, specifically. It is what a comparison shopper and an AI assistant are looking for.",
            },
          },
        ],
        straightTalk:
          "Your competitor is not the clinic down Route 17, it is the idea of going into Manhattan. Argue against the trip and you win patients nobody else is even addressing.",
        firstMoves: {
          "meta-ads": [
            "Draw the radius inside Bergen County so you stop buying Manhattan impressions.",
            "Build the creative around not having to go into the city.",
            "Verify tracking with one test booking followed into Ads Manager.",
          ],
          seo: [
            "Target your own town and the adjacent ones rather than the metro.",
            "Write the Manhattan comparison on the page: time, parking, wait, cost.",
            "Finish the profile and run reviews steadily, because this market compares carefully.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "How do we stop our ads reaching New York?",
              a: "Tighten the radius to the county rather than a mile count, and exclude the city explicitly. It is a five minute change that usually produces the largest single improvement in a Bergen County account, because Manhattan impressions cost multiples of local ones.",
            },
            {
              q: "What message works best in Bergen County?",
              a: "The anti-trip argument: the same treatment, no bridge, no parking, and an earlier appointment than a Manhattan clinic will offer. Patients here are actively weighing that decision and almost no local clinic says it out loud.",
            },
          ],
          seo: [
            {
              q: "Which Bergen County searches are worth having?",
              a: "Your town plus the treatment, then the adjacent towns. Ridgewood, Fort Lee or Hackensack plus a treatment name are specific, winnable and reflect how patients here search. County-wide and metro terms bring comparison traffic with weaker intent.",
            },
            {
              q: "Should we mention Manhattan on our pages?",
              a: "Yes, as a comparison rather than a target. A page that honestly sets out the time, parking and waiting-list difference between your clinic and a city one answers the question this market is already asking, and it is a page none of your local competitors has bothered to write.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "massachusetts",
    name: "Massachusetts",
    region: "Northeast",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Boston", "Cambridge", "Brookline", "Newton", "Wellesley", "Worcester"],
    metaClaim: "A medically literate market where credentials outperform offers.",
    lede: {
      "meta-ads":
        "Massachusetts is the most medically literate market in the country, with teaching hospitals shaping how patients evaluate a clinic. Credentials outperform offers here by a wide margin.",
      seo: "Boston, Cambridge and Brookline are separate results in a compact area. Precision about where you are matters more than reach.",
    },
    marketRead:
      "Greater Boston's patients are unusually well informed about medical claims, partly because so many work in or near healthcare and research. They check credentials, notice overstatement and distrust urgency. The area is also compact and transit-oriented, so a clinic's catchment is small and precise. Competition is real but concentrated in a handful of affluent towns.",
    pains: [
      {
        q: "Our claims get picked apart.",
        a: {
          "meta-ads":
            "Then make smaller, defensible claims with a credential attached. In this market that converts better than a bigger promise.",
          seo: "Publish what the evidence supports and what it does not. It is the content competitors here will not write.",
        },
      },
      {
        q: "Patients compare us with hospital-affiliated clinics.",
        a: {
          "meta-ads":
            "Compete on access and attention rather than institutional weight: how soon, and with whom.",
          seo: "Name the practitioner and their training. Institutional competitors are often vaguest about the individual.",
        },
      },
      {
        q: "Our catchment is smaller than we expected.",
        a: {
          "meta-ads":
            "It is a transit city. Targeting should follow lines and walking distance rather than a mile radius.",
          seo: "Name the neighbourhood and nearest station, which is how this market measures distance.",
        },
      },
    ],
    straightTalk:
      "This is the market where an overstated claim costs you most. Say less, prove it, and name the clinician: that is a genuine advantage for an independent over a chain's national copy.",
    firstMoves: {
      "meta-ads": [
        "Rewrite claims smaller and attach a credential to each one.",
        "Target transit lines and walking distance rather than a mile radius.",
        "Verify tracking server side, with no treatment detail in any parameter.",
      ],
      seo: [
        "Publish the practitioner's training and what the evidence does and does not support.",
        "Target your own neighbourhood or town rather than Greater Boston.",
        "Keep the profile current, because this market checks before it books.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Why do aggressive offers fail in Boston?",
          a: "Because a large share of this audience works in or adjacent to healthcare and reads a strong claim as a reason for suspicion. Smaller claims with credentials attached outperform discounts, which is unusual and works in favour of a clinic with a genuinely qualified practitioner.",
        },
        {
          q: "How small should the catchment be?",
          a: "Smaller than almost anywhere outside Manhattan. Greater Boston is compact and transit-shaped, so the practical catchment is a few neighbourhoods and the line that connects them. A ten mile radius here crosses several markets patients treat as separate.",
        },
      ],
      seo: [
        {
          q: "What content performs best in Greater Boston?",
          a: "Precise, credentialed and candid: who performs the treatment, where they trained, what the evidence shows, and who the treatment does not suit. This audience reads it properly, and it is exactly what a national chain template cannot produce.",
        },
        {
          q: "Boston, Cambridge or Brookline in our titles?",
          a: "Whichever you are in, named consistently. They are separate local results within a few miles, and patients treat them as distinct places. Claiming Greater Boston from one address competes you against every clinic in the area while being nearest to very few of them.",
        },
      ],
    },
    cities: [
      {
        slug: "boston",
        name: "Boston",
        tier: "ultra-competitive",
        areas: ["Back Bay", "Seaport", "Beacon Hill", "South End", "Brookline", "Newton"],
        metaClaim: "Teaching-hospital literacy, high competition, and a catchment of a few neighbourhoods.",
        lede: {
          "meta-ads":
            "Boston combines dense competition with the most medically literate patients in the country. Smaller, provable claims and a named clinician beat any offer you could run.",
          seo: "Back Bay and the Seaport are separate results. Precision about neighbourhood and transit does more here than volume of content.",
        },
        marketRead:
          "Boston proper has substantial clinic competition, much of it adjacent to or affiliated with major medical institutions, and patients who evaluate credentials seriously. The city is compact and transit-dependent, so catchments are small. Overstatement is punished and specificity rewarded more reliably here than in any other US market on this site.",
        pains: [
          {
            q: "Our cost per enquiry is high and the enquiries are sceptical.",
            a: {
              "meta-ads":
                "Which is this market behaving normally. Pre-qualify in the creative with specifics and accept fewer, better conversations.",
              seo: "And answer the scepticism on the page, which costs nothing per click and works while you sleep.",
            },
          },
          {
            q: "We cannot compete with hospital-affiliated names.",
            a: {
              "meta-ads":
                "Compete on access and continuity: how soon, with whom, and who they see at follow-up.",
              seo: "Name your clinician and their training. Institutions market the institution, not the individual.",
            },
          },
          {
            q: "Patients from the suburbs never convert.",
            a: {
              "meta-ads":
                "Because the trip into the city is the obstacle. Either argue against it explicitly or stop paying to reach them.",
              seo: "Say what the parking and transit situation actually is. Vagueness there loses the booking after the click.",
            },
          },
        ],
        straightTalk:
          "Boston is the market where honest, modest claims with a credential attached beat everything else. If your current ads make a big promise, that is probably why they are not working.",
        firstMoves: {
          "meta-ads": [
            "Shrink every claim and attach a credential, then re-measure on booked consultations.",
            "Target a few neighbourhoods and the transit lines that serve them.",
            "Decide whether you are arguing against the trip from the suburbs, or not paying to reach them.",
          ],
          seo: [
            "Publish the clinician's training and the honest limits of each treatment.",
            "Name the neighbourhood, nearest station and the parking reality.",
            "Target your own neighbourhood rather than Greater Boston.",
          ],
        },
        localFaqs: {
          "meta-ads": [
            {
              q: "How do we compete with institution-affiliated clinics?",
              a: "On access and continuity rather than prestige. A named clinician who will see the patient at the follow-up, with a wait measured in days rather than months, is a real advantage that no institution markets well. Say it plainly and specifically.",
            },
            {
              q: "Should we advertise to the suburbs?",
              a: "Only if you are willing to answer the trip. A Newton or Wellesley patient has local options, so reaching them means arguing explicitly about parking, transit and timing. Without that argument it is spend on people who will choose convenience.",
            },
          ],
          seo: [
            {
              q: "Can an independent clinic rank in Boston?",
              a: "On neighbourhood plus treatment and on the clinician's name, yes. On broad city terms you are competing with institutional sites carrying enormous authority, and that is not a winnable fight or a necessary one, since those searches convert less well than the specific ones.",
            },
            {
              q: "What is the most common Boston SEO mistake?",
              a: "Overstating. Pages that promise more than the evidence supports get read critically here and quietly lose the booking. The clinics that do well publish narrower claims with credentials and citations, which also happens to be what AI assistants are willing to repeat.",
            },
          ],
        },
      },
    ],
  },
  {
    slug: "connecticut",
    name: "Connecticut",
    region: "Northeast",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Stamford", "Greenwich", "Hartford", "New Haven"],
    metaClaim: "Fairfield County compares you with Manhattan; Hartford does not. Two markets.",
    lede: {
      "meta-ads":
        "Connecticut splits in two. Fairfield County has Manhattan money and compares you with Manhattan clinics; Hartford and New Haven do neither.",
      seo: "Greenwich and Hartford are an hour apart and share no patients. Which one you are in decides both the competition and the price of entry.",
    },
    marketRead:
      "Fairfield County, from Greenwich through Stamford, carries extraordinary household incomes and a population that commutes to or compares itself with New York, which lifts both expectations and auction prices. Hartford and New Haven are ordinary regional markets with modest competition. Treating the state as one market produces a campaign that is too expensive for the north and too timid for the south.",
    pains: [
      {
        q: "Patients mention they also looked in Manhattan.",
        a: {
          "meta-ads":
            "Then answer it: the same treatment, no train, seen sooner. It is the strongest argument a Fairfield clinic has and almost nobody makes it.",
          seo: "Put that comparison on the page, with the travel time and the waiting list named honestly.",
        },
      },
      {
        q: "Our costs look like New York's.",
        a: {
          "meta-ads":
            "Check whether the radius reaches into Westchester or the city. Fairfield sits close enough to import those prices by accident.",
          seo: "And pages aimed at the metro compete with hundreds of clinics rather than the handful in your town.",
        },
      },
      {
        q: "Hartford advice does not fit Greenwich.",
        a: {
          "meta-ads":
            "It should not. One is a premium comparison market, the other is a steady regional one. Separate campaigns and separate offers.",
          seo: "Separate pages, and separate expectations about how long ranking takes.",
        },
      },
    ],
    straightTalk:
      "In Fairfield County your real competitor is the train to Manhattan, not the clinic down the road. Argue against the trip and you reach patients nobody else is addressing.",
    firstMoves: {
      "meta-ads": [
        "Pull the radius back inside your county so you stop buying New York impressions.",
        "Build the anti-commute argument into the creative: same treatment, no train, seen sooner.",
        "Separate Fairfield from Hartford and New Haven if you serve both.",
      ],
      seo: [
        "Name your own town rather than Connecticut or the metro.",
        "Write the Manhattan comparison honestly: travel, parking, waiting list, cost.",
        "Finish the profile and run reviews steadily, because this market compares carefully.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Why are our Connecticut ads so expensive?",
          a: "Usually because the radius reaches toward New York. Fairfield County sits close enough that a generous radius imports Westchester and city auction prices for patients who would not make that trip for a consultation anyway. Tightening to the county normally cuts cost per booking immediately.",
        },
        {
          q: "Is Hartford worth advertising in?",
          a: "Yes, on a modest budget with a tight radius. It is a steady regional market with light competition, which means attention is cheap. Expect lower volume and lower treatment values than Fairfield, and set the budget to match rather than copying a Greenwich plan.",
        },
      ],
      seo: [
        {
          q: "Can a Connecticut clinic outrank Manhattan clinics?",
          a: "For Connecticut searches, usually yes, because Google weights proximity heavily in local results. For general metro terms, no, and those would bring you comparison traffic from people with closer options rather than bookings.",
        },
        {
          q: "Should our pages mention New York?",
          a: "As a comparison, not a target. A page that sets out honestly what the train costs in time, what parking in the city involves and how much sooner you can see somebody answers the question a Fairfield patient is already weighing, and none of your local competitors has written it.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    region: "Northeast",
    timeZone: "Eastern",
    tier: "growth-metro",
    areas: ["Philadelphia", "Pittsburgh", "King of Prussia", "Harrisburg", "Allentown"],
    metaClaim: "Philadelphia and Pittsburgh are 300 miles apart and share nothing but a state.",
    lede: {
      "meta-ads":
        "Pennsylvania contains two unrelated metros 300 miles apart, plus an affluent suburban ring outside Philadelphia that behaves differently from both.",
      seo: "Philadelphia, the Main Line and Pittsburgh are three results with three sets of competitors. A statewide page belongs to none of them.",
    },
    marketRead:
      "Philadelphia and its suburbs hold most of the state's aesthetics demand, with the Main Line and King of Prussia corridor carrying the incomes and noticeably less competition than the city. Pittsburgh is a separate market entirely, steady and less contested. Harrisburg and Allentown are small regional markets. The eastern suburbs also lose demand across the river to New Jersey and south toward Delaware.",
    pains: [
      {
        q: "We are on the Main Line and marketing as Philadelphia.",
        a: {
          "meta-ads":
            "Then you have joined the city's auction for patients who would rather not drive in. Naming your township is cheaper and converts better.",
          seo: "And you are ranking against every Philadelphia clinic rather than the few in your own corridor.",
        },
      },
      {
        q: "One campaign covers both ends of the state.",
        a: {
          "meta-ads":
            "Which means it optimises for whichever metro is cheaper, not whichever needs patients. Split them.",
          seo: "Separate pages per metro, or Search Console cannot tell you where demand actually is.",
        },
      },
      {
        q: "Patients cross into New Jersey or Delaware.",
        a: {
          "meta-ads":
            "Then the radius should follow the bridges rather than the state line, and the copy should name both sides.",
          seo: "Say honestly which side of the river you are on and what the drive involves.",
        },
      },
    ],
    straightTalk:
      "The Main Line and King of Prussia corridor is the best value in Pennsylvania, and most of the clinics in it market as Philadelphia clinics. Naming your own township costs nothing and changes the price of every booking.",
    firstMoves: {
      "meta-ads": [
        "Target your own township or neighbourhood rather than the metro, then compare cost per booking.",
        "Split Philadelphia and Pittsburgh into separate campaigns if you serve both.",
        "Draw the radius around bridges and commutes rather than the state boundary.",
      ],
      seo: [
        "Name your township or neighbourhood consistently rather than Pennsylvania.",
        "Build treatment pages for your corridor rather than the city.",
        "Claim the local result in Pittsburgh, where competition on content is lighter than the metro size suggests.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Can one campaign cover Philadelphia and Pittsburgh?",
          a: "It can run and it will mislead you. They are 300 miles apart with no shared catchment, so a combined campaign drifts toward whichever delivers cheaper impressions. Two campaigns with two budgets is the only structure that gives you usable reporting.",
        },
        {
          q: "Is Pittsburgh cheaper than Philadelphia?",
          a: "Usually noticeably, with a steady market and fewer clinics competing seriously. Expect lower treatment values alongside the lower costs, and judge the account on cost per booked consultation rather than comparing it with the Philadelphia numbers.",
        },
      ],
      seo: [
        {
          q: "Philadelphia or the suburb in our titles?",
          a: "The suburb, if you are in one. King of Prussia, Bryn Mawr or Wayne plus the treatment is specific, winnable and matches how patients there describe where they live. The Philadelphia term is contested across the metro and brings visitors who will not drive in.",
        },
        {
          q: "Should we build pages for Harrisburg and Allentown?",
          a: "Only with a location there. They are real but separate markets, over an hour away, and a page claiming to serve them from Philadelphia will not rank and would not convert if it did.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "new-hampshire",
    name: "New Hampshire",
    region: "Northeast",
    timeZone: "Eastern",
    tier: "emerging-market",
    areas: ["Manchester", "Nashua", "Portsmouth"],
    metaClaim: "Southern New Hampshire commutes to Boston and shops here on purpose.",
    lede: {
      "meta-ads":
        "Southern New Hampshire commutes to Boston and deliberately shops at home, which gives a local clinic an argument it rarely bothers to make.",
      seo: "Manchester, Nashua and Portsmouth are small, winnable results, and much of their demand is currently leaking south.",
    },
    marketRead:
      "Southern New Hampshire functions partly as Boston's commuter belt, with a population that works in Massachusetts and prefers to spend at home. The absence of a state sales tax reinforces a habit of buying locally. Clinic competition is light, the local result is winnable, and the real competitor is usually a Boston clinic a patient already passes on the way to work.",
    pains: [
      {
        q: "Our patients get treatments in Boston on their lunch break.",
        a: {
          "meta-ads":
            "Then compete on the evening and the weekend, and say so. Convenience at the wrong hour is not convenience.",
          seo: "Put your hours and the drive on the page. It is the specific thing that wins this patient.",
        },
      },
      {
        q: "There is not much local search volume.",
        a: {
          "meta-ads":
            "Which caps the campaign. One objective, a tight radius and a stop rule when the audience is covered.",
          seo: "Thin volume ranks quickly though, so the whole local result is cheap to own and cheap to hold.",
        },
      },
      {
        q: "We cannot tell whether to target Massachusetts.",
        a: {
          "meta-ads":
            "Usually not. You would bid against Boston clinics for people who live nearer to them than to you.",
          seo: "Own your own towns first. That demand already exists and nobody is seriously contesting it.",
        },
      },
    ],
    straightTalk:
      "Your competitor is a Boston clinic your patient already drives past. Beat it on evenings, weekends and the absence of a commute, because you will not beat it on reputation or budget.",
    firstMoves: {
      "meta-ads": [
        "Build the creative around evenings and weekends, which is where you beat a Boston clinic.",
        "Keep the radius inside southern New Hampshire rather than reaching into Massachusetts.",
        "Size the audience and agree a stop rule before launch.",
      ],
      seo: [
        "Claim the local result, which here is a matter of weeks rather than quarters.",
        "Name your own town and put the hours and the drive on the page.",
        "Finish the Google Business Profile, because in a market this size it does most of the work.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should we advertise into Massachusetts?",
          a: "Generally no. You would be paying Boston-area auction prices to ask somebody to drive north past clinics closer to them. The better trade is capturing the New Hampshire residents who already prefer to spend at home.",
        },
        {
          q: "Is the audience here big enough?",
          a: "For most treatments in the Manchester and Nashua corridor, on a modest budget, yes. Further north the honest answer is usually that local search will serve you better, and the audit says which rather than assuming.",
        },
      ],
      seo: [
        {
          q: "Can a New Hampshire clinic rank quickly?",
          a: "Yes, faster than almost anywhere in the Northeast, because there is very little competing treatment-level content. A finished profile and a couple of good pages can own the local result in weeks and hold it cheaply afterwards.",
        },
        {
          q: "Should our pages mention Boston?",
          a: "As a comparison rather than a target. A page that honestly compares the commute, the parking and the appointment availability against a Boston clinic answers the question your patient is already weighing, and no local competitor has written it.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "maine",
    name: "Maine",
    region: "Northeast",
    timeZone: "Eastern",
    tier: "emerging-market",
    areas: ["Portland", "Bangor", "Lewiston"],
    metaClaim: "Portland is the market; the rest is a long drive and a short season.",
    lede: {
      "meta-ads":
        "Portland is effectively Maine's only aesthetics market, and the state carries a short, intense summer season on top of it.",
      seo: "Greater Portland is winnable and almost uncontested at treatment level. Elsewhere the catchment is measured in driving hours.",
    },
    marketRead:
      "Greater Portland holds most of Maine's clinic demand, with Bangor and Lewiston serving wide rural catchments where patients routinely drive an hour or more. Summer brings a large seasonal population to the coast and winter empties much of it. Competition is light enough that local search is genuinely cheap to win, and paid media is mostly a question of whether the audience supports it.",
    pains: [
      {
        q: "Summer is frantic and winter is empty.",
        a: {
          "meta-ads":
            "Build the season as its own campaign and reduce rather than stop in winter, so you keep the learning.",
          seo: "Publish in winter for summer. A page takes a quarter to work and the season does not wait.",
        },
      },
      {
        q: "Patients drive an hour to reach us.",
        a: {
          "meta-ads":
            "Then set the radius in driving time and say in the creative what justifies the trip.",
          seo: "Name the towns patients come from. In a rural catchment that is useful information, not padding.",
        },
      },
      {
        q: "Our market is small and we have covered it.",
        a: {
          "meta-ads":
            "Then extra budget is buying repetition, and a stop rule is the honest answer rather than a bigger number.",
          seo: "Hold the organic result, which costs a fraction of paid once you have it.",
        },
      },
    ],
    straightTalk:
      "Outside Portland, Maine is a market where I would put the first money into local search and only then consider media. The audience is real, finite, and cheap to reach organically.",
    firstMoves: {
      "meta-ads": [
        "Build the summer season as its own campaign, and reduce rather than switch off in winter.",
        "Set the radius in driving hours and justify the trip in the creative.",
        "Size the audience and agree a ceiling before launch.",
      ],
      seo: [
        "Claim the Portland result, which is winnable within a quarter.",
        "Name the towns your patients travel from, honestly.",
        "Publish ahead of the season rather than during it.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Is Maine viable for paid campaigns?",
          a: "In Greater Portland, yes, on a modest budget. Elsewhere it depends on the treatment and the catchment, and the honest answer is sometimes that local search will do more for the same money. The audit sizes it before you commit.",
        },
        {
          q: "How should we handle the summer season?",
          a: "As its own campaign with its own offer, running inside the window, and compared against the same months last year. Switching off entirely in winter means relearning the audience every spring, which costs more than it saves.",
        },
      ],
      seo: [
        {
          q: "Can a Portland clinic own the local result?",
          a: "Realistically yes. There is little competing treatment-level content in Maine, so a finished Google Business Profile plus a handful of genuinely useful pages can take the local result inside a quarter and hold it cheaply.",
        },
        {
          q: "Is Bangor worth separate content?",
          a: "Only with a location there. It is a genuine regional centre with its own catchment, two hours from Portland, and a page claiming to serve it from the coast would not rank and would not convert.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "rhode-island",
    name: "Rhode Island",
    region: "Northeast",
    timeZone: "Eastern",
    tier: "emerging-market",
    areas: ["Providence", "Warwick", "Newport"],
    metaClaim: "The whole state is a 45 minute drive, and Boston is an hour away.",
    lede: {
      "meta-ads":
        "Rhode Island is small enough to cross in 45 minutes, which makes the whole state one catchment and Boston a genuine competitor an hour away.",
      seo: "Providence is the market, Newport carries a season, and the local result in both is thin enough to own.",
    },
    marketRead:
      "Rhode Island is compact enough that a single clinic can realistically serve most of it, which is unusual and worth exploiting in the targeting. Providence holds most of the demand, Newport adds an affluent seasonal layer, and Boston sits close enough that higher-value patients will consider the trip. Competition is light and the local result is cheap to win.",
    pains: [
      {
        q: "Our better patients go to Boston.",
        a: {
          "meta-ads":
            "Then compete on the hour they save and the follow-up they get locally. Both are true and neither is said often.",
          seo: "Write the comparison honestly, including where Boston genuinely wins. It builds more trust than it costs.",
        },
      },
      {
        q: "We cannot tell whether to treat the state as one market.",
        a: {
          "meta-ads":
            "Mostly you can, which is rare. One campaign across the state is defensible here in a way it is not in Texas.",
          seo: "Still name your own city, because local results are decided by proximity even in a small state.",
        },
      },
      {
        q: "Newport in July is a different business.",
        a: {
          "meta-ads":
            "It is. Treat the season as its own campaign with a same-week offer if your availability suits visitors.",
          seo: "A seasonal page about availability and what suits a short stay, separate from the Providence content.",
        },
      },
    ],
    straightTalk:
      "Rhode Island is small enough that saturation arrives quickly, so the honest plan has a ceiling in it. The upside is that owning the local result here is cheaper than almost anywhere in the Northeast.",
    firstMoves: {
      "meta-ads": [
        "Treat the state as one catchment, which is defensible here, and agree a saturation ceiling.",
        "Build the anti-Boston argument into the creative: an hour saved and local follow-up.",
        "Run Newport's season separately if you serve visitors.",
      ],
      seo: [
        "Claim the Providence result, which is thin and winnable.",
        "Name your own city even within a small state, because proximity still decides local results.",
        "Add a seasonal Newport page only if you genuinely serve it.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Can we target the whole state?",
          a: "Here, largely yes, which is unusual. Rhode Island is small enough that most of it is a plausible drive, so a state-wide radius is honest rather than wasteful. Expect the audience to saturate quickly and plan a ceiling.",
        },
        {
          q: "Should we advertise into Massachusetts?",
          a: "Only toward the nearest southern suburbs, and even then cautiously. Reaching toward Boston means bidding against clinics far closer to those patients, and the better trade is keeping the Rhode Island demand that currently drives north.",
        },
      ],
      seo: [
        {
          q: "How competitive is Providence?",
          a: "Modestly, and far less than its population suggests. Few clinics compete seriously on treatment-level content, so a finished profile and a handful of good pages can own the local result within a quarter.",
        },
        {
          q: "Should our pages mention Boston?",
          a: "As an honest comparison. Saying what the drive costs in time, and where a Boston clinic genuinely has the advantage, builds more credibility than pretending the option does not exist. Your patient has already considered it.",
        },
      ],
    },
    cities: [],
  },
  {
    slug: "vermont",
    name: "Vermont",
    region: "Northeast",
    timeZone: "Eastern",
    tier: "emerging-market",
    areas: ["Burlington", "South Burlington", "Montpelier"],
    metaClaim: "Burlington is the market, the state is small, and the ski season moves demand.",
    lede: {
      "meta-ads":
        "Burlington is effectively Vermont's only aesthetics market. It is small, the ski season moves demand, and the paid audience saturates fast.",
      seo: "The local result here is as close to uncontested as anywhere on this site, and it is cheap to win and cheap to keep.",
    },
    marketRead:
      "Greater Burlington holds most of Vermont's clinic demand, with a university population, modest incomes outside a few pockets and a winter season that brings visitors to the mountains rather than to the city. The state's total population is small enough that paid media reaches its ceiling quickly, while the organic local result is almost unclaimed.",
    pains: [
      {
        q: "We covered Burlington in a month and costs rose.",
        a: {
          "meta-ads":
            "That is frequency rather than competition. In a market this size more budget buys repetition, so plan the ceiling.",
          seo: "Which is the argument for search here: the organic result does not get dearer as you saturate it.",
        },
      },
      {
        q: "Patients travel to Boston or Montreal for treatments.",
        a: {
          "meta-ads":
            "Then advertise what is genuinely better done locally: continuity and being seen quickly.",
          seo: "Say on the page what does not need a trip. That is the question people are researching.",
        },
      },
      {
        q: "Winter and summer feel like different businesses.",
        a: {
          "meta-ads":
            "They partly are. Build to the season and judge each month against the same month last year.",
          seo: "Publish ahead of the season rather than inside it.",
        },
      },
    ],
    straightTalk:
      "Vermont is one of the markets where I would tell you to spend on local search and skip paid media until something is left over. The audience is genuinely small and the organic result is almost free to take.",
    firstMoves: {
      "meta-ads": [
        "Size the audience honestly and agree a stop rule before any spend.",
        "Advertise only what patients will stay local for.",
        "Build to the season rather than running a flat annual budget.",
      ],
      seo: [
        "Claim the local result, which here can happen in weeks.",
        "Name Burlington or South Burlington rather than Vermont.",
        "Finish the Google Business Profile first, because it is most of local search here.",
      ],
    },
    localFaqs: {
      "meta-ads": [
        {
          q: "Should a Vermont clinic run Meta Ads?",
          a: "Often not first. Local search is cheaper to win, compounds, and the paid audience in Greater Burlington reaches its ceiling quickly. If ads do make sense, it is a small budget on one objective with an agreed stopping point.",
        },
        {
          q: "Is the ski season worth building around?",
          a: "Only if you are positioned for visitors and can see somebody within days. Most of the seasonal population is in the mountains rather than in Burlington, so for a city clinic the resident audience is usually the better target year round.",
        },
      ],
      seo: [
        {
          q: "How fast can a Burlington clinic rank?",
          a: "Very fast by national standards, because competing content barely exists. A finished profile and a couple of genuinely useful pages can own the local result in weeks. The constraint is the size of the audience, not the difficulty of ranking.",
        },
        {
          q: "Is it worth targeting Vermont as a term?",
          a: "No. Nobody searches for a medspa in Vermont; they search in Burlington or South Burlington. State-level terms have almost no volume and would bring enquiries from two hours away.",
        },
      ],
    },
    cities: [],
  },
];
