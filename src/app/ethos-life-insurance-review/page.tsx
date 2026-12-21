import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import InlineQuoteForm from "@/components/InlineQuoteForm";

export const metadata: Metadata = {
  alternates: { canonical: "/ethos-life-insurance-review" },
  title: "Ethos Life Insurance Review: What the Ads Don't Tell You | ApplyForLife",
  description:
    "Ethos makes coverage fast and easy, but its term rates run above the market, coverage tops out right when you need more, and there is no human to work a decline. Here is the honest comparison, with live rates from 25 carriers.",
};

const faqs = [
  {
    q: "Is Ethos life insurance legit?",
    a: "Yes. Ethos is a licensed online insurance agency (a managing general agent) that sells policies issued by established partner carriers such as Banner, Protective, TruStage, Ameritas, North American, and Aflac. The carrier, not Ethos, issues the policy and pays claims. The main question is not whether Ethos is real, it is whether one agency's partner shelf is the whole market worth shopping.",
  },
  {
    q: "Does Ethos require a medical exam?",
    a: "No. All Ethos policies are underwritten without a medical exam. Instead of blood work and a visiting examiner, the carrier verifies your health questionnaire against prescription history, motor vehicle records, and medical history databases such as MIB. Most applicants answer a few questions online and get a decision in minutes.",
  },
  {
    q: "Does Ethos charge more than other options?",
    a: "Independent analyses found Ethos term life premiums run 16% to 48% above the national average and ranked it one of the most expensive term insurers measured. No exam products can carry higher pricing because data driven underwriting carries more uncertainty than a full medical workup. The way to know if you are overpaying is to compare a same profile quote across multiple carriers, which an independent agent can do for you.",
  },
  {
    q: "Can the quote change after I apply with Ethos?",
    a: "It can. Ethos gives an instant estimate, then automated underwriting pulls prescription and MIB records. Reviewers report that a mismatch between the questionnaire and those records can move the offer higher or trigger a manual review, and in some cases a decline with no one to appeal it. The safest path is to apply through someone who can correct a flagged record or place you with a different carrier.",
  },
  {
    q: "What are the downsides of Ethos?",
    a: "The common gaps are: term pricing above a full market quote, lower coverage limits for applicants past 50, a smaller product and carrier shelf than an independent broker, no sales in New York, and no mobile app or live chat. There is also no agent to argue a decline, because the algorithm makes the call and moves on.",
  },
  {
    q: "Does Ethos cover people over 50 or in New York?",
    a: "Coverage past 50 depends on the product and is typically more limited, with term face amounts shrinking and guaranteed issue whole life available only at older ages and modest amounts. Ethos does not sell in New York at all. An independent agent can usually place larger coverage past 50 and serve New York buyers.",
  },
  {
    q: "Can I get better rates than Ethos?",
    a: "Often, yes. An independent agent shops the full carrier market, not one partner shelf, so you can be quoted against 20 or more carriers at the same age, health class, term, and coverage amount. The lowest verified rate you can qualify for is the one that wins the comparison.",
  },
  {
    q: "Is faster always better for life insurance?",
    a: "No. Speed is worth something, especially for a clean, healthy applicant who wants a small policy today. But speed loses its value if you pay more than the market rate or lose the chance to place a case an algorithm would decline. The smart move is to get the no exam answer fast and still compare the full market before you commit.",
  },
];

const comparison = [
  {
    feature: "Carriers shopped",
    ethos: "One agency's partner shelf (a small group of carriers)",
    us: "20+ carriers compared for the same profile",
  },
  {
    feature: "Human after you buy",
    ethos: "No app, no live chat; phone and email only",
    us: "A licensed agent you can actually reach",
  },
  {
    feature: "Flagged application handling",
    ethos: "Automated review or decline with no one to appeal",
    us: "An agent works the record and can place you with another carrier",
  },
  {
    feature: "Coverage past 50 and in New York",
    ethos: "More limited past 50; not available in New York",
    us: "Broader placement including New York",
  },
  {
    feature: "Pricing",
    ethos: "Independent analyses found term rates above the national average",
    us: "Same profile rate from the cheapest carrier on the shelf",
  },
];

export default function EthosLifeInsuranceReviewPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      {/* Hero */}
      <section className="bg-navy text-white py-16 md:py-24">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl leading-tight mb-6 max-w-4xl mx-auto">
            Ethos Life Insurance Review: What the Ads Don&apos;t Tell You
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Ethos makes coverage fast and easy, and its ads are everywhere. It also prices term
            coverage above the market, caps coverage right when many families need more, and leaves
            no human to work a decline. Here is the honest comparison, with live rates from 25
            carriers you can check yourself.
          </p>
        </div>
      </section>

      {/* Verified rates */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-3">
              What $500K of term coverage actually costs
            </h2>
            <p className="text-charcoal/70">
              These are currently available level term, $500,000, 20 year rates for a 40 year old
              nonsmoker in Texas, pulled from our rate engine across 25 carriers.
            </p>
          </div>
          <div className="max-w-2xl mx-auto overflow-x-auto">
            <table className="w-full text-left text-sm border border-gold/20 rounded-xl overflow-hidden">
              <thead className="bg-cream text-navy">
                <tr>
                  <th className="p-4 font-semibold">Health class</th>
                  <th className="p-4 font-semibold">Gender</th>
                  <th className="p-4 font-semibold">From / month</th>
                  <th className="p-4 font-semibold">Market average</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/20">
                <tr>
                  <td className="p-4">Preferred Plus</td>
                  <td className="p-4">Male</td>
                  <td className="p-4 font-semibold">$26.70</td>
                  <td className="p-4">$30.44</td>
                </tr>
                <tr>
                  <td className="p-4">Preferred Plus</td>
                  <td className="p-4">Female</td>
                  <td className="p-4 font-semibold">$24.07</td>
                  <td className="p-4">$25.85</td>
                </tr>
                <tr>
                  <td className="p-4">Standard (R)</td>
                  <td className="p-4">Male</td>
                  <td className="p-4 font-semibold">$53.82</td>
                  <td className="p-4">$58.96</td>
                </tr>
                <tr>
                  <td className="p-4">Standard (R)</td>
                  <td className="p-4">Female</td>
                  <td className="p-4 font-semibold">$42.45</td>
                  <td className="p-4">$46.13</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-center text-sm text-charcoal/60 mt-8 max-w-2xl mx-auto">
            Level term pricing does not change by city or ZIP, so these figures are a fair starting
            point across most of the country. The amount <em>you</em> qualify for depends on your
            age, health class, and the exact coverage you choose. Run a live comparison to see your
            number.
          </p>
          <div className="text-center mt-8">
            <a
              href="/life-insurance/rates-by-age"
              className="btn btn-primary text-base"
            >
              Compare My Rates Free
            </a>
          </div>
        </div>
      </section>

      {/* What Ethos does well + gaps */}
      <section className="bg-cream py-16">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              What Ethos gets right, and where it falls short
            </h2>
            <p className="text-charcoal/70">
              It is worth giving credit where it is due. The no exam, all online application is a
              real convenience. The question is what that convenience costs and what you give up.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-gold/20 p-6">
              <h3 className="font-semibold text-navy text-lg mb-2">It is genuinely fast</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                A few health questions, automated verification against prescription and medical
                history databases, and many applicants get a decision in minutes with no exam and
                no needle.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-gold/20 p-6">
              <h3 className="font-semibold text-navy text-lg mb-2">It is easy, by design</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                One online application, a 30 day money back guarantee, free estate planning tools,
                and one place to manage the policy. For a clean, healthy buyer that is a smooth
                path to coverage.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-gold/20 p-6">
              <h3 className="font-semibold text-navy text-lg mb-2">The tradeoffs are real</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                Higher term pricing, smaller coverage past 50, a narrower carrier shelf, no sales
                in New York, and no human to appeal an automated decline. Those matter more the
                older you get or the bigger the policy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-3">
              Digital agency vs. a full market independent agent
            </h2>
            <p className="text-charcoal/70">
              Side by side, the differences come into focus.
            </p>
          </div>
          <div className="max-w-4xl mx-auto overflow-x-auto">
            <table className="w-full text-left text-sm border border-gold/20 rounded-xl overflow-hidden">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="p-4 font-semibold w-1/5">Feature</th>
                  <th className="p-4 font-semibold">Ethos (online agency)</th>
                  <th className="p-4 font-semibold">Independent agent (ApplyForLife)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/20">
                {comparison.map((row) => (
                  <tr key={row.feature}>
                    <td className="p-4 font-medium text-navy">{row.feature}</td>
                    <td className="p-4 text-charcoal/75">{row.ethos}</td>
                    <td className="p-4 text-charcoal/75">{row.us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-center text-sm text-charcoal/60 mt-8 max-w-3xl mx-auto">
            Ethos is not a bad product. It is one path to coverage. A full market comparison makes
            sure that path is the cheapest one you actually qualify for, and that you have a human
            on your side if something goes sideways.
          </p>
        </div>
      </section>

      {/* When each makes sense */}
      <section className="bg-cream py-16">
        <div className="container-main">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-gold/20 p-6">
              <h2 className="heading-serif text-2xl text-navy mb-3">
                Ethos makes sense if
              </h2>
              <ul className="space-y-2 text-sm text-charcoal/75 list-disc pl-5">
                <li>You want a purely self serve, all online process with zero phone calls.</li>
                <li>You are young, in excellent health, and only need a modest term policy.</li>
                <li>Speed matters more to you than squeezing out the lowest possible premium.</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl border border-gold/20 p-6">
              <h2 className="heading-serif text-2xl text-navy mb-3">
                A full market agent beats it if
              </h2>
              <ul className="space-y-2 text-sm text-charcoal/75 list-disc pl-5">
                <li>You want to compare 20+ carriers instead of one partner shelf.</li>
                <li>Price matters, because the same class can be cheaper on a different carrier.</li>
                <li>You have a health detail or a prescription record that an algorithm might flag.</li>
                <li>You are past 50, want a larger policy, or live in New York.</li>
                <li>You want a licensed human who answers the phone after you buy.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy text-center mb-10">
            Questions about Ethos, answered honestly
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group bg-cream rounded-xl border border-gold/20 p-5 open:border-gold/40"
              >
                <summary className="font-semibold text-navy cursor-pointer list-none flex items-start justify-between gap-4">
                  <span>{f.q}</span>
                  <span className="text-gold group-open:rotate-45 transition-transform text-xl leading-none shrink-0">
                    +
                  </span>
                </summary>
                <p className="text-sm text-charcoal/70 leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-16">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto items-center">
            <div>
              <h2 className="heading-serif text-3xl md:text-4xl mb-4">
                See if you are overpaying for coverage
              </h2>
              <p className="text-white/80 max-w-md leading-relaxed mb-6">
                Compare live, verified pricing across the carriers on our shelf at your age and
                health. No obligation, no pressure, and a licensed agent on the other end if you
                want answers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/life-insurance/how-much-do-i-need"
                  className="btn bg-white/10 text-white border border-white/30 hover:bg-white/20 text-base"
                >
                  How Much Do I Need?
                </Link>
                <a
                  href="/life-insurance/rates-by-age"
                  className="btn bg-white/10 text-white border border-white/30 hover:bg-white/20 text-base text-center"
                >
                  See All Rates by Age
                </a>
              </div>
            </div>
            <InlineQuoteForm
              utmSource="ethos-comparison"
              heading="Get your exact rate"
              subheading="Two minutes, no obligation, and a licensed agent compares carriers for you."
            />
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-cream py-10">
        <div className="container-main">
          <p className="text-xs text-charcoal/50 max-w-4xl mx-auto leading-relaxed">
            This page is educational and is not an application, an offer of insurance, or a quote.
            Rate figures shown are level term quotes generated by our own rate engine for a 40 year
            old nonsmoker in Texas and are subject to change; they are a comparison aid, not a
            promise of a specific premium. Availability, age bands, and face amount limits vary by
            carrier, product, and state, and New York has separate product approvals. Final
            underwriting decisions, risk classification, and premiums are determined solely by the
            issuing insurance carrier after a completed application. ApplyForLife is powered by SJL
            Insurance Agency, LLC, a licensed independent insurance agency. For exact eligibility
            and pricing, speak with a licensed agent. Mention of Ethos and any third party is for
            informational comparison only and is not an endorsement or a recommendation.
          </p>
        </div>
      </section>
    </>
  );
}
