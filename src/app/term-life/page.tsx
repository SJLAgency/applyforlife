import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Term Life Insurance | ApplyForLife",
  description:
    "Affordable term life insurance with fixed premiums for 10, 20, or 30 years. Coverage from $100K to $5M+. Compare rates from 50+ carriers.",
};

export default function TermLifePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Term Life Insurance &mdash; Affordable Protection When Your Family Needs It Most
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Lock in low rates for 10, 20, or 30 years. Coverage from $100K to $5M+.
          </p>
          <Link href="/contact" className="btn btn-primary text-base">
            Compare Term Life Rates
          </Link>
        </div>
      </section>

      {/* Rate Example */}
      <section className="bg-white py-16">
        <div className="container-main">
          <div className="bg-cream rounded-xl p-8 md:p-12 max-w-2xl mx-auto text-center border border-gold/20">
            <p className="text-navy/60 text-sm uppercase tracking-wider mb-2">Rate Example</p>
            <p className="heading-serif text-2xl md:text-3xl text-navy">
              $500,000 coverage for a healthy 35-year-old starts at just <span className="text-sage">$XX/month</span>
            </p>
            <p className="text-charcoal/60 text-sm mt-3">Rates vary by age, health, and coverage amount. Get your exact quote.</p>
          </div>
        </div>
      </section>

      {/* What Is Term Life */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">What Is Term Life?</h2>
          <div className="gold-divider mb-8" />
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-10">
            Term life insurance is straightforward: you choose a coverage period (10, 20, or 30 years), and if something happens to you during that term, your family receives a tax-free lump sum. It&apos;s the most affordable way to make sure your mortgage, your kids&apos; college, and your family&apos;s future are protected.
          </p>
          <h3 className="text-xl font-semibold text-navy mb-4">
            Why Term Life Works for Most Families:
          </h3>
          <ul className="grid md:grid-cols-2 gap-3 max-w-3xl">
            {[
              "Most affordable type of life insurance",
              "Fixed premiums that never go up",
              "Choose the exact coverage length you need",
              "Convert to permanent coverage later if you want",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-charcoal/80">
                <span className="text-sage mt-0.5 shrink-0">✅</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who Needs It */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Who Needs It?</h2>
          <div className="gold-divider mb-8" />
          <ul className="grid md:grid-cols-2 gap-4 max-w-3xl">
            {[
              "Parents with young children",
              "Homeowners with a mortgage",
              "Anyone with dependents who rely on their income",
              "Small business owners with partners or loans",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-charcoal/80 text-lg">
                <span className="text-navy mt-0.5 shrink-0 font-bold">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <Link href="/contact" className="btn btn-primary text-base">
              Compare Term Life Rates
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}