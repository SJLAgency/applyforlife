import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Permanent Life Insurance | ApplyForLife",
  description:
    "Whole Life, Universal Life, and Indexed Universal Life — lifetime coverage that builds cash value. Compare options from 50+ carriers.",
};

export default function PermanentLifePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Permanent Life Insurance &mdash; Lifetime Coverage That Grows With You
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Whole Life, Universal Life, and Indexed Universal Life &mdash; find the right fit.
          </p>
          <Link href="/contact" className="btn btn-primary text-base">
            Explore Permanent Life Options
          </Link>
        </div>
      </section>

      {/* What Is Permanent Life */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">What Is Permanent Life?</h2>
          <div className="gold-divider mb-8" />
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-12">
            Unlike term life, permanent life insurance covers you for your entire lifetime &mdash; not just a set number of years. It also builds cash value over time that you can borrow against or use for retirement income. It&apos;s more than insurance; it&apos;s a financial tool.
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
          <div className="mt-12 text-center">
            <Link href="/contact" className="btn btn-primary text-base">
              Explore Permanent Life Options
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}