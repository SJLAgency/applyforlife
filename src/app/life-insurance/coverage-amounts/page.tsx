import Link from "next/link";
import type { Metadata } from "next";
import { coverageRates } from "@/data/coverage";
import JsonLd from "@/components/JsonLd";
import InlineQuoteForm from "@/components/InlineQuoteForm";

export const metadata: Metadata = {
  alternates: { canonical: "/life-insurance/coverage-amounts" },
  title: "Term Life Insurance Coverage Amounts: $250K, $500K, $1M (2026) | ApplyForLife",
  description:
    "Verified monthly costs for $250K, $500K, and $1M of term life insurance at ages 30, 40, and 50. See what each coverage amount protects and compare free quotes from 30+ carriers.",
};

const fmt = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function CoverageAmountsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm uppercase tracking-wider mb-4">
            Coverage Amounts Compared
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            How Much Life Insurance Do You Need? $250K, $500K, or $1M
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Real, verified monthly rates for the three most common coverage amounts,
            so you can see what a policy actually costs before you compare.
          </p>
          <a href="/get-a-quote?utm_source=coverage-amounts&utm_medium=site-link" className="btn btn-primary text-base">
            Compare My Rates Now
          </a>
          <p className="text-white/60 text-sm mt-4">
            Verified rates &middot; 30+ carriers compared &middot; No obligation
          </p>
        </div>
      </section>

      {/* Rate table */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            Monthly Cost by Coverage Amount
          </h2>
          <div className="gold-divider mb-10 mx-auto" />
          <p className="text-charcoal/70 text-center max-w-2xl mx-auto mb-10">
            20-year level term, best health rating (Preferred Plus), non-smoker.
            Figures verified from the same quote engine we use to price real clients.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-4 text-sm font-semibold rounded-tl-xl">Age / Sex</th>
                  <th className="p-4 text-sm font-semibold">$250,000</th>
                  <th className="p-4 text-sm font-semibold">$500,000</th>
                  <th className="p-4 text-sm font-semibold rounded-tr-xl">$1,000,000</th>
                </tr>
              </thead>
              <tbody>
                {coverageRates.map((row) => (
                  <tr
                    key={`${row.age}-${row.sex}`}
                    className="border-b border-navy/10 hover:bg-cream/60 transition-colors"
                  >
                    <td className="p-4 font-semibold text-navy">
                      {row.age}, {row.sex === "M" ? "Male" : "Female"}
                    </td>
                    <td className="p-4 text-charcoal/80">{fmt(row.c250k)}/month</td>
                    <td className="p-4 text-charcoal/80">{fmt(row.c500k)}/month</td>
                    <td className="p-4 text-charcoal/80">{fmt(row.c1m)}/month</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-charcoal/50 text-sm mt-4 text-center">
            Rates vary by health, state, and term length. Get your exact rate free.
          </p>

          {/* Inline capture. GA4 shows assistant-referred visitors (the AI
              Assistant channel, chatgpt.com) landing on this page, and it had no
              form at all, only a link to /get-a-quote. */}
          <div className="max-w-2xl mx-auto mt-14">
            <InlineQuoteForm
              product="life"
              heading="Get your exact rate"
              subheading="Pick the coverage amount you want and a licensed agent will price it from 30+ carriers, including no exam options."
              utmSource="coverage-amounts"
            />
          </div>
        </div>
      </section>

      {/* What each amount covers */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            What Each Coverage Amount Protects
          </h2>
          <div className="gold-divider mb-12 mx-auto" />
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                amount: "$250,000",
                emoji: "🏡",
                text: "Covers final expenses, pays off most debts, and replaces 2-3 years of income. A smart baseline for young families and first-time homeowners.",
              },
              {
                amount: "$500,000",
                emoji: "🛡️",
                text: "The most common choice. Replaces 10 years of income for the average household and covers the mortgage plus education costs.",
              },
              {
                amount: "$1,000,000",
                emoji: "🏆",
                text: "Full income replacement for higher earners, plus college for kids, a paid-off mortgage, and a real financial cushion for your family.",
              },
            ].map((c) => (
              <div key={c.amount} className="bg-white rounded-xl p-8 border border-gold/20">
                <p className="text-3xl mb-3">{c.emoji}</p>
                <h3 className="heading-serif text-2xl text-navy mb-3">{c.amount}</h3>
                <p className="text-charcoal/70 leading-relaxed text-sm">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to choose */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            How to Pick Your Number
          </h2>
          <div className="gold-divider mb-10 mx-auto" />
          <ol className="space-y-6 text-charcoal/80 leading-relaxed">
            <li>
              <strong className="text-navy">1. Multiply your income by 10-12.</strong>{" "}
              That covers the years your family depends on your paycheck, including
              college and the transition period after a loss.
            </li>
            <li>
              <strong className="text-navy">2. Add your debts.</strong> Mortgage,
              car loans, credit cards. Life insurance is what pays these off when
              you can&apos;t.
            </li>
            <li>
              <strong className="text-navy">3. Add final expenses.</strong> Funerals
              average $8,000-$12,000 in the US. Add a cushion.
            </li>
            <li>
              <strong className="text-navy">4. Subtract what you already have.</strong>{" "}
              Existing coverage, savings, and investments reduce the gap.
            </li>
          </ol>
          <div className="bg-cream rounded-xl p-8 mt-10 text-center border border-gold/20">
            <h3 className="heading-serif text-2xl text-navy mb-3">
              Use our coverage calculator
            </h3>
            <p className="text-charcoal/70 mb-6">
              Answer 5 quick questions and get a personalized coverage number.
            </p>
            <Link href="/life-insurance/how-much-do-i-need" className="btn btn-primary">
              Open the Calculator
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            Coverage Amounts: FAQs
          </h2>
          <div className="gold-divider mb-10 mx-auto" />
          <div className="space-y-6">
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                Is $250,000 of life insurance enough?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                For many young families it is a solid start. It covers final expenses,
                pays off most debts, and replaces a few years of income. If you have a
                mortgage or kids, most advisors recommend $500K or more.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                How much is $1 million of term life insurance per month?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                A healthy 30-year-old pays around $23-$29/month for $1M of 20-year
                term coverage at the best health rating, depending on sex. At 40 it
                runs roughly $40-$46/month, and at 50 about $97-$130/month.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                Does more coverage cost proportionally more?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                No. $1M of coverage costs roughly 1.6-1.8x the price of $500K, not
                2x, because carriers price in fixed underwriting costs. Larger
                policies are often better value per dollar of coverage.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                What is the rule of thumb for life insurance coverage?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                10-12x your annual income, plus debts and final expenses, minus
                existing savings. A 30-year-old earning $60,000 would target
                $600,000-$720,000 before subtracting what they already have.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-16">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Get Your Exact Rate in Minutes
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Compare quotes from 30+ top-rated carriers at any coverage amount. Free,
            no obligation, and no medical exam needed for most plans.
          </p>
          <a href="/get-a-quote?utm_source=coverage-amounts&utm_medium=site-link" className="btn btn-primary text-base">
            Compare My Rates Now
          </a>
        </div>
      </section>

      {/* Other resources */}
      <section className="bg-white py-16">
        <div className="container-main text-center">
          <h3 className="heading-serif text-2xl text-navy mb-6">
            More Rate Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            <Link href="/life-insurance/rates-by-age" className="text-sm px-4 py-2 rounded-full border bg-white text-navy border-gold/30 hover:bg-gold/10">
              Rates by Age
            </Link>
            <Link href="/life-insurance/how-much-do-i-need" className="text-sm px-4 py-2 rounded-full border bg-white text-navy border-gold/30 hover:bg-gold/10">
              Coverage Calculator
            </Link>
            <Link href="/life-insurance/texas" className="text-sm px-4 py-2 rounded-full border bg-white text-navy border-gold/30 hover:bg-gold/10">
              Life Insurance by State
            </Link>
          </div>
        </div>
      </section>

      {/* Structured data: FAQ */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Is $250,000 of life insurance enough?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "For many young families it is a solid start. It covers final expenses, pays off most debts, and replaces a few years of income. If you have a mortgage or kids, most advisors recommend $500K or more.",
              },
            },
            {
              "@type": "Question",
              name: "How much is $1 million of term life insurance per month?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A healthy 30-year-old pays around $23-$29/month for $1M of 20-year term coverage at the best health rating, depending on sex. At 40 it runs roughly $40-$46/month, and at 50 about $97-$130/month.",
              },
            },
            {
              "@type": "Question",
              name: "Does more coverage cost proportionally more?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. $1M of coverage costs roughly 1.6-1.8x the price of $500K, not 2x, because carriers price in fixed underwriting costs. Larger policies are often better value per dollar of coverage.",
              },
            },
            {
              "@type": "Question",
              name: "What is the rule of thumb for life insurance coverage?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "10-12x your annual income, plus debts and final expenses, minus existing savings. A 30-year-old earning $60,000 would target $600,000-$720,000 before subtracting what they already have.",
              },
            },
          ],
        }}
      />
    </>
  );
}
