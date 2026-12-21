import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/disability" },
  title: "Disability Income Insurance | ApplyForLife",
  description:
    "Disability income insurance replaces up to 60-70% of your income if you can't work due to illness or injury. Compare individual disability coverage from 30+ carriers.",
};

export default function DisabilityPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Disability Income Insurance, Protect Your Most Valuable Asset: Your Income
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            If you couldn't work for six months, could your family keep up the bills? Disability income insurance replaces a portion of your paycheck when illness or injury keeps you out of work.
          </p>
          <a href="/contact?product=disability" className="btn btn-primary text-base">
            Get a Disability Income Quote
          </a>
        </div>
      </section>

      {/* The Stat */}
      <section className="bg-white py-16">
        <div className="container-main">
          <div className="bg-cream rounded-xl p-8 md:p-12 max-w-3xl mx-auto text-center border border-gold/20">
            <p className="text-navy/60 text-sm uppercase tracking-wider mb-2">The Odds Are Not in Your Favor</p>
            <p className="heading-serif text-2xl md:text-3xl text-navy">
              More than 1 in 4 of today&apos;s 20-year-olds will become disabled before reaching age 67.
            </p>
            <p className="text-charcoal/70 mt-4 text-lg">
              Yet most Americans insure their car and their house, and forget the one asset that pays for both: their ability to earn an income.
            </p>
          </div>
        </div>
      </section>

      {/* What Is DI */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">What Is Disability Income Insurance?</h2>
          <div className="gold-divider mb-8" />
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-10">
            Disability income (DI) insurance pays you a monthly benefit if you become unable to work because of a covered illness or injury. The benefit replaces a portion of your lost income, typically 60% to 70%, so you can keep paying the mortgage, the groceries, and the bills while you recover. Individual DI is portable, own-occupation, and tailored to your income, unlike limited group coverage through an employer.
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
            {[
              {
                icon: "👨‍💼",
                title: "Own-Occupation Protection",
                desc: "A strong individual policy pays if you can't perform YOUR specific occupation, not just any job. This is the coverage that protects your career, not just your income.",
              },
              {
                icon: "⏳",
                title: "Elimination Period = Your Choice",
                desc: "Choose how long you wait before benefits start (30, 60, or 90 days). A longer waiting period lowers your premium. Most people choose 90 days and fund the gap from savings.",
              },
              {
                icon: "📅",
                title: "Benefit Period That Fits",
                desc: "Pick benefits that pay for 2 years, 5 years, or until you reach age 65. Longer periods cost more but protect you through long-term conditions.",
              },
              {
                icon: "🔁",
                title: "Riders to Customize",
                desc: "Add cost-of-living adjustments so your benefit keeps pace with inflation, or a residual disability rider that covers partial loss of income when you return to work part-time.",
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
              A $2,500/month benefit for a healthy 40-year-old professional typically runs around{" "}
              <span className="text-sage">$100/month</span>
            </p>
            <p className="text-charcoal/60 text-sm mt-3">
              That&apos;s roughly 1-3% of your income to protect up to 70% of it. Exact rates depend on your age, income, health, occupation, and the benefit period you choose.
            </p>
          </div>
        </div>
      </section>

      {/* Who Needs It */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Who Needs Disability Insurance?</h2>
          <div className="gold-divider mb-8" />
          <ul className="grid md:grid-cols-2 gap-4 max-w-3xl">
            {[
              "Any working professional whose family depends on their paycheck",
              "Small business owners and self-employed people with no group coverage",
              "People who'd struggle to cover the mortgage for even a few months without pay",
              "Doctors, lawyers, and other high-income earners protecting a large income",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-charcoal/80 text-lg">
                <span className="text-navy mt-0.5 shrink-0 font-bold">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <a href="/contact?product=disability" className="btn btn-primary text-base">
              Get a Disability Income Quote
            </a>
            <p className="text-charcoal/60 text-sm mt-4">
              Not sure what you need? We&apos;ll walk you through it, no pressure.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Your Paycheck Deserves Protection
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg">
            Compare individual disability coverage from 30+ top carriers and find a plan that fits your budget.
          </p>
          <a href="/contact?product=disability" className="btn btn-gold text-base shadow-lg">
            Get My Disability Quote
          </a>
        </div>
      </section>
    </>
  );
}
