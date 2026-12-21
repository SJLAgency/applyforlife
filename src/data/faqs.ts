// FAQ hub data for ApplyForLife.com
// Each entry is one high-volume life insurance question answered directly,
// structured for AI engines (ChatGPT, Google AI Overviews, Bing Copilot) to cite.
// Canonical paths are /faqs/<slug>.

export interface FaqEntry {
  slug: string;
  category: string; // grouping label on the hub
  question: string; // H1 + FAQPage Question.name
  metaTitle: string;
  metaDescription: string;
  shortAnswer: string; // direct answer, shown in an answer box near the top + used as lead snippet
  sections: { heading: string; body: string[] }[]; // supporting detail
  followUps: { name: string; text: string }[]; // related Q&A appended to FAQPage schema
  related: { href: string; label: string }[]; // cross-links to sibling pages / site pages
}

export const faqs: FaqEntry[] = [
  {
    slug: "how-much-does-life-insurance-cost",
    category: "Cost",
    question: "How much does life insurance cost per month?",
    metaTitle: "How Much Does Life Insurance Cost per Month? (2026) | ApplyForLife",
    metaDescription:
      "The average monthly cost of life insurance. A healthy 30-year-old can get $500,000 of term coverage for around $18/month. See what your age, health, and coverage amount change.",
    shortAnswer:
      "A healthy 30-year-old can get $500,000 of 20-year term life insurance for around $18/month. Costs rise with age and fall as coverage amount or term length changes. Whole life costs more because it builds cash value and covers you for life.",
    sections: [
      {
        heading: "What the average rate looks like",
        body: [
          "For a healthy non-smoker in the best health rating, $500,000 of 20-year term coverage runs roughly $18/month at age 30, about $25/month at age 40, and around $70/month at age 50. Rates climb into the $200s by age 60.",
          "Term life is the most affordable option because it covers you for a set number of years with no cash value. Whole life and universal life cost several times more per month, but they stay in force for life and build savings.",
        ],
      },
      {
        heading: "What changes your premium most",
        body: [
          "Age is the single biggest factor, every birthday increases your rate. Health also matters a lot, the same coverage can cost 2-4x more for someone with a significant health condition or a smoker.",
          "Coverage amount and term length matter too. Doubling your coverage roughly doubles your cost, and a 30-year term costs more than a 10-year term because your rate is locked in longer.",
        ],
      },
      {
        heading: "Get your exact number",
        body: [
          "Published averages give you a ballpark, but your exact rate depends on your age, health history, carrier, and the coverage you pick. A free quote compares 30+ carriers in minutes with no obligation.",
        ],
      },
    ],
    followUps: [
      {
        name: "Is life insurance more expensive as you get older?",
        text: "Yes. With level term life, your rate is locked for the full term and never goes up, but buying a new policy at an older age costs more because life expectancy is shorter. Buying before 40 locks in the lowest rates.",
      },
      {
        name: "Does whole life cost more than term?",
        text: "Yes. Whole life costs several times more per month than term at the same age and coverage amount, because it builds cash value and covers you for your entire life instead of a set number of years.",
      },
      {
        name: "Can a 50-year-old get affordable life insurance?",
        text: "Yes. A healthy 50-year-old can get $500,000 of 20-year term coverage for around $70/month at the best health rating. Rates are higher than at younger ages, which is why buying earlier pays.",
      },
    ],
    related: [
      { href: "/life-insurance/rates-by-age", label: "Rates by Age" },
      { href: "/life-insurance/coverage-amounts", label: "Coverage Amounts" },
      { href: "/faqs/term-life-vs-whole-life", label: "Term vs Whole Life" },
    ],
  },
  {
    slug: "how-much-life-insurance-do-i-need",
    category: "Cost",
    question: "How much life insurance do I need?",
    metaTitle: "How Much Life Insurance Do I Need? (Calculator Guide) | ApplyForLife",
    metaDescription:
      "A simple rule of thumb: 10-12x your annual income plus your mortgage and debts. Use our coverage calculator to find the exact number for your family.",
    shortAnswer:
      "A common rule of thumb is 10-12x your annual income, plus enough to cover your mortgage, debts, and future costs like college. A family with a $100,000 income and a $300,000 mortgage often needs $1-1.5 million in coverage.",
    sections: [
      {
        heading: "The rule of thumb",
        body: [
          "A widely used starting point is 10-12x your annual income. If you earn $100,000 a year, that suggests $1-1.2 million. Then add your mortgage balance and any other debts you do not want to pass on.",
          "This replacement approach aims to replace your income for the years your family depends on it, while also covering large one-time obligations like a home loan.",
        ],
      },
      {
        heading: "Things to factor in",
        body: [
          "Beyond income replacement, consider your mortgage, car loans and credit cards, future college costs, daily childcare, and any debts a cosigner carries. Life insurance is meant to keep those obligations from becoming a burden on the people you leave behind.",
        ],
      },
      {
        heading: "Use the calculator",
        body: [
          "Your exact number depends on your situation. A free quote takes minutes and compares 30+ carriers, so you can see what your ideal coverage amount would actually cost.",
        ],
      },
    ],
    followUps: [
      {
        name: "Is 10x your salary enough life insurance?",
        text: "For many families, 10-12x salary plus your mortgage and debts is a solid starting point. Families with young children or large debts often choose more, while those with fewer obligations may need less.",
      },
      {
        name: "Do I need life insurance if I have no kids?",
        text: "You may still want coverage to protect a spouse or partner, pay off a shared mortgage, or cover final expenses. Even without dependents, many people carry enough to avoid leaving debt to family.",
      },
      {
        name: "Should life insurance cover my mortgage?",
        text: "Many families choose coverage that at least pays off the mortgage, so the surviving family owns the home free and clear. A 20-year term policy often aligns well with a 20-year mortgage.",
      },
    ],
    related: [
      { href: "/life-insurance/how-much-do-i-need", label: "Coverage Calculator" },
      { href: "/faqs/how-much-does-life-insurance-cost", label: "Life Insurance Cost" },
      { href: "/faqs/when-should-i-buy-life-insurance", label: "When to Buy" },
    ],
  },
  {
    slug: "when-should-i-buy-life-insurance",
    category: "Cost",
    question: "When should I buy life insurance?",
    metaTitle: "When Should You Buy Life Insurance? | ApplyForLife",
    metaDescription:
      "The best time to buy life insurance is when someone depends on you financially, ideally before 40. Buying younger locks in lower rates for life.",
    shortAnswer:
      "Buy life insurance as soon as someone depends on you financially, often between 25 and 40. Buying younger locks in lower rates, and you avoid the risk of a health condition raising your premium before you get covered.",
    sections: [
      {
        heading: "Why buying younger pays",
        body: [
          "Your age is the biggest driver of your rate. Buying at 30 instead of 40 can save hundreds of dollars a year for the entire term. Every birthday makes coverage more expensive.",
          "There is also a health risk in waiting. If you develop a condition before you apply, your coverage will cost more or be harder to get. Locking in a policy while healthy protects you against that.",
        ],
      },
      {
        heading: "Life events that signal it is time",
        body: [
          "Getting married, having a child, buying a home, or taking on debt are the classic triggers. These are the moments when someone else starts depending on your income, which is exactly what life insurance protects.",
        ],
      },
      {
        heading: "Term policies lock your rate in",
        body: [
          "A level term policy keeps the same monthly premium for the entire term, typically 10, 20, or 30 years. Buying a 30-year term in your 30s means a locked rate into your 60s.",
        ],
      },
    ],
    followUps: [
      {
        name: "Is 25 too early to buy life insurance?",
        text: "No. If you have dependents or debt, coverage at 25 is very affordable and locks in a low rate for decades. If no one depends on you yet, you may reasonably wait.",
      },
      {
        name: "At what age does life insurance get expensive?",
        text: "Rates start climbing more sharply after 50. A healthy 50-year-old can still get $500,000 of term coverage for around $70/month, but costs rise noticeably into the 60s.",
      },
      {
        name: "Should I wait until I am healthier or have more money?",
        text: "Generally no. Rates rise as you age, and you risk developing a condition that makes coverage more expensive. If you have dependents now, the time to buy is now.",
      },
    ],
    related: [
      { href: "/faqs/how-much-does-life-insurance-cost", label: "Life Insurance Cost" },
      { href: "/life-insurance/rates-by-age", label: "Rates by Age" },
      { href: "/faqs/how-much-life-insurance-do-i-need", label: "How Much You Need" },
    ],
  },
  {
    slug: "can-a-smoker-get-life-insurance",
    category: "Cost",
    question: "Can a smoker get life insurance?",
    metaTitle: "Can Smokers Get Life Insurance? (Rates & Options) | ApplyForLife",
    metaDescription:
      "Yes. Smokers can get life insurance, but premiums are typically 2-4x higher. Quitting for 12 months can qualify you for non-smoker rates. Compare options from 30+ carriers.",
    shortAnswer:
      "Yes. Smokers can get life insurance, but expect premiums roughly 2-4x higher than non-smokers for the same coverage. If you have been smoke-free for 12 months, you can typically qualify for standard non-smoker rates.",
    sections: [
      {
        heading: "How smoking affects your rate",
        body: [
          "Carriers rate smokers in a separate, higher class because smoking raises mortality risk. The same $500,000 term policy that costs $18/month for a healthy non-smoker can cost $40-70/month for a smoker.",
          "Some carriers use a preferred smoker class for occasional or lighter smokers, which sits between regular smoker and non-smoker pricing.",
        ],
      },
      {
        heading: "Can you get non-smoker rates after quitting?",
        body: [
          "Yes. Most carriers offer standard non-smoker rates once you have been completely smoke-free, including no nicotine replacement products, for 12 months. A clean nicotine test is usually required.",
          "You can also re-apply after quitting. Many people buy a policy first, then quit and re-apply a year later at the lower rate.",
        ],
      },
      {
        heading: "No-exam options for smokers",
        body: [
          "No-medical-exam policies can cover smokers, though rates reflect the higher risk. Answering the health questionnaire honestly is essential, misrepresentation can void coverage later.",
        ],
      },
    ],
    followUps: [
      {
        name: "Do vapers pay smoker rates?",
        text: "Nicotine use, including vaping, is generally rated as smoking by carriers. How carriers treat nicotine from vaping varies, so it pays to ask and compare multiple quotes.",
      },
      {
        name: "How long after quitting do I get non-smoker rates?",
        text: "Most carriers require 12 months smoke-free before offering non-smoker rates, confirmed with a nicotine test. A few accept shorter periods, which is why comparing carriers helps.",
      },
      {
        name: "Can I lower my life insurance premium as a smoker?",
        text: "Yes. Quitting for 12 months is the biggest lever. Until then, compare carriers because smoker pricing varies, and choose a shorter term if you plan to re-apply after quitting.",
      },
    ],
    related: [
      { href: "/faqs/how-much-does-life-insurance-cost", label: "Life Insurance Cost" },
      { href: "/faqs/can-i-get-life-insurance-with-health-issues", label: "Coverage with Health Issues" },
      { href: "/faqs/can-i-get-life-insurance-without-a-medical-exam", label: "No-Exam Options" },
    ],
  },
  {
    slug: "term-life-vs-whole-life",
    category: "Types",
    question: "Term vs whole life insurance: which is better?",
    metaTitle: "Term vs Whole Life Insurance: Which Is Better? | ApplyForLife",
    metaDescription:
      "Term life is cheaper pure protection for a set period. Whole life lasts for life and builds cash value. Compare costs, benefits, and which fits your situation.",
    shortAnswer:
      "Term life is affordable pure protection for a set number of years, ideal for covering a mortgage or raising kids. Whole life covers you for life and builds cash value, but costs several times more. Most families start with term.",
    sections: [
      {
        heading: "How term life works",
        body: [
          "Term life covers you for a fixed period, typically 10, 20, or 30 years, and pays a death benefit if you pass away during the term. It has no cash value, which is why it is the most affordable option.",
          "It is the best fit for a specific financial obligation like a mortgage or the years you are raising children. A healthy 30-year-old can get $500,000 of 20-year term for around $18/month.",
        ],
      },
      {
        heading: "How whole life works",
        body: [
          "Whole life covers you for your entire life, not a set term, and builds cash value you can borrow against or withdraw. Premiums stay level, and the death benefit is guaranteed as long as you pay.",
          "Because of the lifetime coverage and cash value, whole life costs several times more than term for the same death benefit.",
        ],
      },
      {
        heading: "Which should you choose?",
        body: [
          "If your goal is protecting your family during the years they depend on your income, term life gives you the most coverage for your budget. Whole life makes sense for lifelong needs, estate planning, or building cash value you want access to.",
          "Many families start with term and add whole life later if their situation calls for it.",
        ],
      },
    ],
    followUps: [
      {
        name: "Is whole life worth the extra cost?",
        text: "Whole life is worth it if you want lifetime coverage and cash value, often for estate planning or a guaranteed death benefit. For pure income protection at the lowest cost, term life is usually the better value.",
      },
      {
        name: "Can you convert term life to whole life?",
        text: "Many term policies include a conversion option that lets you switch to a permanent policy without a new medical exam, often at the end of the term or when a qualifying life event occurs.",
      },
      {
        name: "Which is cheaper, term or whole life?",
        text: "Term life is significantly cheaper for the same death benefit, because it covers a set period and builds no cash value. Whole life costs more but lasts for life and accumulates savings.",
      },
    ],
    related: [
      { href: "/term-life", label: "Term Life" },
      { href: "/permanent-life", label: "Permanent Life" },
      { href: "/faqs/how-much-does-life-insurance-cost", label: "Life Insurance Cost" },
    ],
  },
  {
    slug: "what-happens-if-you-outlive-term-life",
    category: "Types",
    question: "What happens if you outlive your term life insurance?",
    metaTitle: "What Happens If You Outlive Your Term Life Policy? | ApplyForLife",
    metaDescription:
      "If you outlive your term policy, coverage simply ends and no death benefit is paid. Options include renewing, converting to permanent coverage, or buying a new policy.",
    shortAnswer:
      "If you outlive your term life policy, coverage ends when the term expires and no death benefit is paid. You can usually renew at a higher rate, convert to permanent coverage, or buy a new policy.",
    sections: [
      {
        heading: "Coverage simply ends",
        body: [
          "Term life has no cash value and covers you only for the years you buy. If the term ends and you are still alive, the policy expires and your beneficiaries receive nothing. Many people outlive their term, which is the point of it being affordable.",
        ],
      },
      {
        heading: "Your options at the end of the term",
        body: [
          "Most policies let you renew each year, though at rates that climb with age. Many also include a conversion option that lets you switch to permanent coverage without a new medical exam, usually within a set window.",
          "You can also apply for a new policy, but rates will be higher because you are older, and your health may have changed.",
        ],
      },
      {
        heading: "Plan ahead before the term ends",
        body: [
          "As your term approaches its end, review whether your family still depends on your income. If your mortgage is paid and children are grown, you may not need more coverage. If you do, converting or buying while still healthy gives you the best options.",
        ],
      },
    ],
    followUps: [
      {
        name: "Can you renew a term life policy after it expires?",
        text: "Most term policies allow renewal, but premiums increase with your age at each renewal. Renewing is usually more expensive than buying a new policy while healthy.",
      },
      {
        name: "What is a term life conversion option?",
        text: "A conversion option lets you switch your term policy to permanent coverage without a new medical exam, typically before the term ends or within a set period. It guarantees you can keep coverage even if your health declines.",
      },
      {
        name: "Do you get money back if you outlive term life?",
        text: "Standard term life pays nothing if you outlive the term, because it has no cash value. Return-of-premium term policies are an exception, they refund your premiums if you outlive the term, at a higher cost.",
      },
    ],
    related: [
      { href: "/term-life", label: "Term Life" },
      { href: "/faqs/term-life-vs-whole-life", label: "Term vs Whole Life" },
      { href: "/faqs/when-should-i-buy-life-insurance", label: "When to Buy" },
    ],
  },
  {
    slug: "can-i-get-life-insurance-without-a-medical-exam",
    category: "Approval",
    question: "Can I get life insurance without a medical exam?",
    metaTitle: "Can You Get Life Insurance Without a Medical Exam? | ApplyForLife",
    metaDescription:
      "Yes. No-medical-exam life insurance uses a health questionnaire instead of a physical. Approval in days, though coverage limits are often lower and rates can be higher.",
    shortAnswer:
      "Yes. Many insurers offer no-medical-exam life insurance that approves you from a health questionnaire instead of a physical exam, often in days. Limits are typically lower and rates can be slightly higher than fully underwritten policies.",
    sections: [
      {
        heading: "How no-exam policies work",
        body: [
          "No-exam life insurance skips the blood and urine test and medical records review. Instead, the carrier underwrites from your answers to a health questionnaire, pulling from databases like prescription records where available.",
          "For healthy applicants, this can mean coverage in days rather than weeks, often at nearly the same rate as a full exam policy.",
        ],
      },
      {
        heading: "The trade-offs",
        body: [
          "No-exam coverage is generally offered in lower amounts, often up to $250,000 to $500,000, and the pricing can be higher because the carrier assumes more risk without the exam. Higher face amounts usually require full underwriting.",
        ],
      },
      {
        heading: "Who it suits best",
        body: [
          "No-exam policies are ideal if you want coverage quickly, prefer to skip the physical, or have a mild health history that still allows approval. They are especially popular for seniors seeking final expense coverage.",
        ],
      },
    ],
    followUps: [
      {
        name: "Is no-medical-exam life insurance more expensive?",
        text: "It can be, because the carrier takes on more risk without a physical exam. For healthy applicants the difference is often small, but a fully underwritten policy usually gives the lowest rate at high coverage amounts.",
      },
      {
        name: "How fast can I get no-exam coverage?",
        text: "Many no-exam policies are approved in days rather than weeks, and some are issued on the spot or within 24 hours. Instant-issue coverage is available for qualifying applicants.",
      },
      {
        name: "What questions do they ask without an exam?",
        text: "The health questionnaire typically covers age, tobacco use, height and weight, and major medical conditions. Carriers may also check prescription and medical records to verify your answers.",
      },
    ],
    related: [
      { href: "/faqs/can-i-get-life-insurance-with-health-issues", label: "Coverage with Health Issues" },
      { href: "/faqs/life-insurance-for-seniors-over-60", label: "Life Insurance for Seniors" },
      { href: "/faqs/how-much-does-life-insurance-cost", label: "Life Insurance Cost" },
    ],
  },
  {
    slug: "can-i-get-life-insurance-with-health-issues",
    category: "Approval",
    question: "Can I get life insurance with health issues?",
    metaTitle: "Can You Get Life Insurance with Health Issues? | ApplyForLife",
    metaDescription:
      "Yes. You can often get life insurance with conditions like diabetes, high blood pressure, or a cancer history, though you may pay higher rates. Compare options from 30+ carriers.",
    shortAnswer:
      "Yes. Many people with health conditions like diabetes, high blood pressure, or a history of cancer can still qualify for life insurance, though rates are usually higher and coverage may be limited. Carriers price each condition differently, so comparing quotes matters.",
    sections: [
      {
        heading: "You usually still qualify",
        body: [
          "Life insurance carriers underwrite conditions case by case, considering severity, how well it is managed, and how long you have had it. Well-controlled conditions often qualify for standard rates, while more serious histories mean higher rates or lower coverage.",
        ],
      },
      {
        heading: "Which carriers take different conditions",
        body: [
          "Carriers differ significantly in how they rate diabetes, heart conditions, mental health history, and cancer. One carrier may decline a condition another approves. Working with an independent agent who compares 30+ carriers gives you the best chance of a favorable rate.",
        ],
      },
      {
        heading: "Guaranteed issue as a fallback",
        body: [
          "If a health history makes standard coverage hard to get, guaranteed issue life insurance approves anyone without a medical exam or questions. It typically has a two-year waiting period and lower face amounts, but ensures you can get some coverage.",
        ],
      },
    ],
    followUps: [
      {
        name: "Can I get life insurance after cancer?",
        text: "Yes, often after a waiting period, typically 1-5 years depending on the type and stage of cancer. Coverage and rates depend on how long ago you were treated and your current status.",
      },
      {
        name: "Can diabetics get life insurance?",
        text: "Yes. Well-managed diabetes, including type 2, often qualifies for standard or near-standard rates with many carriers. Type 1 and poorly controlled diabetes generally cost more.",
      },
      {
        name: "What is guaranteed issue life insurance?",
        text: "Guaranteed issue life insurance approves everyone regardless of health, with no exam or health questions. It usually has lower coverage amounts and a two-year waiting period before full benefits apply.",
      },
    ],
    related: [
      { href: "/faqs/can-i-get-life-insurance-without-a-medical-exam", label: "No-Exam Options" },
      { href: "/faqs/can-a-smoker-get-life-insurance", label: "Coverage for Smokers" },
      { href: "/get-a-quote", label: "Get a Free Quote" },
    ],
  },
  {
    slug: "does-life-insurance-pay-for-death-by-suicide",
    category: "Payouts",
    question: "Does life insurance pay for death by suicide?",
    metaTitle: "Does Life Insurance Pay for Death by Suicide? | ApplyForLife",
    metaDescription:
      "Life insurance typically pays a death benefit for suicide, but only after a suicide clause, usually the first 2 years of the policy, expires. Learn how it works.",
    shortAnswer:
      "Most life insurance policies pay a death benefit for death by suicide, but only after a suicide clause expires, typically the first 2 years of the policy. If suicide occurs within that period, the policy usually refunds premiums paid instead of paying the death benefit.",
    sections: [
      {
        heading: "The 2-year suicide clause",
        body: [
          "Nearly every life insurance policy includes a suicide clause for the first two years. If death by suicide occurs during that window, the carrier typically returns the premiums you paid rather than paying the full death benefit.",
          "After the clause expires, the policy generally pays out normally, including in cases of suicide. Each state sets rules, and two years is the most common period.",
        ],
      },
      {
        heading: "Is suicide ever excluded permanently?",
        body: [
          "A standard policy pays for suicide after the clause period. Some policies have longer or different clauses, so it is worth reading the terms and asking your agent what your specific policy covers.",
        ],
      },
      {
        heading: "Talk to someone if you are struggling",
        body: [
          "If you or someone you know is in crisis, help is available 24/7. Call or text the Suicide and Crisis Lifeline at 988 in the U.S. You are not alone.",
        ],
      },
    ],
    followUps: [
      {
        name: "How long is the suicide clause on life insurance?",
        text: "The standard suicide clause lasts 2 years from the policy start date. Some states or policies use a different period, so check your policy terms.",
      },
      {
        name: "What happens if suicide occurs during the clause?",
        text: "The carrier usually refunds the premiums you paid and cancels the policy instead of paying the death benefit. This is the standard outcome during the suicide clause period.",
      },
      {
        name: "Does group life insurance cover suicide?",
        text: "Group life insurance through an employer often covers suicide but may have its own waiting period or exclusion, typically also around 1-2 years. Check your plan documents.",
      },
    ],
    related: [
      { href: "/faqs/how-does-a-life-insurance-payout-work", label: "How Payouts Work" },
      { href: "/faqs/does-life-insurance-cover-funeral-costs", label: "Funeral Costs" },
      { href: "/get-a-quote", label: "Get a Free Quote" },
    ],
  },
  {
    slug: "is-life-insurance-taxable",
    category: "Payouts",
    question: "Is life insurance taxable?",
    metaTitle: "Is Life Insurance Taxable? (Death Benefit & Cash Value) | ApplyForLife",
    metaDescription:
      "Life insurance death benefits are generally tax-free for beneficiaries. Cash value growth is tax-deferred, but withdrawing more than you paid in can trigger taxes.",
    shortAnswer:
      "Life insurance death benefits are generally income tax-free for your beneficiaries. The cash value inside a permanent policy grows tax-deferred, and you can typically access it tax-free up to the amount you paid in.",
    sections: [
      {
        heading: "The death benefit is usually tax-free",
        body: [
          "Under federal law, the life insurance death benefit your beneficiaries receive is generally not subject to income tax. Most states also do not tax death benefits at the state level.",
          "There is one notable exception: estate taxes. The death benefit counts toward the value of your estate, so very large estates may owe federal estate tax above the exemption threshold.",
        ],
      },
      {
        heading: "Cash value and taxes",
        body: [
          "The cash value inside a permanent policy grows tax-deferred, meaning you pay no tax as it grows. Withdrawals are generally tax-free up to your cost basis, the total premiums you paid. Anything above that may be taxable as income.",
          "Borrowing against the policy using a policy loan is generally not a taxable event, but unpaid loans reduce the death benefit.",
        ],
      },
      {
        heading: "Talk to a professional",
        body: [
          "Tax rules can get nuanced, especially with large estates, business-owned policies, or surrendering a policy with large gains. A licensed agent or tax professional can help you structure coverage for your situation.",
        ],
      },
    ],
    followUps: [
      {
        name: "Does the IRS tax life insurance death benefits?",
        text: "No, life insurance death benefits are generally excluded from taxable income for the beneficiary. They can still count toward your estate for federal estate tax if your estate is large enough.",
      },
      {
        name: "Do I pay tax on life insurance cash value withdrawals?",
        text: "Withdrawals are tax-free up to the amount of premiums you have paid (your cost basis). Withdrawing more than your cost basis may be taxable as income.",
      },
      {
        name: "Is life insurance taxable in a trust?",
        text: "Placing a policy in an irrevocable life insurance trust (ILIT) can remove the death benefit from your taxable estate. Rules are complex, so professional guidance is recommended.",
      },
    ],
    related: [
      { href: "/faqs/how-does-a-life-insurance-payout-work", label: "How Payouts Work" },
      { href: "/faqs/does-life-insurance-go-through-probate", label: "Probate" },
      { href: "/permanent-life", label: "Permanent Life" },
    ],
  },
  {
    slug: "does-life-insurance-go-through-probate",
    category: "Payouts",
    question: "Does life insurance go through probate?",
    metaTitle: "Does Life Insurance Go Through Probate? | ApplyForLife",
    metaDescription:
      "Life insurance usually avoids probate when a beneficiary is named, paying out directly and quickly. Policies payable to the estate may go through probate.",
    shortAnswer:
      "Life insurance typically avoids probate when you name a beneficiary, because the death benefit passes directly to them outside the will. If the estate is named as the beneficiary, the payout may go through probate.",
    sections: [
      {
        heading: "Named beneficiaries skip probate",
        body: [
          "When you name a specific person as beneficiary, the death benefit pays directly to them once the claim is processed, bypassing the court process entirely. This is one of the big advantages of life insurance.",
          "Beneficiaries typically just file a claim with the death certificate and receive payment, often within weeks, with no probate delay.",
        ],
      },
      {
        heading: "When it can hit probate",
        body: [
          "If you name your estate as the beneficiary, or you die without a named beneficiary, the death benefit becomes part of your estate and can go through probate. This delays payout and makes it subject to creditors.",
          "Keeping beneficiaries up to date, and naming a contingent beneficiary, avoids this outcome.",
        ],
      },
      {
        heading: "Keep your beneficiaries current",
        body: [
          "Life events like marriage, divorce, or a new child are good moments to review your beneficiaries. An outdated beneficiary designation overrides a will, so it is important to keep it current.",
        ],
      },
    ],
    followUps: [
      {
        name: "Do life insurance proceeds go to creditors in probate?",
        text: "If a beneficiary is named, the death benefit generally passes to them and is protected from your creditors. If the estate is the beneficiary, the proceeds can be used to pay estate debts during probate.",
      },
      {
        name: "How long does a life insurance claim take?",
        text: "With a named beneficiary and a death certificate, claims are often paid within a few weeks. Some carriers issue payment in days, while complex cases can take longer.",
      },
      {
        name: "Who should I name as beneficiary?",
        text: "Name the people you want to protect, such as a spouse, children, or a trust. Naming a contingent beneficiary ensures coverage still goes where you intend if the primary passes away first.",
      },
    ],
    related: [
      { href: "/faqs/how-does-a-life-insurance-payout-work", label: "How Payouts Work" },
      { href: "/faqs/does-life-insurance-cover-funeral-costs", label: "Funeral Costs" },
      { href: "/faqs/is-life-insurance-taxable", label: "Is It Taxable?" },
    ],
  },
  {
    slug: "does-life-insurance-cover-funeral-costs",
    category: "Payouts",
    question: "Does life insurance cover funeral costs?",
    metaTitle: "Does Life Insurance Cover Funeral Costs? | ApplyForLife",
    metaDescription:
      "Yes. A life insurance death benefit can be used to pay funeral and burial costs. Final expense insurance is designed specifically to cover end-of-life bills.",
    shortAnswer:
      "Yes. A life insurance death benefit can be used for funeral and burial costs, since beneficiaries can spend the payout on whatever they need. Final expense insurance is a small whole life policy designed specifically to cover end-of-life bills.",
    sections: [
      {
        heading: "Any policy can pay for a funeral",
        body: [
          "Life insurance pays a lump sum to your beneficiaries, and they can use it for funeral and burial expenses along with any other needs. There is no rule limiting how the death benefit is spent.",
        ],
      },
      {
        heading: "Final expense insurance is built for this",
        body: [
          "Final expense, sometimes called burial insurance, is a small whole life policy, often $5,000 to $50,000, designed to cover funeral costs and final bills. It usually requires no medical exam and has simplified approval, making it popular with seniors.",
        ],
      },
      {
        heading: "Plan ahead with a named beneficiary",
        body: [
          "Naming a beneficiary directly means the payout goes to them without probate, so funeral funds are available quickly. Pre-planning funeral costs can also ease the burden on your family.",
        ],
      },
    ],
    followUps: [
      {
        name: "What does a funeral cost?",
        text: "The average funeral in the U.S. runs several thousand dollars, often $7,000 to $12,000 with a burial, and more in some regions. Final expense coverage is sized to cover these costs.",
      },
      {
        name: "Is final expense the same as life insurance?",
        text: "Final expense is a type of whole life insurance, usually a smaller face amount with simplified approval, designed specifically to cover funeral and end-of-life costs.",
      },
      {
        name: "How fast does final expense pay out?",
        text: "With a named beneficiary and a death certificate, final expense claims are typically paid within a few weeks, often faster, so funeral costs are not a burden.",
      },
    ],
    related: [
      { href: "/faqs/life-insurance-for-seniors-over-60", label: "Coverage for Seniors" },
      { href: "/faqs/how-does-a-life-insurance-payout-work", label: "How Payouts Work" },
      { href: "/faqs/does-life-insurance-go-through-probate", label: "Probate" },
      { href: "/blog/final-expense-life-insurance-guide", label: "Full Final Expense Guide" },
    ],
  },
  {
    slug: "does-life-insurance-pay-off-the-mortgage",
    category: "Payouts",
    question: "Does life insurance pay off the mortgage?",
    metaTitle: "Does Life Insurance Pay Off the Mortgage? | ApplyForLife",
    metaDescription:
      "Yes. A life insurance death benefit can pay off your mortgage. A term policy sized to cover your home loan is a common way to protect your family's home.",
    shortAnswer:
      "Yes. A life insurance death benefit can be used to pay off your mortgage, since your beneficiaries can use the payout for any purpose. Many families buy term coverage sized to at least cover the home loan.",
    sections: [
      {
        heading: "Your beneficiaries decide how to use the payout",
        body: [
          "A life insurance death benefit is paid to your beneficiaries as a lump sum, and they can use it to pay off the mortgage or for any other need. This lets your family keep the home free and clear.",
        ],
      },
      {
        heading: "Size the coverage to your mortgage",
        body: [
          "A common strategy is a 20-year term policy with a face amount at least equal to your remaining mortgage balance. The term lines up with your loan, and coverage is affordable because term life is the cheapest option.",
        ],
      },
      {
        heading: "Term life matches a mortgage well",
        body: [
          "Since mortgages have a set payoff date, term life is a natural fit. It covers you for the years you carry the loan and costs far less than permanent coverage for the same face amount.",
        ],
      },
    ],
    followUps: [
      {
        name: "Should I get mortgage life insurance or term life?",
        text: "A term life policy is usually the better value. It pays a fixed benefit your family can use for anything, while mortgage life insurance pays the lender and its cost often does not go down as you pay down the loan.",
      },
      {
        name: "How much coverage do I need for my mortgage?",
        text: "Enough to cover your remaining mortgage balance, and often more to protect income and other debts. Many families aim for 10-12x income plus the mortgage.",
      },
      {
        name: "Does the payout go to the lender?",
        text: "No. The death benefit goes to your named beneficiary, who decides whether to pay off the mortgage. Only mortgage life insurance, a separate product, pays the lender directly.",
      },
    ],
    related: [
      { href: "/faqs/how-much-life-insurance-do-i-need", label: "How Much You Need" },
      { href: "/faqs/term-life-vs-whole-life", label: "Term vs Whole Life" },
      { href: "/faqs/how-does-a-life-insurance-payout-work", label: "How Payouts Work" },
    ],
  },
  {
    slug: "how-does-a-life-insurance-payout-work",
    category: "Payouts",
    question: "How does a life insurance payout work?",
    metaTitle: "How Does a Life Insurance Payout Work? | ApplyForLife",
    metaDescription:
      "When the insured passes away, beneficiaries file a claim with the death certificate, the carrier verifies, and pays the death benefit, usually within weeks.",
    shortAnswer:
      "When the insured dies, the beneficiary files a claim with the insurer, usually with a death certificate. The carrier verifies the policy and pays the death benefit, typically within a few weeks, either as a lump sum or structured payout.",
    sections: [
      {
        heading: "The claim process",
        body: [
          "The first step is to find the policy and contact the insurer, or ask your agent. The carrier provides a claim form, and you submit it along with a certified copy of the death certificate.",
          "For smaller policies, a short-form claim may suffice. For larger ones, the carrier may ask for additional documents to confirm the claim.",
        ],
      },
      {
        heading: "How payment is made",
        body: [
          "Once approved, the carrier typically pays the full death benefit to the named beneficiary, most often as a single lump sum. Alternatively, some policies offer payment options such as installments or a retained asset account.",
          "Payouts usually arrive within a few weeks of a complete claim. Simple claims with a named beneficiary are often paid fastest.",
        ],
      },
      {
        heading: "Who receives the payout",
        body: [
          "The death benefit goes to the primary beneficiary you named on the policy, or to a contingent beneficiary if the primary passes away first. Beneficiary designations override a will, so keeping them current is important.",
        ],
      },
    ],
    followUps: [
      {
        name: "How long does a life insurance payout take?",
        text: "Most claims are paid within a few weeks of submitting the required documents. Simple claims with a named beneficiary are often processed fastest, sometimes in days.",
      },
      {
        name: "Is a life insurance payout taxable?",
        text: "Death benefits are generally income tax-free for beneficiaries. They can count toward the value of a large estate for federal estate tax purposes.",
      },
      {
        name: "Can a beneficiary be changed after death?",
        text: "No. Once the insured dies, the beneficiary designation is locked in. This is why keeping your beneficiaries current while alive is so important.",
      },
    ],
    related: [
      { href: "/faqs/does-life-insurance-go-through-probate", label: "Probate" },
      { href: "/faqs/is-life-insurance-taxable", label: "Is It Taxable?" },
      { href: "/faqs/does-life-insurance-cover-funeral-costs", label: "Funeral Costs" },
    ],
  },
  {
    slug: "life-insurance-for-seniors-over-60",
    category: "Seniors",
    question: "Life insurance for seniors over 60",
    metaTitle: "Life Insurance for Seniors Over 60 | ApplyForLife",
    metaDescription:
      "Seniors over 60 can still get life insurance. Term, whole life, no-exam, and final expense options exist. Compare the best coverage for your age and health.",
    shortAnswer:
      "Seniors over 60 can still get life insurance through term, whole life, no-exam, and final expense policies. Final expense and simplified issue whole life are the most common choices, and many require no medical exam.",
    sections: [
      {
        heading: "Your options after 60",
        body: [
          "Term life is still available but rates climb steeply after 60, making shorter terms and smaller amounts more practical. Whole life locks in a level premium for life.",
          "No-exam and simplified issue policies approve from a health questionnaire, and final expense policies in the $5,000 to $50,000 range are designed for end-of-life costs.",
        ],
      },
      {
        heading: "What affects a senior's rate",
        body: [
          "Age and health drive pricing. Seniors in good health can still qualify for standard rates, while those with health conditions may pay more or qualify for guaranteed issue coverage with a two-year waiting period.",
        ],
      },
      {
        heading: "How to get the best senior rate",
        body: [
          "Compare multiple carriers, since seniors' rates vary more than younger applicants'. An independent agent who shops 30+ carriers can find the coverage that fits your age, health, and budget.",
        ],
      },
    ],
    followUps: [
      {
        name: "Can a 70-year-old get life insurance?",
        text: "Yes. Seniors in their 70s can get whole life, final expense, and no-exam coverage. Some carriers offer coverage into the 80s and even 90s, usually with lower face amounts and higher rates.",
      },
      {
        name: "Do seniors need a medical exam?",
        text: "No. Many policies for seniors use simplified issue, which approves from a health questionnaire with no physical exam. Guaranteed issue options skip questions entirely.",
      },
      {
        name: "What is the best life insurance for seniors?",
        text: "Final expense and simplified whole life are the most popular for seniors because they are affordable, often need no exam, and cover end-of-life costs. A licensed agent can match coverage to your health and budget.",
      },
    ],
    related: [
      { href: "/faqs/does-life-insurance-cover-funeral-costs", label: "Funeral Costs" },
      { href: "/faqs/can-i-get-life-insurance-with-health-issues", label: "Coverage with Health Issues" },
      { href: "/faqs/can-i-get-life-insurance-without-a-medical-exam", label: "No-Exam Options" },
    ],
  },
  {
    slug: "can-i-get-life-insurance-if-i-vape",
    category: "Approval",
    question: "Can I get life insurance if I vape?",
    metaTitle: "Can Vapers Get Life Insurance? (2026 Rates) | ApplyForLife",
    metaDescription:
      "Yes, vapers can get life insurance, but nicotine in e-liquid is usually treated like smoking, which raises premiums 2-4x. Nicotine-free vaping may not affect your rate.",
    shortAnswer:
      "Yes, you can get life insurance if you vape, but it often costs more. If your vape liquid contains nicotine, most insurers treat you the same as a smoker and charge roughly 2 to 4 times a non-smoker rate. Vaping without nicotine may not raise your premium, but you need to answer honestly either way.",
    sections: [
      {
        heading: "Does vaping count as smoking?",
        body: [
          "For life insurance underwriting, the key question is nicotine, not the delivery method. Most applications ask whether you have used any nicotine product in the last 12 months, which includes e-cigarettes, vape pens, nicotine gum, and patches, not just cigarettes.",
          "A nicotine blood or saliva test at the medical exam can detect vaping even if you do not list it. Insurers compare what you state against lab results, and a mismatch can delay or deny coverage.",
        ],
      },
      {
        heading: "How much more do vapers pay?",
        body: [
          "If your vape contains nicotine and you are classed as a smoker, expect roughly 2 to 4 times the premium of a non-smoker at the same age and coverage amount. That gap narrows once you have been nicotine-free for 12 months, when many carriers reclassify you as a non-smoker.",
          "Vaping without nicotine may let you qualify for non-smoker rates, but availability varies by carrier, so an independent agent who shops multiple companies is worth using.",
        ],
      },
      {
        heading: "How to get your best rate as a vaper",
        body: [
          "If you can quit nicotine for a full year, your rates drop significantly. If you cannot wait, apply now at smoker rates and ask about re-rating, then reapply or request a change once you reach 12 months nicotine-free. Comparing carriers matters because underwriting rules for vaping vary widely.",
        ],
      },
    ],
    followUps: [
      {
        name: "Do I have to tell life insurance I vape?",
        text: "Yes. Life insurance applications ask about nicotine use and the medical exam can test for it. Being truthful protects your coverage, because a claim can be reviewed if an application misstates your tobacco or nicotine use.",
      },
      {
        name: "Is nicotine-free vaping OK for life insurance?",
        text: "Some insurers ignore nicotine-free vaping while others still ask about e-cigarette use regardless of nicotine content. Check with your agent and answer exactly what the application asks.",
      },
    ],
    related: [
      { href: "/faqs/can-a-smoker-get-life-insurance", label: "Smokers" },
      { href: "/faqs/can-i-get-life-insurance-with-health-issues", label: "Coverage with Health Issues" },
      { href: "/get-a-quote", label: "Compare Vaper Rates" },
    ],
  },
  {
    slug: "can-i-get-life-insurance-with-diabetes",
    category: "Approval",
    question: "Can I get life insurance with diabetes?",
    metaTitle: "Life Insurance with Diabetes (2026 Guide) | ApplyForLife",
    metaDescription:
      "Yes, people with type 1 and type 2 diabetes can get life insurance. Well-controlled diabetes often qualifies for standard or preferred rates. See what insurers check.",
    shortAnswer:
      "Yes, you can get life insurance with diabetes. Many carriers offer coverage for both type 1 and type 2, and well-controlled diabetes can qualify for standard or even preferred rates. Insurers mainly look at your A1C, how long you have had it, and any complications.",
    sections: [
      {
        heading: "What insurers check with diabetes",
        body: [
          "The two biggest factors are your A1C level and whether diabetes is well controlled. Lower A1C readings generally mean better rates, and many carriers want to see a few years of consistent readings rather than a recent diagnosis.",
          "Insurers also consider your age at diagnosis, whether you use insulin, and any complications such as kidney, nerve, or eye problems. Uncomplicated, well-managed diabetes is far easier to insure than diabetes with advanced complications.",
        ],
      },
      {
        heading: "Your coverage options",
        body: [
          "Term life is available and usually the most affordable route for someone with well-controlled diabetes. Whole life and no-exam policies also exist, though no-exam coverage often comes with lower face amounts or higher rates because the insurer skips lab work.",
          "You may need a slightly higher premium than a healthy applicant, but denial is rarely the only outcome. Carriers vary a lot, so comparing multiple companies is important.",
        ],
      },
      {
        heading: "How to improve your chances",
        body: [
          "Keep your A1C in a good range, follow your care plan, and be consistent with appointments and medication. Working with an independent agent who knows which carriers are diabetes-friendly can save you from wasted applications.",
        ],
      },
    ],
    followUps: [
      {
        name: "Can type 1 diabetics get life insurance?",
        text: "Yes. Type 1 diabetics can get coverage, though rates tend to be higher than type 2 because it usually starts younger and requires insulin. Good control and no complications still make standard coverage possible.",
      },
      {
        name: "Do I need a medical exam for diabetes life insurance?",
        text: "Standard policies usually require a medical exam that checks your A1C. No-exam policies skip the exam but may charge more or cap coverage, so a full underwriting policy is often the better value if your diabetes is controlled.",
      },
    ],
    related: [
      { href: "/faqs/can-i-get-life-insurance-with-health-issues", label: "Health Issues" },
      { href: "/faqs/can-i-get-life-insurance-without-a-medical-exam", label: "No-Exam Options" },
      { href: "/get-a-quote", label: "Compare Diabetes Rates" },
    ],
  },
  {
    slug: "can-i-get-life-insurance-if-im-overweight",
    category: "Approval",
    question: "Can I get life insurance if I'm overweight?",
    metaTitle: "Life Insurance With a High BMI (2026) | ApplyForLife",
    metaDescription:
      "Yes, a high BMI does not disqualify you from life insurance. BMI is one factor among several, and mild elevations rarely cause denial, though premiums may be higher.",
    shortAnswer:
      "Yes, you can get life insurance if you are overweight. Carriers look at body mass index (BMI) alongside blood pressure, cholesterol, and family history, not weight alone. A mildly elevated BMI usually means standard or slightly higher rates, and serious denial is uncommon unless obesity is severe or paired with other conditions.",
    sections: [
      {
        heading: "How BMI affects underwriting",
        body: [
          "Life insurers use BMI as one health signal, but it is never the only factor. Most carriers accept applicants well into the overweight range at standard rates, and the picture matters more than a single number.",
          "As BMI climbs higher, insurers factor in related conditions such as high blood pressure, sleep apnea, or diabetes. If those are controlled, coverage is still very achievable.",
        ],
      },
      {
        heading: "Your options",
        body: [
          "Term life is available and is usually the most affordable path for applicants who are otherwise healthy. No-exam and simplified issue policies are another option if you want to skip the medical exam, though they often carry higher rates or lower coverage limits.",
          "A small weight loss or improvements in blood pressure can move you into a better rate class, but you do not have to wait to get covered.",
        ],
      },
      {
        heading: "Get the best rate",
        body: [
          "Because carrier weight guidelines differ, an independent agent comparing 30+ insurers can find one whose underwriting treats your profile fairly. Avoid applying to many carriers blindly, since each one is a separate inquiry.",
        ],
      },
    ],
    followUps: [
      {
        name: "What BMI is too high for life insurance?",
        text: "There is no universal cutoff. Guidelines vary by carrier, but most still offer coverage at high BMIs, sometimes with a higher rate or a shorter term. Severe obesity with related health issues is harder to place than a high BMI alone.",
      },
      {
        name: "Can I get life insurance without a medical exam if I'm overweight?",
        text: "Yes. No-exam and simplified issue policies approve from a health questionnaire and do not measure your weight in a clinical exam, though they often charge more or cap the coverage amount.",
      },
    ],
    related: [
      { href: "/faqs/can-i-get-life-insurance-with-health-issues", label: "Health Issues" },
      { href: "/faqs/can-i-get-life-insurance-without-a-medical-exam", label: "No-Exam Options" },
      { href: "/faqs/can-i-get-life-insurance-with-diabetes", label: "Diabetes Coverage" },
    ],
  },
  {
    slug: "can-i-get-life-insurance-after-cancer",
    category: "Approval",
    question: "Can I get life insurance after cancer?",
    metaTitle: "Life Insurance After Cancer (2026) | ApplyForLife",
    metaDescription:
      "Yes, cancer survivors can get life insurance. Eligibility depends on the type, stage, and how much time has passed since treatment. See what carriers consider.",
    shortAnswer:
      "Yes, cancer survivors can get life insurance, but timing and underwriting vary. Most carriers want to see a period of remission, often 1 to 5 years depending on the cancer type and stage, before offering standard coverage. In the meantime, guaranteed issue or simplified policies may be available.",
    sections: [
      {
        heading: "What determines eligibility",
        body: [
          "The most important factors are the type of cancer, the stage at diagnosis, and how much time has passed since treatment ended. Early-stage cancers with a clean record for several years have the best chance of standard coverage.",
          "Carriers also weigh your age, the treatment you received, and whether you remain cancer-free. Each insurer has its own waiting periods, so outcomes differ from company to company.",
        ],
      },
      {
        heading: "Your options after treatment",
        body: [
          "If you are within the first couple of years after treatment, a guaranteed issue policy can provide coverage with no health questions, but premiums are higher and there is often a graded death benefit for the first two years.",
          "As time passes cancer-free, you can apply for term or whole life with full underwriting, which usually offers better rates. Simplified issue policies that skip the exam are another middle option.",
        ],
      },
      {
        heading: "Work with an agent",
        body: [
          "Cancer history is one of the hardest areas of underwriting, and carrier rules differ sharply. An independent agent who has placed coverage for survivors can route your application to the most favorable carriers and save you from avoidable denials.",
        ],
      },
    ],
    followUps: [
      {
        name: "How long after cancer can I get life insurance?",
        text: "It depends on the cancer. Some early-stage cases qualify after one year of remission, while others need three to five years. Your oncologist's records and pathology report help insurers assess risk.",
      },
      {
        name: "What is a graded death benefit?",
        text: "Guaranteed issue policies often pay a reduced benefit if you die within the first two or three years, usually returning premiums plus interest, then the full benefit after that period. It protects the insurer from very early claims.",
      },
    ],
    related: [
      { href: "/faqs/can-i-get-life-insurance-with-health-issues", label: "Health Issues" },
      { href: "/faqs/life-insurance-for-seniors-over-60", label: "Seniors Coverage" },
      { href: "/get-a-quote", label: "Get Cancer Survivor Rates" },
    ],
  },
  {
    slug: "can-i-get-life-insurance-with-depression",
    category: "Approval",
    question: "Can I get life insurance with depression or anxiety?",
    metaTitle: "Life Insurance with Depression & Anxiety (2026) | ApplyForLife",
    metaDescription:
      "Yes, treated depression and anxiety rarely block life insurance. Mild, well-managed mental health conditions usually qualify for standard rates. See what insurers ask.",
    shortAnswer:
      "Yes, you can get life insurance with depression or anxiety. Most carriers approve people whose mental health condition is treated and stable, often at standard rates. Insurers mainly want to see that you are managing the condition with medication or therapy and that it is not severe or recently hospitalized.",
    sections: [
      {
        heading: "What insurers look at",
        body: [
          "Depression and anxiety are common, and carriers underwrite them case by case. Mild to moderate cases under a doctor's care usually get standard coverage, especially if treatment has been steady.",
          "More serious factors include recent psychiatric hospitalization, a history of suicide attempts, or uncontrolled symptoms. These raise the risk rating and can lead to higher premiums or a postponement.",
        ],
      },
      {
        heading: "How to apply",
        body: [
          "Have a clear record of your diagnosis, treatment, and medications. Insurers value stability, so years of consistent care look better than gaps in treatment. Answer the mental health questions honestly, because the application and prescription database are cross-checked.",
          "If one carrier quotes high, others may view the same history differently. An independent agent can shop your profile across companies that are more comfortable with mental health history.",
        ],
      },
      {
        heading: "No-exam option",
        body: [
          "No-exam and simplified issue policies ask fewer health questions and may skip mental health underwriting entirely, which can help if your history is complex. The tradeoff is usually higher premiums or lower coverage limits.",
        ],
      },
    ],
    followUps: [
      {
        name: "Will life insurance deny me for depression medication?",
        text: "Taking antidepressants is not itself a reason for denial. Insurers care about whether your condition is controlled. Being on a stable medication plan with a doctor's oversight generally supports standard approval.",
      },
      {
        name: "Does anxiety affect life insurance rates?",
        text: "Mild anxiety that is treated rarely moves your rate. Severe anxiety with hospital stays or disability can raise premiums. Disclosure and stability are the main levers.",
      },
    ],
    related: [
      { href: "/faqs/can-i-get-life-insurance-with-health-issues", label: "Health Issues" },
      { href: "/faqs/can-i-get-life-insurance-without-a-medical-exam", label: "No-Exam Options" },
      { href: "/get-a-quote", label: "Get a Quote" },
    ],
  },
  {
    slug: "what-is-a-life-insurance-medical-exam-like",
    category: "Approval",
    question: "What is the life insurance medical exam like?",
    metaTitle: "Life Insurance Medical Exam: What to Expect (2026) | ApplyForLife",
    metaDescription:
      "The life insurance medical exam is a short in-home visit measuring height, weight, blood pressure, and a small blood and urine sample. Here is exactly what happens.",
    shortAnswer:
      "The life insurance medical exam is a brief visit, usually at your home or office, that takes 15 to 30 minutes. A paramedical professional checks your height, weight, and blood pressure and takes a small blood and urine sample. There is no strenuous testing, and the results help the insurer set your rate.",
    sections: [
      {
        heading: "What happens during the exam",
        body: [
          "A licensed paramedical examiner meets you at a convenient location. They record your height, weight, and blood pressure, ask about medications and recent health, and draw a small blood sample from your arm. You also provide a urine sample.",
          "The visit is quick and non-invasive. You do not need to fast in most cases, though some carriers ask you to avoid food or coffee for a few hours beforehand, so follow the instructions you receive.",
        ],
      },
      {
        heading: "What the results check",
        body: [
          "The lab looks at markers tied to life expectancy, including cholesterol, blood sugar, nicotine or cotinine, and indicators of liver or kidney function. The results are shared only with the insurer and your examiner.",
          "Your answers and lab results should agree. If a marker such as cotinine appears but you did not list nicotine use, it can delay approval or raise your rate.",
        ],
      },
      {
        heading: "Preparing for better results",
        body: [
          "A few simple steps help: hydrate well, avoid alcohol for 24 hours, skip heavy or fatty meals before the draw, and postpone the exam if you are fighting an acute illness. Being well rested can also keep blood pressure readings lower.",
        ],
      },
    ],
    followUps: [
      {
        name: "Is the life insurance exam free?",
        text: "Yes. The insurer pays for the paramedical exam, and there is no charge to you. It is part of the underwriting process for a standard fully underwritten policy.",
      },
      {
        name: "Can I skip the medical exam?",
        text: "Yes. No-exam and simplified issue policies approve from a health questionnaire instead. They are faster, but often cost more or cap the coverage amount, so compare them against a fully underwritten policy.",
      },
    ],
    related: [
      { href: "/faqs/can-i-get-life-insurance-without-a-medical-exam", label: "No-Exam Options" },
      { href: "/faqs/how-long-does-life-insurance-approval-take", label: "Approval Time" },
      { href: "/get-a-quote", label: "Get a Quote" },
    ],
  },
  {
    slug: "how-long-does-life-insurance-approval-take",
    category: "Approval",
    question: "How long does life insurance approval take?",
    metaTitle: "How Long Life Insurance Approval Takes (2026) | ApplyForLife",
    metaDescription:
      "Term life approval takes a few days with an exam, or minutes to a day with no-exam policies. Here is what drives the timeline and how to speed it up.",
    shortAnswer:
      "A fully underwritten policy with a medical exam typically takes 2 to 6 weeks from application to approval, though many cases finish in about a week to 10 days. No-exam and simplified issue policies can approve the same day or within a few days. Your health records and how quickly the exam is scheduled drive most of the delay.",
    sections: [
      {
        heading: "Approval times by policy type",
        body: [
          "No-exam and accelerated underwriting policies answer from a health questionnaire and database checks, often in minutes to a couple of days, with no medical exam.",
          "Fully underwritten policies need a paramedical exam and lab results, which adds time. Expect the exam within a few days of applying and a decision roughly one to two weeks after the lab work is complete, with complex cases taking up to six weeks.",
        ],
      },
      {
        heading: "What slows approval down",
        body: [
          "Requesting medical records from your doctors is the most common delay, especially if a clinic is slow to respond. Unusual lab results or a large coverage amount can also trigger extra review. Providing accurate details and authorizing records up front keeps things moving.",
        ],
      },
      {
        heading: "Coverage while you wait",
        body: [
          "Many insurers offer temporary coverage that starts the day your application is approved pending the medical exam, or a short-term policy you can convert later. Ask your agent if you need protection immediately.",
        ],
      },
    ],
    followUps: [
      {
        name: "Can I get life insurance approved in one day?",
        text: "Yes, with accelerated or no-exam underwriting. Policies that skip the medical exam and rely on a questionnaire and electronic records can approve quickly, sometimes the same day, with coverage effective right away.",
      },
      {
        name: "Why is my life insurance application taking so long?",
        text: "The usual cause is waiting on medical records from your doctors or extra review of lab results. You can speed it up by completing the exam quickly and confirming your doctors release records to the insurer.",
      },
    ],
    related: [
      { href: "/faqs/what-is-a-life-insurance-medical-exam-like", label: "The Exam" },
      { href: "/faqs/can-i-get-life-insurance-without-a-medical-exam", label: "No-Exam Speed" },
      { href: "/get-a-quote", label: "Start Now" },
    ],
  },
  {
    slug: "what-is-whole-life-insurance",
    category: "Types",
    question: "What is whole life insurance?",
    metaTitle: "Whole Life Insurance Explained (2026) | ApplyForLife",
    metaDescription:
      "Whole life insurance is permanent coverage that lasts your entire life and builds cash value you can borrow against. See how it works and what it costs.",
    shortAnswer:
      "Whole life insurance is a type of permanent life insurance that stays in force for your entire life as long as you pay the premiums. Part of each premium builds cash value that grows at a guaranteed rate and can be borrowed against or withdrawn. It costs several times more than term life because it combines lifelong coverage with a savings component.",
    sections: [
      {
        heading: "How whole life works",
        body: [
          "You pay a level premium for life, and the policy guarantees a death benefit to your beneficiaries whenever you die. A portion of each payment funds the insurance, while the rest goes into a cash value account that grows on a tax-deferred basis.",
          "The cash value has a guaranteed minimum growth rate, and many policies also pay dividends that can increase it. You can borrow against the cash value, and if you surrender the policy you receive the accumulated value minus any surrender charges.",
        ],
      },
      {
        heading: "Whole life vs term",
        body: [
          "Term life covers you for a set number of years with no cash value and costs far less. Whole life covers you for life and builds savings, which is why it costs several times more per month at the same age and coverage.",
          "Whole life suits people who want permanent coverage, such as for estate planning or lifelong dependents, and who can afford the higher premium. Term is usually the better fit for covering a temporary need like a mortgage or young children.",
        ],
      },
      {
        heading: "Is whole life right for you?",
        body: [
          "Whole life makes sense when you need coverage for life and want a guaranteed savings component. Because the premiums are high, many people combine a smaller whole life policy with a larger term policy. A licensed agent can help you weigh the cost against your goals.",
        ],
      },
    ],
    followUps: [
      {
        name: "Can you borrow against whole life insurance?",
        text: "Yes. The cash value is available as a loan while the policy stays in force. Loans reduce the death benefit if not repaid, but many people use the cash value as a source of low-cost borrowing.",
      },
      {
        name: "How much does whole life cost?",
        text: "Whole life typically costs several times more than term at the same age and coverage because it builds cash value and pays a benefit whenever you die. Exact rates depend on your age, health, and coverage amount.",
      },
    ],
    related: [
      { href: "/faqs/term-life-vs-whole-life", label: "Term vs Whole" },
      { href: "/faqs/what-is-universal-life-insurance", label: "Universal Life" },
      { href: "/life-insurance", label: "Life Insurance Options" },
    ],
  },
  {
    slug: "what-is-universal-life-insurance",
    category: "Types",
    question: "What is universal life insurance?",
    metaTitle: "Universal Life Insurance Explained (2026) | ApplyForLife",
    metaDescription:
      "Universal life is flexible permanent coverage with adjustable premiums and a cash value that earns interest. See how it differs from whole life and whether it fits you.",
    shortAnswer:
      "Universal life insurance is a type of permanent coverage that lasts your lifetime with flexible premiums and a cash value that earns interest. Unlike whole life, you can adjust your premium and death benefit within limits, which gives more flexibility but also shifts some risk to you if interest rates fall.",
    sections: [
      {
        heading: "How universal life works",
        body: [
          "You pay premiums into the policy, and the insurer takes out the cost of insurance plus fees, with the remainder building cash value that earns interest. Because the structure is transparent, you can see exactly where your money goes.",
          "Within limits, you can raise or lower your premium, change the death benefit, or use accumulated cash value to cover premiums. This flexibility is the main difference from whole life, which has fixed premiums.",
        ],
      },
      {
        heading: "Universal vs whole life",
        body: [
          "Whole life guarantees a fixed premium, a guaranteed cash value growth rate, and a guaranteed death benefit. Universal life offers flexible premiums but its cash value growth depends partly on current interest rates, so it can underperform if rates fall.",
          "Universal life suits people who want permanent coverage with the ability to adjust payments, such as business owners or those with fluctuating income. Whole life is the choice when guaranteed, predictable premiums matter most.",
        ],
      },
      {
        heading: "What to watch",
        body: [
          "If interest rates drop and you pay the minimum premium, a universal policy can lapse if the cash value runs out. Reviewing the policy's illustrations and funding it adequately helps keep coverage in force. Indexed and variable universal policies add market or index exposure and more risk.",
        ],
      },
    ],
    followUps: [
      {
        name: "Can universal life lapse?",
        text: "Yes. If the cash value cannot cover the cost of insurance, usually after paying only minimum premiums during low interest periods, the policy can lapse. Funding it above the minimum reduces this risk.",
      },
      {
        name: "Is universal life cheaper than whole life?",
        text: "Universal life can have a lower initial premium than whole life, but the difference depends on interest rates and how the policy is funded. Cheaper premiums may not keep the policy in force for life if rates are low.",
      },
    ],
    related: [
      { href: "/faqs/what-is-whole-life-insurance", label: "Whole Life" },
      { href: "/faqs/term-life-vs-whole-life", label: "Term vs Whole" },
      { href: "/life-insurance", label: "Life Insurance Options" },
    ],
  },
  {
    slug: "what-is-final-expense-life-insurance",
    category: "Types",
    question: "What is final expense life insurance?",
    metaTitle: "Final Expense Life Insurance Explained (2026) | ApplyForLife",
    metaDescription:
      "Final expense insurance is a small whole life policy that covers funeral and end-of-life costs, usually $5,000 to $50,000, often with no medical exam.",
    shortAnswer:
      "Final expense insurance is a small whole life policy, usually $5,000 to $50,000, designed to cover funeral, burial, and other end-of-life costs. It typically has no medical exam, uses simplified health questions, and is easier for older or less healthy applicants to qualify for.",
    sections: [
      {
        heading: "How final expense works",
        body: [
          "Final expense, also called burial insurance, is a permanent policy that pays a fixed death benefit to a beneficiary. The benefit is small by design, just enough to cover a funeral, outstanding medical bills, or other final costs.",
          "Because the coverage is small and the policy is whole life, premiums stay level and coverage never expires as long as you pay. Many policies build a small amount of cash value.",
        ],
      },
      {
        heading: "Who it is for",
        body: [
          "Final expense is most popular with seniors and people with health conditions who want to spare their family the cost of a funeral, which averages several thousand dollars. The simplified application often means approval in days rather than weeks.",
          "Some policies use guaranteed issue, which asks no health questions at all, but they come with a graded benefit that pays less if you die in the first two years.",
        ],
      },
      {
        heading: "Final expense vs regular life insurance",
        body: [
          "A standard term or whole life policy can provide much larger coverage for a similar or lower cost if you are young and healthy. Final expense is best when you need a modest amount for end-of-life costs and want easy approval.",
        ],
      },
    ],
    followUps: [
      {
        name: "Do I need a medical exam for final expense insurance?",
        text: "Usually not. Most final expense policies use simplified issue with a short health questionnaire and no exam. Guaranteed issue options skip the questions entirely but pay a reduced benefit in the first two years.",
      },
      {
        name: "How much does final expense insurance cost?",
        text: "A $10,000 to $25,000 final expense policy often costs $40 to $150 per month depending on your age, health, and gender. Rates are level and do not rise as you get older.",
      },
    ],
    related: [
      { href: "/faqs/life-insurance-for-seniors-over-60", label: "Seniors Coverage" },
      { href: "/faqs/does-life-insurance-cover-funeral-costs", label: "Funeral Costs" },
      { href: "/faqs/what-is-whole-life-insurance", label: "Whole Life" },
      { href: "/blog/final-expense-life-insurance-guide", label: "Full Final Expense Guide" },
    ],
  },
  {
    slug: "can-i-have-more-than-one-life-insurance-policy",
    category: "Types",
    question: "Can I have more than one life insurance policy?",
    metaTitle: "Can You Have Multiple Life Insurance Policies? | ApplyForLife",
    metaDescription:
      "Yes, you can own more than one life insurance policy, from the same or different carriers. People stack term and whole life to match changing needs.",
    shortAnswer:
      "Yes, you can have more than one life insurance policy, from the same or different insurance companies. There is no limit on how many you can own. Many people combine a term policy for temporary needs with a whole life policy for permanent coverage.",
    sections: [
      {
        heading: "Why people stack policies",
        body: [
          "Different policies serve different needs. A 30-year term policy might cover your mortgage and your children until they are adults, while a smaller whole life policy provides permanent coverage and cash value for final costs or estate planning.",
          "As your income grows, you can add coverage rather than replace what you have. Adding a policy locks in a new rate at your current age and health, which is why people layer over time.",
        ],
      },
      {
        heading: "Things to keep in mind",
        body: [
          "Each application is underwritten on its own, so your total coverage, age, and health factor into every policy. Insurers generally let you own coverage up to a reasonable total based on your income and needs, but a very large combined amount may need justification.",
          "You can also name different beneficiaries on each policy to direct benefits where you want them, such as one for your spouse and one for your children or a business partner.",
        ],
      },
      {
        heading: "Work with an agent",
        body: [
          "An agent can show you whether adding a policy is better than increasing one you already own. Conversion options, riders, and how each policy's cash value grows all affect which structure fits your goals.",
        ],
      },
    ],
    followUps: [
      {
        name: "Is there a limit on life insurance policies?",
        text: "There is no hard limit on the number of policies, but each carrier underwrites to a maximum coverage amount based on your income and needs. Across multiple companies, you can generally insure up to what your finances reasonably justify.",
      },
      {
        name: "Can you have two policies from the same company?",
        text: "Yes. Many insurers let you own more than one policy, and they can be different types, such as a term and a whole life. Your agent can confirm the company's rules.",
      },
    ],
    related: [
      { href: "/faqs/how-much-life-insurance-do-i-need", label: "How Much You Need" },
      { href: "/faqs/term-life-vs-whole-life", label: "Term vs Whole" },
      { href: "/get-a-quote", label: "Get a Quote" },
    ],
  },
  {
    slug: "can-you-cash-out-a-life-insurance-policy",
    category: "Types",
    question: "Can you cash out a life insurance policy?",
    metaTitle: "Can You Cash Out a Term Life Insurance Policy? | ApplyForLife",
    metaDescription:
      "You can cash out a permanent policy for its cash value, but a term policy has no cash value and cashing out ends your coverage. See your options first.",
    shortAnswer:
      "You can cash out a permanent life insurance policy by surrendering it for its cash value, which ends the coverage. This only applies to whole life and universal life, not term life. Cashing out may trigger income tax on the earnings, so borrowing against the value or reducing the policy can be better options.",
    sections: [
      {
        heading: "Which policies have cash value",
        body: [
          "Only permanent policies, whole life and universal life, build cash value you can access. Term life is pure protection with no cash value, so there is nothing to cash out at the end of the term.",
          "If you have a permanent policy, the cash value grows over time and you can surrender the policy to receive it, minus any surrender charges and outstanding loans.",
        ],
      },
      {
        heading: "Options instead of cashing out",
        body: [
          "Before surrendering, consider borrowing against the cash value, which keeps coverage in force while you use the money. You can also reduce the death benefit to lower premiums, or take a partial withdrawal if the policy allows it.",
          "A life settlement, selling the policy to a third party, can pay more than the cash value for an older policy you no longer need, though it ends your coverage and the buyer becomes the beneficiary.",
        ],
      },
      {
        heading: "Watch the tax bill",
        body: [
          "Money you contributed is returned tax-free, but any growth above your total premiums is taxable as ordinary income when you surrender. If the policy was set up for estate planning, cashing out can also change your estate picture, so check with a tax advisor for large policies.",
        ],
      },
    ],
    followUps: [
      {
        name: "Can you cash out term life insurance?",
        text: "No. Term life has no cash value, so there is nothing to cash out. You either keep paying for coverage or let the policy lapse when you stop paying.",
      },
      {
        name: "How much is my life insurance policy worth in cash?",
        text: "Your policy's cash value is listed on your annual statement. It grows over time and may be reduced by surrender charges in the early years. The cash value is different from the death benefit, which is much larger.",
      },
    ],
    related: [
      { href: "/faqs/what-is-whole-life-insurance", label: "Whole Life" },
      { href: "/faqs/what-is-universal-life-insurance", label: "Universal Life" },
      { href: "/get-a-quote", label: "Get a Quote" },
    ],
  },
  {
    slug: "do-i-need-life-insurance-if-im-single",
    category: "Cost",
    question: "Do I need life insurance if I'm single?",
    metaTitle: "Life Insurance for Single People (2026) | ApplyForLife",
    metaDescription:
      "Single people often need less life insurance, but it can still matter for debt, cosigners, or family who would cover your costs. See when it makes sense.",
    shortAnswer:
      "Single people with no dependents usually need less life insurance, but it is not always unnecessary. You may want coverage if you have a mortgage or student loans someone cosigned, if you want to cover your own funeral costs, or if you buy young to lock in low rates for the future.",
    sections: [
      {
        heading: "When single people can skip it",
        body: [
          "If no one depends on your income and you have no debts someone else would inherit, life insurance may not be a priority. There is no spouse, child, or partner relying on your paycheck to replace.",
        ],
      },
      {
        heading: "When it still makes sense",
        body: [
          "If you have debts with a cosigner, such as a mortgage or private student loans, a policy ensures the other person is not stuck with the balance. Single parents obviously need coverage for their children.",
          "You may also want a small policy to cover your funeral and final costs so your family is not out of pocket. And buying in your 20s or 30s locks in low rates that increase as you age.",
        ],
      },
      {
        heading: "How much to consider",
        body: [
          "A term policy sized to your debts, usually $100,000 to $500,000, is often enough for a single person who wants protection. You can always convert or add coverage later when your situation changes, such as marriage or children.",
        ],
      },
    ],
    followUps: [
      {
        name: "Is life insurance worth it if you have no dependents?",
        text: "It depends on your debts and goals. If no one depends on you and you have no shared debts, it is optional. Coverage can still be worth buying young for low rates or to protect a cosigner.",
      },
      {
        name: "Do single parents need life insurance?",
        text: "Yes. A single parent should have enough coverage to replace their income and support their children until adulthood, often 10 to 12 times income plus debts.",
      },
    ],
    related: [
      { href: "/faqs/how-much-life-insurance-do-i-need", label: "How Much You Need" },
      { href: "/faqs/when-should-i-buy-life-insurance", label: "When to Buy" },
      { href: "/get-a-quote", label: "Get a Quote" },
    ],
  },
  {
    slug: "does-my-employers-life-insurance-cover-me-if-i-quit",
    category: "Cost",
    question: "Does my employer's life insurance cover me if I quit?",
    metaTitle: "Employer Life Insurance After You Quit (2026) | ApplyForLife",
    metaDescription:
      "Employer group life insurance usually ends when you leave a job, though you may convert it to an individual policy. See how to avoid a coverage gap.",
    shortAnswer:
      "Employer group life insurance generally ends when you leave your job. Some employers let you convert the coverage to an individual policy within 30 to 60 days, or you can take COBRA for a limited time. Since employer coverage often disappears the day you quit, buying your own policy before you leave avoids a gap.",
    sections: [
      {
        heading: "What happens to group coverage",
        body: [
          "Most group life insurance is tied to your employment, so coverage stops when you leave, whether you resign, retire, or are let go. In many cases it ends on your last day of work.",
          "You may be offered conversion, which lets you turn your group coverage into an individual policy without a medical exam, but you must act within the window, usually 30 to 60 days. Group policies may also let you continue temporarily under COBRA, though this is more common for health insurance than life.",
        ],
      },
      {
        heading: "The risk of relying on employer coverage",
        body: [
          "Employer life insurance is often a multiple of your salary, such as one or two times pay, and it disappears with the job. It is also not portable, and losing it while older or less healthy means your next policy costs more or is harder to get.",
          "Because group coverage usually ends with the job, a personal policy you own is the only coverage guaranteed to follow you.",
        ],
      },
      {
        heading: "Avoid the gap",
        body: [
          "Before you resign, apply for an individual term policy so it is in force before your employer coverage lapses. If you have health changes, conversion of your group policy can bridge you at a guaranteed rate, then you can shop for better pricing.",
        ],
      },
    ],
    followUps: [
      {
        name: "Can I keep my employer life insurance after leaving?",
        text: "Often yes, through conversion, within a limited window after you leave, usually 30 to 60 days. Converted policies require no medical exam but may carry higher premiums than a comparable individual policy.",
      },
      {
        name: "Is employer life insurance portable?",
        text: "Usually not. Group life insurance is tied to your job and generally cannot be taken with you. Conversion to an individual policy is the main exception, and it only lasts if you keep paying the premium.",
      },
    ],
    related: [
      { href: "/faqs/how-much-life-insurance-do-i-need", label: "How Much You Need" },
      { href: "/faqs/do-i-need-life-insurance-if-im-single", label: "Single Coverage" },
      { href: "/get-a-quote", label: "Get Your Own Policy" },
    ],
  },

];

export const faqCategories = [
  { name: "Cost", blurb: "What coverage runs, when to buy, and how to get the best rate." },
  { name: "Types", blurb: "Term vs whole life and how permanent coverage works." },
  { name: "Approval", blurb: "Getting covered with no exam or with health conditions." },
  { name: "Payouts", blurb: "How claims, taxes, and beneficiary rules actually work." },
  { name: "Seniors", blurb: "Coverage options for ages 60 and up." },
] as const;

export function getFaq(slug: string) {
  return faqs.find((f) => f.slug === slug);
}
