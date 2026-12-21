import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/permanent-life" },
  title: "Permanent Life Insurance | ApplyForLife",
  description:
    "Whole Life, Universal Life, and Indexed Universal Life, lifetime coverage that builds cash value. Compare options from 30+ carriers.",
};

export default function PermanentLifePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Permanent Life Insurance ,  Lifetime Coverage That Grows With You
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Whole Life, Universal Life, and Indexed Universal Life ,  find the right fit.
          </p>
          <a href="/get-a-quote?utm_source=permanent-life&utm_medium=site-link" className="btn btn-primary text-base">
            Explore Permanent Life Options
          </a>
        </div>
      </section>

      {/* What Is Permanent Life */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">What Is Permanent Life?</h2>
          <div className="gold-divider mb-8" />
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-12">
            Unlike term life, permanent life insurance covers you for your entire lifetime ,  not just a set number of years. It also builds cash value over time that you can borrow against or use for retirement income. It&apos;s more than insurance; it&apos;s a financial tool.
          </p>
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-12">
            Carrier matters here too. Some carriers add living benefits and rewards on top of the death benefit, like the{" "}
            <Link href="/blog/john-hancock-vitality-program-rewards" className="underline text-navy font-medium hover:text-sage">
              John Hancock Vitality program
            </Link>
            , which pays policyholders back for staying active. That is worth weighing alongside the premium itself.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Whole Life */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-navy/5">
              <h3 className="heading-serif text-xl text-navy mb-3">Whole Life Insurance</h3>
              <p className="text-charcoal/70 leading-relaxed">
                Guaranteed premiums, guaranteed cash value growth, guaranteed death benefit. The foundation of a solid financial plan.
              </p>
            </div>

            {/* Universal Life */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-navy/5">
              <h3 className="heading-serif text-xl text-navy mb-3">Universal Life</h3>
              <p className="text-charcoal/70 leading-relaxed">
                Flexible premiums with adjustable coverage. The cash value earns interest based on market rates.
              </p>
            </div>

            {/* Indexed Universal Life */}
            <div className="bg-white rounded-xl p-8 shadow-sm border border-navy/5">
              <h3 className="heading-serif text-xl text-navy mb-3">Indexed Universal Life</h3>
              <p className="text-charcoal/70 leading-relaxed">
                Cash value growth tied to a stock market index (like the S&amp;P 500) with downside protection. Great for those who want growth potential without direct market risk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who Needs It */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Who Needs It?</h2>
          <div className="gold-divider mb-8" />
          <ul className="grid md:grid-cols-2 gap-4 max-w-3xl">
            {[
              "Those who want guaranteed coverage for life",
              "High-income earners looking for tax-advantaged savings",
              "Business owners funding buy-sell agreements",
              "Anyone who wants to leave a legacy or cover final expenses",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-charcoal/80 text-lg">
                <span className="text-navy mt-0.5 shrink-0 font-bold">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center flex items-center justify-center gap-6 flex-wrap">
            <a href="/get-a-quote?utm_source=permanent-life&utm_medium=site-link" className="btn btn-primary text-base">
              Explore Permanent Life Options
            </a>
            <a href="/faqs/term-life-vs-whole-life" className="text-sm text-navy/60 hover:text-gold transition-colors font-medium">
              Term vs. whole life: which is better?
            </a>
          </div>
        </div>
      </section>

      {/* Business Life CTA */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Protecting Your Business?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg">
            Key Person coverage, Buy-Sell agreements, and Loan Collateral insurance,
            from 30+ top carriers.
          </p>
          <a href="/business-life-insurance" className="btn btn-gold text-base shadow-lg">
            Explore Business Life Insurance
          </a>
        </div>
      </section>
    </>
  );
}