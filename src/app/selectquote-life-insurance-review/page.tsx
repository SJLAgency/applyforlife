import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import InlineQuoteForm from "@/components/InlineQuoteForm";

export const metadata: Metadata = {
  alternates: { canonical: "/selectquote-life-insurance-review" },
  title: "SelectQuote Life Insurance Review: How It Works & When a Broker Beats It | ApplyForLife",
  description:
    "SelectQuote shops many carriers and says it saves you money, but pricing requires a phone call and you can end up feeling like a number. Here is the honest comparison, with live rates from 25 carriers.",
};

const faqs = [
  {
    q: "Is SelectQuote life insurance legit?",
    a: "Yes. SelectQuote is a licensed insurance brokerage that compares policies from a number of carriers through licensed agents. It has been in consumer insurance for decades and its marketplace model is legitimate. The real question is what the process costs you in convenience and personal service, and whether another independent broker can match or beat its shopping.",
  },
  {
    q: "Do I have to talk to an agent to get a SelectQuote price?",
    a: "For most life insurance quotes, yes. SelectQuote does not show you rates up front on the website. You enter your information and a licensed agent calls to interview you and build the quote, then follows up. If your preference is to see a price immediately and keep the willing staff low, that phone-first step is the biggest friction point people report.",
  },
  {
    q: "Does SelectQuote actually save you money?",
    a: "It compares multiple carriers, which is the right idea, and there is no markup on top of the carrier's premium. But its own quotes draw from the carriers it is wired to, and you only see the number after a phone conversation. An independent agent also shops the market and can show you a same-class price before you commit. The way to know you are getting the genuinely lowest rate is to compare an identical profile across the broadest set of carriers.",
  },
  {
    q: "What are the downsides of SelectQuote?",
    a: "The common complaints in consumer reviews are the mandatory phone call to get pricing, persistent follow-up calls after you request a quote, and a volume feel where you are one of many. It wins on marketplace comparison and loses on making the experience feel personal. There is also no way to see your price on the website before talking to someone.",
  },
  {
    q: "Is SelectQuote the same as an independent agent?",
    a: "SelectQuote is itself a brokerage of licensed agents, so in principle it is an independent shop. The differences are practical: it is a high-volume call center, pricing is phone-gated, and the follow-up pressure is part of the model. Working with a dedicated independent agent gives you comparison shopping plus a person who owns your case, answers the phone after you buy, and argues your corner with an underwriter if a record needs to be worked.",
  },
  {
    q: "Can I get a comparable or better rate than SelectQuote?",
    a: "Often, yes. Because an independent agent shops the full carrier market at the same age, health class, term, and face amount, the verified lowest offer you can qualify for is the one that wins. If SelectQuote's people are right about shopping many carriers, the goal is to get the same outcome without the phone-first funnel and the persistent calls.",
  },
  {
    q: "When does SelectQuote make sense?",
    a: "It makes sense if you do not mind a phone conversation, respond well to a follow-up cadence that keeps the process moving, and want a broker doing the comparison for you. If you would rather see rates in seconds, keep the interaction minimal, and deal with one person who owns your case end to end, a dedicated independent agent is usually the better fit.",
  },
];

const comparison = [
  {
    feature: "See a rate before you talk",
    ethos: "No site pricing; phone call required",
    us: "Live quote on our own engine, then a human if you want one",
  },
  {
    feature: "Human after you buy",
    ethos: "High-volume call center; persistent follow-up",
    us: "A licensed agent who answers the phone and owns your case",
  },
  {
    feature: "Carriers compared",
    ethos: "Its broker network",
    us: "20+ carriers compared for the same profile",
  },
  {
    feature: "Personal touch",
    ethos: "Volume model, you are one of many",
    us: "A named human on the other end",
  },
  {
    feature: "Pricing",
    ethos: "No markup, but phone-gated",
    us: "Same-profile rate from the cheapest carrier on the shelf",
  },
];

export default function SelectQuoteLifeInsuranceReviewPage() {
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
            SelectQuote Life Insurance Review: Comparison Shopping, With a Catch
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            SelectQuote has the right idea: shop many carriers so you get a good
            price. It also makes you talk to a call center to get that price, follows
            up relentlessly, and can leave you feeling like a number. Here is the
            honest comparison, with live rates from 25 carriers you can check
            yourself.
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
              These are currently available level term, $500,000, 20 year rates for a 40 year
              old nonsmoker in Texas, pulled from our rate engine across 25 carriers.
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
              See Live Rates by Age
            </a>
          </div>
        </div>
      </section>

      {/* What SelectQuote does well + gaps */}
      <section className="bg-cream py-16">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              The marketplace idea is right. The model is where it stumbles.
            </h2>
            <p className="text-charcoal/70">
              Giving credit where it is due: shopping multiple carriers is exactly what you should
              do. The friction is in how the process is built.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-gold/20 p-6">
              <h3 className="font-semibold text-navy text-lg mb-2">It compares, and that matters</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                Comparing carriers is the single most important step in life insurance. Every
                broker should do it, and SelectQuote does. No complaint there.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-gold/20 p-6">
              <h3 className="font-semibold text-navy text-lg mb-2">No markup on premiums</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                Premiums are set by the carrier and law, and the brokerage earns its own fee or
                commission rather than inflating your rate. That is the honest side of the
                marketplace pitch.
              </p>
            </div>
            <div className="bg-white rounded-xl border border-gold/20 p-6">
              <h3 className="font-semibold text-navy text-lg mb-2">The friction is real</h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                No price until you talk to a call center, persistent follow-up calls, and a volume
                feel where you are one of many. That is the tradeoff you accept for the convenience
                of the broker doing the legwork.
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
              Marketplace call center vs. a dedicated independent agent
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
                  <th className="p-4 font-semibold">SelectQuote (marketplace)</th>
                  <th className="p-4 font-semibold">Dedicated agent (ApplyForLife)</th>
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
            SelectQuote is not a bad place to buy insurance. It is one path to coverage. A dedicated
            independent agent gives you the same comparison shopping, a rate you can see without a
            phone call, and one person who owns your case.
          </p>
        </div>
      </section>

      {/* Inline quote form */}
      <section className="bg-navy text-white py-16 md:py-24">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto items-center">
            <div>
              <h2 className="heading-serif text-3xl md:text-4xl mb-4">
                Compare the market, no phone call required
              </h2>
              <p className="text-white/80 max-w-md leading-relaxed mb-6">
                Get your same-profile rate from the carriers on our shelf right here. No mandatory
                call, no follow-up barrage, and a licensed agent you can actually reach if you want
                a human on your side.
              </p>
              <ul className="space-y-3 text-white/80 text-sm">
                <li className="flex gap-2">
                  <span className="text-gold shrink-0">✓</span> Compare 20+ carriers for the same profile
                </li>
                <li className="flex gap-2">
                  <span className="text-gold shrink-0">✓</span> See a rate here, not after a phone call
                </li>
                <li className="flex gap-2">
                  <span className="text-gold shrink-0">✓</span> A licensed agent who answers the phone
                </li>
              </ul>
            </div>
            <InlineQuoteForm
              utmSource="selectquote-comparison"
              heading="Get your exact rate"
              subheading="Two minutes, no obligation, and we do the comparing for you."
            />
          </div>
        </div>
      </section>

      {/* When each makes sense */}
      <section className="bg-cream py-16">
        <div className="container-main">
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl border border-gold/20 p-6">
              <h2 className="heading-serif text-2xl text-navy mb-3">
                SelectQuote makes sense if
              </h2>
              <ul className="space-y-2 text-sm text-charcoal/75 list-disc pl-5">
                <li>You are happy to talk on the phone to get your pricing.</li>
                <li>You want a broker doing the comparison shopping for you.</li>
                <li>You do not mind a follow-up cadence that keeps things moving.</li>
              </ul>
            </div>
            <div className="bg-white rounded-xl border border-gold/20 p-6">
              <h2 className="heading-serif text-2xl text-navy mb-3">
                A dedicated agent beats it if
              </h2>
              <ul className="space-y-2 text-sm text-charcoal/75 list-disc pl-5">
                <li>You want to see a rate right now, without a phone interview.</li>
                <li>Here, one licensed person owns your case end to end.</li>
                <li>You have a health detail an automated or volume process might rush.</li>
                <li>You want minimal follow-up pressure and a direct line to a human.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy text-center mb-10">
            Questions about SelectQuote, answered honestly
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
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            See if you are overpaying for coverage
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Compare live, verified pricing across the carriers on our shelf at your age and health.
            No obligation, no pressure, and a licensed agent on the other end if you want answers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/life-insurance/rates-by-age"
              className="btn btn-primary text-base"
            >
              Compare My Rates Free
            </a>
            <Link
              href="/life-insurance/how-much-do-i-need"
              className="btn bg-white/10 text-white border border-white/30 hover:bg-white/20 text-base"
            >
              How Much Do I Need?
            </Link>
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
            and pricing, speak with a licensed agent. Mention of SelectQuote and any third party is
            for informational comparison only and is not an endorsement or a recommendation.
          </p>
        </div>
      </section>
    </>
  );
}
