// Senior age pages: verified life insurance rates and options by issue age.
//
// RATES POLICY: every premium below came from SJL's CompuLife quote engine
// (cqsl.cgi, UserLocation 2825), pulled 2026-10-06. Never replace these with
// third-party figures (NerdWallet, PolicyGenius, "average rate" studies).
//
// Spec: level term, Preferred Plus (the engine's "Preferred Best"), non-smoker,
// Texas. Monthly premium from the lowest-annual-premium carrier. Level term
// pricing is identical across states for this product set (verified Sep 2026),
// so one national grid legitimately serves every state page.
//
// Notable verified finding: 20-year level term returns NO carriers at issue age
// 75. That is why the age 75 page leads with 10 and 15-year terms and routes the
// burial-only need to final expense coverage instead.

export interface SeniorRate {
  face: number;
  term: 10 | 15 | 20;
  male: number;
  female: number;
}

export interface SeniorFaq {
  q: string;
  a: string;
}

export interface SeniorAge {
  age: number;
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  /** Short hero line. The figures are real, pulled from the table below. */
  heroStat: string;
  intro: string[];
  availability: string[];
  guidance: string[];
  rates: SeniorRate[];
  faqs: SeniorFaq[];
}

const RATE_PULL = "CompuLife rate engine, 2026-10-06";

export const seniorAges: SeniorAge[] = [
  {
    age: 60,
    slug: "60",
    h1: "Life Insurance for Seniors Over 60",
    metaTitle: "Life Insurance Over 60: Verified Rates and Options (2026) | ApplyForLife",
    metaDescription:
      "Verified monthly rates for $100,000 to $500,000 of term coverage at age 60, what underwriting looks like at 60, and what waiting five more years costs you. Compare 30+ carriers free.",
    heroStat: "$58.41 a month",
    intro: [
      "Turning 60 changes how you buy life insurance, but not in the way most people expect. Coverage is still very much available, 20-year terms are still on the table, and a healthy applicant can still qualify for the best health class. What changes is the price of waiting.",
      "At 60 you are at the last age where a 20-year level term policy realistically covers you for the whole term. Buy the same $500,000, 20-year policy five years later at 65 and the premium goes from $202.57 to $383.70 a month. That gap is the entire argument for acting now rather than later.",
    ],
    availability: [
      "A healthy 60-year-old has essentially the full product menu available. Ten, fifteen, and twenty-year level term all return carriers, and so do permanent options including whole life, guaranteed universal life, and indexed universal life.",
      "Underwriting is stricter than it was at 40 but still fully underwritten. Expect a paramedical exam, blood and urine, and a review of blood pressure, cholesterol, A1C, build, and any treatment history. Well controlled conditions such as high blood pressure, type 2 diabetes, or high cholesterol are routinely approved, often at standard rates rather than preferred.",
    ],
    guidance: [
      "Right-size the coverage to what is actually left to protect. At 60 the mortgage balance is usually smaller, the kids are self-sufficient, and the real exposures are the remaining mortgage, final expenses, a spouse's income gap, and any debt that would otherwise land on family.",
      "Lock in the longest term you can still qualify for and afford. A 20-year term at 60 runs to age 80, which covers most people's remaining obligations, and the premium is fixed for that entire period.",
      "If you own an older policy, do not replace it without knowing the numbers. A policy issued at 45 is priced off age 45 and cannot be re-bought at that price. We compare the old policy against a new one before recommending anything.",
    ],
    rates: [
      { face: 100000, term: 20, male: 50.85, female: 37.02 },
      { face: 250000, term: 20, male: 104.06, female: 74.17 },
      { face: 500000, term: 20, male: 202.57, female: 141.76 },
      { face: 100000, term: 15, male: 39.29, female: 28.68 },
      { face: 250000, term: 15, male: 75.53, female: 50.53 },
      { face: 500000, term: 15, male: 142.18, female: 94.23 },
      { face: 100000, term: 10, male: 30.0, female: 24.34 },
      { face: 250000, term: 10, male: 58.41, female: 39.78 },
      { face: 500000, term: 10, male: 110.66, female: 73.51 },
    ],
    faqs: [
      {
        q: "Can I get life insurance at 60?",
        a: "Yes, and the full product menu is still available. Term lengths of 10, 15, and 20 years all have carriers at 60, along with whole life and universal life. Underwriting is fully medical, so a paramedical exam and labs are part of the process.",
      },
      {
        q: "How much does life insurance cost at 60?",
        a: "For a healthy, non-smoking applicant in the best health class, $250,000 of 10-year term runs about $58.41 a month for a man and $39.78 for a woman. A 20-year, $500,000 policy runs $202.57 and $141.76 respectively. Rates are verified against the CompuLife engine.",
      },
      {
        q: "Should I wait until 65 to buy life insurance?",
        a: "No. Waiting costs you twice: the premium rises with age, and a health change in the meantime can move you to a worse health class or a decline. The same $500,000, 20-year policy at 65 is $383.70 a month for a man versus $202.57 at 60.",
      },
      {
        q: "Do I need a medical exam for life insurance at 60?",
        a: "Most fully underwritten policies at 60 require a paramedical exam with blood and urine. No-exam options exist for this age band and can be a fit if a health history is complicated, though the rate per dollar of coverage is usually higher.",
      },
    ],
  },
  {
    age: 65,
    slug: "65",
    h1: "Life Insurance for Seniors Over 65",
    metaTitle: "Life Insurance Over 65: Verified Rates at 65 (2026) | ApplyForLife",
    metaDescription:
      "Verified monthly rates for term coverage at 65, what changes at Medicare age, and why the same policy costs about 90% more than it did at 60. Compare free quotes from 30+ carriers.",
    heroStat: "$99.54 a month",
    intro: [
      "Sixty-five is a milestone year for reasons that have nothing to do with insurance, and it shows up in the numbers anyway. The same $500,000 20-year policy that cost $202.57 a month at 60 costs $383.70 at 65, an increase of roughly 90% for five years of waiting.",
      "Coverage is still available at 65, and a healthy applicant can still qualify for a strong health class. The question shifts from replacing decades of income to closing the specific gaps that are actually left.",
    ],
    availability: [
      "Ten, fifteen, and twenty-year level term all return carriers at 65. A 20-year term at 65 runs to age 85, so it still spans a long horizon, but the premium is steep because you are paying for 20 years of coverage priced at age 65.",
      "Underwriting at 65 weighs the same factors as at 60 with tighter age-related adjustments. Many carriers apply a lower maximum face amount at this age before requiring additional review, and conditions that were standard at 50 may now price at a table rating.",
      "Permanent coverage is still very much in play. Whole life and guaranteed universal life are commonly used at this age for final expenses, estate liquidity, and equalization between heirs.",
    ],
    guidance: [
      "Price the shorter term first. A 10-year term at 65 covers the realistic window for a mortgage, final expenses, and a spouse's transition, and it costs far less than a 20-year at the same face. For $250,000, the 10-year runs $99.54 a month for a man against $197.76 for the 20-year.",
      "Decide what the coverage is for, then pick the term that matches it. A 20-year term is the right answer for a surviving spouse who depends on your income for two decades. A 10-year term is the right answer for a mortgage and final bills.",
      "Ask about no-exam options before assuming a health history disqualifies you. There is a real range of simplified and accelerated underwriting products at this age, and the pricing gap between them and fully underwritten coverage is often smaller than people expect.",
    ],
    rates: [
      { face: 100000, term: 20, male: 91.45, female: 63.1 },
      { face: 250000, term: 20, male: 197.76, female: 131.85 },
      { face: 500000, term: 20, male: 383.7, female: 257.31 },
      { face: 100000, term: 15, male: 66.16, female: 45.95 },
      { face: 250000, term: 15, male: 134.21, female: 86.36 },
      { face: 500000, term: 15, male: 257.74, female: 166.26 },
      { face: 100000, term: 10, male: 43.58, female: 34.31 },
      { face: 250000, term: 10, male: 99.54, female: 64.08 },
      { face: 500000, term: 10, male: 185.31, female: 121.78 },
    ],
    faqs: [
      {
        q: "Can I get life insurance at 65?",
        a: "Yes. Ten, fifteen, and twenty-year level term all have carriers at 65, and permanent products are widely available. Underwriting is fully medical at this age for the best rates, though simplified and no-exam products also exist.",
      },
      {
        q: "How much does life insurance cost at 65?",
        a: "For a healthy non-smoker in the best health class, $250,000 of 10-year term is about $99.54 a month for a man and $64.08 for a woman. A 20-year, $500,000 policy is $383.70 and $257.31. All figures verified against the CompuLife engine.",
      },
      {
        q: "Is whole life better than term at 65?",
        a: "They solve different problems. Term is the efficient way to cover a fixed window such as a mortgage or a spouse's income gap. Whole life costs more per dollar of coverage but never expires and builds cash value, which is why it is often used for final expenses and estate needs at this age.",
      },
      {
        q: "What happens if I have a health condition at 65?",
        a: "Well managed conditions such as high blood pressure, high cholesterol, and type 2 diabetes are frequently approved, sometimes at standard rates. More serious histories may point to simplified issue or final expense coverage instead. We run the same health profile across multiple carriers, because the condition that gets declined by one is often approved by another.",
      },
    ],
  },
  {
    age: 70,
    slug: "70",
    h1: "Life Insurance for Seniors Over 70",
    metaTitle: "Life Insurance Over 70: Verified Rates and What Makes Sense (2026) | ApplyForLife",
    metaDescription:
      "Verified term rates at 70, why a 20-year term rarely makes sense at this age, and how final expense coverage compares for burial costs. Compare 30+ carriers for free.",
    heroStat: "$161.01 a month",
    intro: [
      "At 70 the honest answer changes. Coverage is still available and a healthy applicant can still get a standard or better health class, but the maths on a long term has turned. A $500,000 20-year term at 70 prices at $803.28 a month, which is more than most households should spend to protect what is left.",
      "That does not make coverage a bad idea at 70. It means the right shape of coverage is different: shorter terms, smaller faces, and a clear view of what the money is actually for.",
    ],
    availability: [
      "Ten, fifteen, and twenty-year level term all still return carriers at 70. The 20-year is technically available and almost never the sensible choice, because you would be paying a premium priced at 70 for coverage running to age 90.",
      "Underwriting is fully medical for the best rates. Carriers cap face amounts at this age more aggressively, and many conditions that were insurable at 60 now carry table ratings or point to simplified issue instead.",
      "Final expense coverage becomes a genuinely competitive option at 70. It is a small whole life policy built for burial and final bills, usually with simplified or guaranteed underwriting, and the premium is level for life.",
    ],
    guidance: [
      "Buy the coverage to the size of the need, not the size of the fear. At 70 the realistic exposures are the funeral and final bills, a remaining mortgage balance, and debt that would otherwise land on family. That is usually $10,000 to $250,000, not $500,000.",
      "Use a 10-year term for a mortgage or a spouse's near-term transition, and final expense for the burial-only need. For $250,000, a 10-year term at 70 is $161.01 a month for a man, against $416.22 for the 20-year.",
      "Compare final expense against term at the same face amount before deciding. At small faces, final expense with guaranteed acceptance is often the more practical answer, and its premium never increases.",
    ],
    rates: [
      { face: 100000, term: 20, male: 199.42, female: 145.86 },
      { face: 250000, term: 20, male: 416.22, female: 316.99 },
      { face: 500000, term: 20, male: 803.28, female: 605.81 },
      { face: 100000, term: 15, male: 103.61, female: 71.5 },
      { face: 250000, term: 15, male: 249.6, female: 145.67 },
      { face: 500000, term: 15, male: 475.1, female: 284.75 },
      { face: 100000, term: 10, male: 81.82, female: 56.18 },
      { face: 250000, term: 10, male: 161.01, female: 102.93 },
      { face: 500000, term: 10, male: 312.37, female: 197.06 },
    ],
    faqs: [
      {
        q: "Can I get life insurance at 70?",
        a: "Yes. Term life, whole life, and final expense coverage are all available at 70, and a healthy applicant can still qualify for a good health class with a medical exam. Guaranteed issue final expense is available with no health questions at all.",
      },
      {
        q: "How much does life insurance cost at 70?",
        a: "For a healthy non-smoker in the best health class, $250,000 of 10-year term is about $161.01 a month for a man and $102.93 for a woman. A 20-year, $500,000 policy is $803.28 and $605.81, which is why shorter terms and smaller faces are usually the better fit. Verified against the CompuLife engine.",
      },
      {
        q: "Is a 20-year term worth it at 70?",
        a: "Rarely. A 20-year term at 70 covers you to 90, and you pay a premium priced at 70 for that entire period. Most people are better served by a 10-year term sized to a mortgage or a spouse's transition, plus final expense coverage for the burial and final bills.",
      },
      {
        q: "Should I buy final expense instead of term at 70?",
        a: "If the goal is covering a funeral and final bills, often yes. Final expense is a small whole life policy with simplified or guaranteed underwriting, the premium never increases, and the coverage never expires. If the goal is replacing income or paying off a mortgage, term is still the more efficient answer.",
      },
    ],
  },
  {
    age: 75,
    slug: "75",
    h1: "Life Insurance for Seniors Over 75",
    metaTitle: "Life Insurance Over 75: What Is Available and What It Costs (2026) | ApplyForLife",
    metaDescription:
      "Verified rates at 75, including the finding that no carrier offers 20-year term coverage at this age. See 10 and 15-year term pricing and how guaranteed issue final expense compares.",
    heroStat: "$332.95 a month",
    intro: [
      "Seventy-five is where the product menu narrows in a way that is worth understanding before you shop. A 10-year and a 15-year level term are both available, and a healthy applicant can still qualify for a strong health class. A 20-year level term is not available at all.",
      "That is a verified finding, not a rule of thumb: pricing a $100,000, $250,000, or $500,000 20-year term at issue age 75 returns no carriers. At 75 the honest planning horizon is 10 to 15 years, and for a burial-only need the better answer is usually final expense coverage.",
    ],
    availability: [
      "Ten and fifteen-year level term are available at 75, with premiums priced at age 75. Permanent coverage is also still available, including whole life and guaranteed universal life, though the face amounts carriers will issue get smaller at this age.",
      "Guaranteed issue final expense is the option with no health questions at all. It is offered from age 50 to 80, acceptance is guaranteed, there is no medical exam, and the face amount runs from $5,000 to $25,000. The trade-off is a two-year graded death benefit at the start: if death occurs in the first two years from something other than an accident, the beneficiary receives the premiums paid plus 10% of earned premium rather than the full face amount.",
      "Underwriting for the best term rates at 75 is still fully medical. Carriers apply tighter age adjustments and lower maximum faces, and a health change in your 60s often means simplified issue rather than a standard offer.",
    ],
    guidance: [
      "Decide between two different jobs for the money. If it is there to pay off a mortgage or cover a spouse for the next decade, a 10-year term is the efficient tool, at $332.95 a month for $250,000 for a man. If it is there to cover a funeral and final bills, final expense coverage does that job at a fraction of the face amount and with no health questions.",
      "Consider the whole cost of a 15-year term at 75 rather than just the monthly figure. At $607.75 a month for $250,000, a 15-year policy costs more than $109,000 over its life, which only makes sense if there is a specific obligation that justifies it.",
      "If you have been declined or expect to be, guaranteed issue coverage is still open to you. Acceptance is guaranteed in this age band, and the premium is locked for life.",
    ],
    rates: [
      { face: 100000, term: 15, male: 273.91, female: 181.36 },
      { face: 250000, term: 15, male: 607.75, female: 396.84 },
      { face: 500000, term: 15, male: 1170.36, female: 770.42 },
      { face: 100000, term: 10, male: 138.26, female: 97.48 },
      { face: 250000, term: 10, male: 332.95, female: 221.92 },
      { face: 500000, term: 10, male: 631.9, female: 426.14 },
    ],
    faqs: [
      {
        q: "Can you get life insurance at 75?",
        a: "Yes. Ten and fifteen-year level term are both available at 75, along with whole life and guaranteed universal life. Twenty-year level term is not offered at this age by any carrier we can quote. Guaranteed issue final expense is also available with no health questions.",
      },
      {
        q: "Why is 20-year term not available at 75?",
        a: "A 20-year term at 75 would run to age 95, and carriers do not offer that duration at this issue age. Pricing a 20-year term at 75 returns no carriers across $100,000, $250,000, and $500,000 faces. The practical horizon at 75 is a 10 or 15-year term.",
      },
      {
        q: "How much does life insurance cost at 75?",
        a: "For a healthy non-smoker in the best health class, $250,000 of 10-year term is about $332.95 a month for a man and $221.92 for a woman. A 15-year term at the same face is $607.75 and $396.84. Verified against the CompuLife engine.",
      },
      {
        q: "What if I cannot qualify for term life at 75?",
        a: "Guaranteed issue final expense coverage accepts every applicant in this age band regardless of health, with no medical exam and no health questions. Coverage runs from $5,000 to $25,000, the premium never increases, and benefits are fully paid after the initial two-year graded period.",
      },
    ],
  },
];

export const RATE_SOURCE_LABEL = `Verified ${RATE_PULL}. Rates subject to change; get your exact quote.`;

export function getSeniorAge(slug: string): SeniorAge | undefined {
  return seniorAges.find((s) => s.slug === slug);
}