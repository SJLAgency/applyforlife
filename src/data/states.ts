// State landing page data for ApplyForLife.com
// All states Seth is currently licensed in (verified Aug 2026)
// Data: approximate population / median household income / avg mortgage balance
export interface StateInfo {
  slug: string;
  name: string;
  abbr: string;
  population: string;      // approx, for trust stats
  medianIncome: string;    // approx household median income
  mortgage: string;        // avg mortgage balance ($K)
  blurb: string;           // 1-2 sentence state-specific framing
  focus: string;           // primary coverage angle for this state
}

export const states: StateInfo[] = [
  {
    slug: "texas",
    name: "Texas",
    abbr: "TX",
    population: "30.5 million",
    medianIncome: "$73,000",
    mortgage: "$272,000",
    blurb:
      "From Houston to El Paso, Texas families are growing fast, and so is what they have to protect. With no state income tax and big mortgages, life insurance is how Texans keep their family's future secure.",
    focus: "Young families, first-time homeowners, business owners",
  },
  {
    slug: "california",
    name: "California",
    abbr: "CA",
    population: "39 million",
    medianIncome: "$92,000",
    mortgage: "$450,000",
    blurb:
      "California's sky-high home prices mean the mortgage is often the biggest bill a family has. Term life coverage ensures it gets paid off even if you're not there to write the check.",
    focus: "Homeowners, high cost-of-living protection, young professionals",
  },
  {
    slug: "florida",
    name: "Florida",
    abbr: "FL",
    population: "22.6 million",
    medianIncome: "$67,000",
    mortgage: "$256,000",
    blurb:
      "Florida is home to the nation's largest retiree population, and the families who support them. Final expense and term coverage help Florida families handle what comes next without financial strain.",
    focus: "Seniors, final expense, snowbirds' families",
  },
  {
    slug: "new-york",
    name: "New York",
    abbr: "NY",
    population: "19.6 million",
    medianIncome: "$81,000",
    mortgage: "$296,000",
    blurb:
      "New York families carry some of the highest living costs in the country. A term policy is the affordable way to make sure college, rent, and daily expenses are covered no matter what.",
    focus: "Cost-of-living protection, young families, professionals",
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    abbr: "PA",
    population: "13 million",
    medianIncome: "$73,000",
    mortgage: "$214,000",
    blurb:
      "From Philadelphia to Pittsburgh, Pennsylvania families value stability. Life insurance turns that stability into a guarantee, your family's standard of living stays intact.",
    focus: "Families, estate planning, mortgage protection",
  },
  {
    slug: "illinois",
    name: "Illinois",
    abbr: "IL",
    population: "12.5 million",
    medianIncome: "$78,000",
    mortgage: "$242,000",
    blurb:
      "Illinois families count on two incomes to make ends meet. Term life protects that income so a loss doesn't become a financial crisis.",
    focus: "Dual-income families, mortgage protection, young parents",
  },
  {
    slug: "ohio",
    name: "Ohio",
    abbr: "OH",
    population: "11.8 million",
    medianIncome: "$66,000",
    mortgage: "$204,000",
    blurb:
      "Ohio's manufacturing towns and growing cities share one thing: hardworking families who want to protect what they've built. Affordable term coverage makes that protection realistic.",
    focus: "Working families, affordability, mortgage protection",
  },
  {
    slug: "georgia",
    name: "Georgia",
    abbr: "GA",
    population: "11 million",
    medianIncome: "$71,000",
    mortgage: "$255,000",
    blurb:
      "Georgia's booming suburbs mean more families with more on the line. Term life gives Atlanta-area families big coverage at a price that fits a growing budget.",
    focus: "Growing suburbs, young families, first-time buyers",
  },
  {
    slug: "north-carolina",
    name: "North Carolina",
    abbr: "NC",
    population: "10.7 million",
    medianIncome: "$66,000",
    mortgage: "$246,000",
    blurb:
      "North Carolina is one of the fastest-growing states in the country. New homes, new families, new responsibilities, life insurance is how they all stay protected.",
    focus: "New homeowners, growing families, affordability",
  },
  {
    slug: "michigan",
    name: "Michigan",
    abbr: "MI",
    population: "10 million",
    medianIncome: "$68,000",
    mortgage: "$194,000",
    blurb:
      "Michigan families are builders, of businesses, of homes, of futures. Term life makes sure all of it is protected, even when life takes an unexpected turn.",
    focus: "Business owners, families, mortgage protection",
  },
  {
    slug: "washington",
    name: "Washington",
    abbr: "WA",
    population: "7.8 million",
    medianIncome: "$90,000",
    mortgage: "$370,000",
    blurb:
      "From Seattle to Spokane, Washington's booming tech economy has pushed home prices and family incomes to new heights. Life insurance protects all of it, the mortgage, the income, the future.",
    focus: "Tech professionals, high-value homes, young families",
  },
  {
    slug: "virginia",
    name: "Virginia",
    abbr: "VA",
    population: "8.7 million",
    medianIncome: "$86,000",
    mortgage: "$330,000",
    blurb:
      "Virginia families, from Northern Virginia commuters to Tidewater veterans, know the value of planning ahead. Term life keeps their families protected on every front.",
    focus: "Veterans, federal employees, growing suburbs",
  },
  {
    slug: "new-jersey",
    name: "New Jersey",
    abbr: "NJ",
    population: "9.3 million",
    medianIncome: "$97,000",
    mortgage: "$320,000",
    blurb:
      "New Jersey has some of the highest home values and taxes in the nation. A life insurance policy is how Garden State families make sure their kids' future isn't derailed by an unexpected loss.",
    focus: "High-cost living, estate planning, families",
  },
  {
    slug: "massachusetts",
    name: "Massachusetts",
    abbr: "MA",
    population: "7 million",
    medianIncome: "$96,000",
    mortgage: "$380,000",
    blurb:
      "Massachusetts families carry significant mortgages and even bigger ambitions for their kids. Term life coverage makes sure both stay on track, no matter what.",
    focus: "College funding, homeowners, professionals",
  },
  {
    slug: "maryland",
    name: "Maryland",
    abbr: "MD",
    population: "6.2 million",
    medianIncome: "$98,000",
    mortgage: "$310,000",
    blurb:
      "Maryland is one of the wealthiest states in the country, and one of the most expensive to live in. Life insurance protects that income and that lifestyle for the people counting on it.",
    focus: "High-income families, estate planning, young professionals",
  },
  {
    slug: "arizona",
    name: "Arizona",
    abbr: "AZ",
    population: "7.4 million",
    medianIncome: "$72,000",
    mortgage: "$300,000",
    blurb:
      "Arizona's retirement communities and fast-growing suburbs both need protection, the first for final expenses, the second for mortgages and young families. We cover both.",
    focus: "Retirees, final expense, growing families",
  },
  {
    slug: "colorado",
    name: "Colorado",
    abbr: "CO",
    population: "5.8 million",
    medianIncome: "$87,000",
    mortgage: "$380,000",
    blurb:
      "Colorado families are active, outdoorsy, and building futures in one of the priciest housing markets in the Rockies. Term life keeps those futures funded no matter what.",
    focus: "Outdoor families, homeowners, young professionals",
  },
  {
    slug: "tennessee",
    name: "Tennessee",
    abbr: "TN",
    population: "7 million",
    medianIncome: "$61,000",
    mortgage: "$240,000",
    blurb:
      "Tennessee's music cities are booming, and so are family responsibilities. Affordable term coverage gives Nashville and Memphis families big protection without busting the budget.",
    focus: "Growing cities, young families, affordability",
  },
  {
    slug: "indiana",
    name: "Indiana",
    abbr: "IN",
    population: "6.8 million",
    medianIncome: "$64,000",
    mortgage: "$190,000",
    blurb:
      "Hoosier families work hard and plan carefully. Life insurance fits right into that plan, affordable coverage that protects the mortgage, the kids, and the future.",
    focus: "Working families, affordability, mortgage protection",
  },
  {
    slug: "missouri",
    name: "Missouri",
    abbr: "MO",
    population: "6.2 million",
    medianIncome: "$63,000",
    mortgage: "$210,000",
    blurb:
      "From St. Louis to Kansas City, Missouri families value security and simple solutions. Term life delivers both, straightforward coverage at a price that works.",
    focus: "Families, small business owners, mortgage protection",
  },
  {
    slug: "wisconsin",
    name: "Wisconsin",
    abbr: "WI",
    population: "5.9 million",
    medianIncome: "$70,000",
    mortgage: "$220,000",
    blurb:
      "Wisconsin families are known for their practicality. A sensible term policy is one of the most practical things a family can own, protecting income, mortgage, and college plans.",
    focus: "Practical families, mortgage protection, young parents",
  },
  {
    slug: "minnesota",
    name: "Minnesota",
    abbr: "MN",
    population: "5.7 million",
    medianIncome: "$82,000",
    mortgage: "$240,000",
    blurb:
      "Minnesota families plan for everything, retirement, college, winter. Life insurance belongs on that list: a guarantee that the plan holds even when life surprises you.",
    focus: "Planners, families, college funding",
  },
  {
    slug: "south-carolina",
    name: "South Carolina",
    abbr: "SC",
    population: "5.4 million",
    medianIncome: "$60,000",
    mortgage: "$240,000",
    blurb:
      "South Carolina's coastal cities are growing fast, and with growth comes bigger mortgages and more responsibility. Term life keeps Palmetto State families covered.",
    focus: "Growing coast, retirees, young families",
  },
  {
    slug: "alabama",
    name: "Alabama",
    abbr: "AL",
    population: "5.1 million",
    medianIncome: "$56,000",
    mortgage: "$185,000",
    blurb:
      "Alabama families value faith, family, and looking after their own. Life insurance is the financial way to keep doing exactly that, even when you're not there.",
    focus: "Families, final expense, affordability",
  },
  {
    slug: "louisiana",
    name: "Louisiana",
    abbr: "LA",
    population: "4.6 million",
    medianIncome: "$55,000",
    mortgage: "$195,000",
    blurb:
      "Louisiana families know better than most that life can change in an instant. Life insurance is the way to make sure their families stay financially secure through anything.",
    focus: "Resilient families, final expense, affordability",
  },
  {
    slug: "kentucky",
    name: "Kentucky",
    abbr: "KY",
    population: "4.5 million",
    medianIncome: "$57,000",
    mortgage: "$175,000",
    blurb:
      "Kentucky families take care of their own, that's the way it's always been. A life insurance policy is how that promise carries on, protecting income and home no matter what.",
    focus: "Family-first households, mortgage protection",
  },
  {
    slug: "oregon",
    name: "Oregon",
    abbr: "OR",
    population: "4.2 million",
    medianIncome: "$74,000",
    mortgage: "$330,000",
    blurb:
      "From Portland to Bend, Oregon families balance big mortgages with a love of the outdoors. Term life keeps their homes and families protected while they enjoy the good life.",
    focus: "Homeowners, young families, cost-of-living protection",
  },
  {
    slug: "oklahoma",
    name: "Oklahoma",
    abbr: "OK",
    population: "4 million",
    medianIncome: "$58,000",
    mortgage: "$185,000",
    blurb:
      "Oklahoma is a state of entrepreneurs, oil, agriculture, small business. Life insurance protects the businesses and families they've built with decades of hard work.",
    focus: "Business owners, families, affordability",
  },
  {
    slug: "connecticut",
    name: "Connecticut",
    abbr: "CT",
    population: "3.6 million",
    medianIncome: "$90,000",
    mortgage: "$270,000",
    blurb:
      "Connecticut families commute to some of the best-paying jobs in America, and carry the costs to match. Term life protects that income for the people who depend on it.",
    focus: "Commuters, high-income families, estate planning",
  },
  {
    slug: "utah",
    name: "Utah",
    abbr: "UT",
    population: "3.4 million",
    medianIncome: "$86,000",
    mortgage: "$340,000",
    blurb:
      "Utah has one of the youngest, fastest-growing populations in the country, which means lots of young families with new mortgages. Life insurance is how those families get protected early and affordably.",
    focus: "Young families, first-time homeowners, growing households",
  },
  {
    slug: "nevada",
    name: "Nevada",
    abbr: "NV",
    population: "3.2 million",
    medianIncome: "$66,000",
    mortgage: "$290,000",
    blurb:
      "Nevada's economy runs on hospitality and growth, and its families run on two incomes. Term life makes sure that income keeps flowing even when life throws a curveball.",
    focus: "Dual-income households, service industry workers, homeowners",
  },
  {
    slug: "iowa",
    name: "Iowa",
    abbr: "IA",
    population: "3.2 million",
    medianIncome: "$66,000",
    mortgage: "$190,000",
    blurb:
      "Iowa families are steady, hardworking, and plan for the long haul. Life insurance is part of that steady plan, protecting the farm, the family, and the future.",
    focus: "Farm families, small towns, mortgage protection",
  },
  {
    slug: "kansas",
    name: "Kansas",
    abbr: "KS",
    population: "2.9 million",
    medianIncome: "$66,000",
    mortgage: "$195,000",
    blurb:
      "Kansas families know the value of a solid foundation, on the farm or in the city. Term life provides that same financial foundation for the people they love.",
    focus: "Farm families, working households, affordability",
  },
  {
    slug: "mississippi",
    name: "Mississippi",
    abbr: "MS",
    population: "2.9 million",
    medianIncome: "$52,000",
    mortgage: "$165,000",
    blurb:
      "Mississippi families look after each other, it's part of the culture. Life insurance makes sure that care continues financially, covering final expenses and income gaps.",
    focus: "Final expense, family protection, affordability",
  },
  {
    slug: "new-mexico",
    name: "New Mexico",
    abbr: "NM",
    population: "2.1 million",
    medianIncome: "$56,000",
    mortgage: "$210,000",
    blurb:
      "New Mexico families are rich in community and heritage, and they protect what matters. Affordable life coverage helps them protect their families without stretching the budget.",
    focus: "Community-focused families, final expense, affordability",
  },
  {
    slug: "idaho",
    name: "Idaho",
    abbr: "ID",
    population: "2 million",
    medianIncome: "$70,000",
    mortgage: "$280,000",
    blurb:
      "Idaho is one of the fastest-growing states in the nation, with new families arriving every day. Life insurance helps those growing families protect their new mortgages and futures.",
    focus: "New residents, young families, homeowners",
  },
  {
    slug: "nebraska",
    name: "Nebraska",
    abbr: "NE",
    population: "2 million",
    medianIncome: "$68,000",
    mortgage: "$210,000",
    blurb:
      "Nebraska families are known for their work ethic and straight talk. Life insurance fits right in, honest, affordable protection that does exactly what it promises.",
    focus: "Working families, mortgage protection, affordability",
  },
  {
    slug: "west-virginia",
    name: "West Virginia",
    abbr: "WV",
    population: "1.8 million",
    medianIncome: "$55,000",
    mortgage: "$155,000",
    blurb:
      "West Virginia families are tight-knit and resilient. Life insurance helps them protect each other financially, covering final expenses and keeping the family home secure.",
    focus: "Final expense, family protection, affordability",
  },
  {
    slug: "montana",
    name: "Montana",
    abbr: "MT",
    population: "1.1 million",
    medianIncome: "$62,000",
    mortgage: "$240,000",
    blurb:
      "Montana families live big, big skies, big land, big mortgages. Life insurance ensures their families can keep it all, even when life takes an unexpected turn.",
    focus: "Ranchers, landowners, growing families",
  },
  {
    slug: "south-dakota",
    name: "South Dakota",
    abbr: "SD",
    population: "910,000",
    medianIncome: "$66,000",
    mortgage: "$210,000",
    blurb:
      "South Dakota families value independence and self-reliance. A life insurance policy is the responsible way to make sure their families are never left unprotected.",
    focus: "Independent families, mortgage protection, small towns",
  },
  {
    slug: "alaska",
    name: "Alaska",
    abbr: "AK",
    population: "733,000",
    medianIncome: "$84,000",
    mortgage: "$280,000",
    blurb:
      "Alaska families live far from the mainland, and know the importance of being prepared. Life insurance is part of that preparation, protecting their families against every contingency.",
    focus: "Prepared families, high-cost living, unique risks",
  },
  {
    slug: "vermont",
    name: "Vermont",
    abbr: "VT",
    population: "647,000",
    medianIncome: "$75,000",
    mortgage: "$190,000",
    blurb:
      "Vermont families value community, simplicity, and looking out for neighbors. Life insurance is how they look out for their own family's financial future.",
    focus: "Community-minded families, small businesses, affordability",
  },
  {
    slug: "wyoming",
    name: "Wyoming",
    abbr: "WY",
    population: "584,000",
    medianIncome: "$70,000",
    mortgage: "$220,000",
    blurb:
      "Wyoming families are rugged and self-sufficient, but even the most self-sufficient family needs a financial safety net. Life insurance is that net.",
    focus: "Ranchers, energy workers, self-employed families",
  },
  {
    slug: "washington-dc",
    name: "Washington, D.C.",
    abbr: "DC",
    population: "679,000",
    medianIncome: "$106,000",
    mortgage: "$430,000",
    blurb:
      "D.C. professionals carry high incomes, high mortgages, and high-pressure careers. Life insurance makes sure their families stay protected in the nation's most expensive housing market.",
    focus: "Professionals, federal workers, high-value homes",
  },
  {
    slug: "arkansas",
    name: "Arkansas",
    abbr: "AR",
    population: "3 million",
    medianIncome: "$56,000",
    mortgage: "$180,000",
    blurb:
      "Arkansas families are grounded, hardworking, and look after their own. Affordable life insurance helps them protect their families, their homes, and their peace of mind.",
    focus: "Family protection, final expense, affordability",
  },
];

export function getState(slug: string): StateInfo | undefined {
  return states.find((s) => s.slug === slug);
}
