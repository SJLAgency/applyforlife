import Link from "next/link";
import type { Metadata } from "next";
import CoverageCalculator from "@/components/CoverageCalculator";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/life-insurance/how-much-do-i-need" },
  title: "How Much Life Insurance Do I Need? Calculator (2026) | ApplyForLife",
  description:
    "Use our free life insurance calculator to find the right coverage amount in 60 seconds. Age, income, debts, mortgage, childcare, emergency fund, and final expenses, with an estimated monthly premium from ApplyForLife.",
};

export default function HowMuchDoINeedPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-24">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm uppercase tracking-wider mb-4">
            Coverage Calculator
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl leading-tight mb-6 max-w-4xl mx-auto">
            How Much Life Insurance Do I Need?
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Most families are underinsured by $250,000 or more. Answer a few quick
            questions and get a coverage number and an estimated premium based on
            your real life.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-main max-w-3xl">
          <CoverageCalculator />
        </div>
      </section>

      {/* How the number is built */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            The Formula Behind the Number
          </h2>
          <div className="gold-divider mb-8" />
          <p className="text-charcoal/80 text-lg leading-relaxed mb-8">
            Your coverage number = income replacement + what you owe + what it costs
            to close out a life, minus what you already have.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                t: "Income replacement",
                d: "The calculator protects your income from today until your planned retirement age. Your current age and target retirement age set the window, so a 35-year-old planning to retire at 65 covers 30 years of income.",
              },
              {
                t: "Debts and mortgage",
                d: "Life insurance pays off what you owe. A paid-off mortgage removes the single biggest bill your family faces.",
              },
              {
                t: "Final expenses and college",
                d: "Funerals run $8,000-$12,000. Add each child's college funding individually with the calculator: age and public or private school set the amount.",
              },
              {
                t: "Minus what you have",
                d: "Existing policies, savings, and investments reduce the gap. The calculator subtracts these automatically.",
              },
            ].map((c) => (
              <div key={c.t} className="bg-white rounded-xl p-6 border border-gold/20">
                <h3 className="heading-serif text-xl text-navy mb-2">{c.t}</h3>
                <p className="text-charcoal/70 text-sm leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified rates */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-3xl text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            What Your Number Costs
          </h2>
          <div className="gold-divider mb-10 mx-auto" />
          <p className="text-charcoal/70 max-w-2xl mx-auto mb-10">
            Verified monthly rates for 20-year term, best health rating:
          </p>
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { a: "$250K", b: "from $11/mo", c: "at age 30" },
              { a: "$500K", b: "from $16/mo", c: "at age 30" },
              { a: "$1M", b: "from $23/mo", c: "at age 30" },
            ].map((r) => (
              <div key={r.a} className="bg-cream rounded-xl p-5 border border-gold/20">
                <p className="heading-serif text-xl text-navy">{r.a}</p>
                <p className="text-sage font-semibold mt-1">{r.b}</p>
                <p className="text-charcoal/50 text-xs mt-1">{r.c}</p>
              </div>
            ))}
          </div>
          <Link href="/life-insurance/coverage-amounts" className="text-gold font-medium hover:underline mt-8 inline-block">
            See the full coverage amount table &rarr;
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            How Much Coverage: FAQs
          </h2>
          <div className="gold-divider mb-10 mx-auto" />
          <div className="space-y-6">
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                Is 10x my salary enough life insurance?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                10x your salary is a common rule of thumb, but this calculator sizes
                coverage to your life: it protects your income from today until your
                planned retirement, then adds debts, final expenses, and college. For
                a 35-year-old retiring at 65 that is roughly 30 years of income,
                which is usually more than a flat 10x.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                Why do I need life insurance if I have savings?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                Savings cover a chapter, not a lifetime. Life insurance replaces years
                of income in one tax-free payment, so your family doesn't have to drain
                retirement accounts or sell the house during their hardest year.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                Can I change my coverage amount later?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                Yes. Many term policies include conversion options, and you can always
                add coverage with a new policy. Buying more than you need now locks in
                younger rates, which is why the calculator rounds up.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                Do stay-at-home parents need life insurance?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                Absolutely. Replacing childcare, housework, and home management can
                cost $40,000-$80,000 a year. A stay-at-home parent's coverage protects
                the family's ability to function after a loss.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-16">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Ready to Protect What Matters Most?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Compare rates from 30+ carriers in minutes. Free quotes, no obligation,
            and licensed professionals who help you right-size your coverage.
          </p>
          <a href="/get-a-quote?utm_source=calculator&utm_medium=site-link" className="btn btn-primary text-base">
            Get My Free Quote
          </a>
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
              name: "Is 10x my salary enough life insurance?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "10x your salary is a common rule of thumb, but this calculator sizes coverage to your life: it protects your income from today until your planned retirement, then adds debts, final expenses, and college. For a 35-year-old retiring at 65 that is roughly 30 years of income, which is usually more than a flat 10x.",
              },
            },
            {
              "@type": "Question",
              name: "Why do I need life insurance if I have savings?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Savings cover a chapter, not a lifetime. Life insurance replaces years of income in one tax-free payment, so your family doesn't have to drain retirement accounts or sell the house during their hardest year.",
              },
            },
            {
              "@type": "Question",
              name: "Can I change my coverage amount later?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Many term policies include conversion options, and you can always add coverage with a new policy. Buying more than you need now locks in younger rates, which is why the calculator rounds up.",
              },
            },
            {
              "@type": "Question",
              name: "Do stay-at-home parents need life insurance?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Absolutely. Replacing childcare, housework, and home management can cost $40,000-$80,000 a year. A stay-at-home parent's coverage protects the family's ability to function after a loss.",
              },
            },
          ],
        }}
      />
    </>
  );
}
