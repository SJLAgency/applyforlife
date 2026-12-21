import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/long-term-care" },
  title: "Long Term Care Insurance | ApplyForLife",
  description:
    "Long term care insurance helps cover in-home care, assisted living, and nursing home costs. Protect your retirement savings from the high cost of care.",
};

export default function LongTermCarePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Long Term Care Insurance, Don&apos;t Let Care Costs Drain Your Retirement
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            A few years of care can wipe out a lifetime of savings. LTC insurance covers in-home care, assisted living, and nursing homes, so you protect what you&apos;ve built.
          </p>
          <a href="/contact?product=long-term-care" className="btn btn-primary text-base">
            Get a Long Term Care Quote
          </a>
        </div>
      </section>

      {/* The Cost */}
      <section className="bg-white py-16">
        <div className="container-main">
          <div className="bg-cream rounded-xl p-8 md:p-12 max-w-3xl mx-auto text-center border border-gold/20">
            <p className="text-navy/60 text-sm uppercase tracking-wider mb-2">The Real Cost of Care</p>
            <p className="heading-serif text-2xl md:text-3xl text-navy">
              The average nursing home costs over{" "}
              <span className="text-sage">$100,000 a year</span> nationwide
            </p>
            <p className="text-charcoal/70 mt-4 text-lg">
              In-home care and assisted living run into the tens of thousands a year too. And care costs keep rising faster than general inflation, every single year.
            </p>
          </div>
        </div>
      </section>

      {/* What Is LTC */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">What Is Long Term Care Insurance?</h2>
          <div className="gold-divider mb-8" />
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-10">
            Long term care insurance pays a daily or monthly benefit toward the cost of care when you need help with everyday activities like bathing, dressing, or eating. It covers care in your home, in an assisted living facility, or in a nursing home, and it protects your savings and your family from being drained by the cost of long-term care.
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
            {[
              {
                icon: "🏠",
                title: "In-Home Care",
                desc: "Care comes to you. Coverage can pay for a home health aide, helping you stay in the home you love while getting the daily help you need.",
              },
              {
                icon: "🏢",
                title: "Assisted Living",
                desc: "Covers a private apartment with help available for meals, medication, and daily tasks. A middle ground between independence and full nursing care.",
              },
              {
                icon: "🏥",
                title: "Nursing Home Care",
                desc: "The highest-cost option, for round-the-clock skilled nursing. This is where uncovered care can drain a retirement fund the fastest.",
              },
              {
                icon: "🛡️",
                title: "Protects Your Family Too",
                desc: "Without coverage, care often falls to family members, financially and physically. LTC insurance preserves your savings and spares your family the burden.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-xl p-6 border border-gold/20">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="text-lg font-semibold text-navy mb-2">{item.title}</h4>
                <p className="text-charcoal/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cost Example */}
      <section className="bg-white py-16">
        <div className="container-main">
          <div className="bg-cream rounded-xl p-8 md:p-12 max-w-2xl mx-auto text-center border border-gold/20">
            <p className="text-navy/60 text-sm uppercase tracking-wider mb-2">Cost Example</p>
            <p className="heading-serif text-2xl md:text-3xl text-navy">
              LTC coverage for a healthy 55-year-old typically runs around{" "}
              <span className="text-sage">$150-$250/month</span>
            </p>
            <p className="text-charcoal/60 text-sm mt-3">
              Premiums are heavily age-based. The younger and healthier you are when you buy, the lower your locked-in rate and the more likely you are to be approved.
            </p>
          </div>
        </div>
      </section>

      {/* Who Needs It */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Who Should Consider LTC Insurance?</h2>
          <div className="gold-divider mb-8" />
          <ul className="grid md:grid-cols-2 gap-4 max-w-3xl">
            {[
              "People 50-65 who want to protect retirement savings",
              "Those who don't want to burden their family with caregiving",
              "Retirees who want to keep their assets and legacy intact",
              "Anyone who has seen the real cost of care up close",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-charcoal/80 text-lg">
                <span className="text-navy mt-0.5 shrink-0 font-bold">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <a href="/contact?product=long-term-care" className="btn btn-primary text-base">
              Get a Long Term Care Quote
            </a>
            <p className="text-charcoal/60 text-sm mt-4">
              Wondering if you can afford care? We&apos;ll run the numbers with you.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Protect Your Savings, Protect Your Legacy
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg">
            Compare LTC coverage from top carriers and see how affordable it can be when you plan ahead.
          </p>
          <a href="/contact?product=long-term-care" className="btn btn-gold text-base shadow-lg">
            Get My Long Term Care Quote
          </a>
        </div>
      </section>
    </>
  );
}
