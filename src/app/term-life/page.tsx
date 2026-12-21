import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/term-life" },
  title: "Term Life Insurance | ApplyForLife",
  description:
    "Affordable term life insurance with fixed premiums for 10, 20, or 30 years. Coverage from $100K to $5M+. Compare rates from 30+ carriers.",
};

export default function TermLifePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Term Life Insurance ,  Affordable Protection When Your Family Needs It Most
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Lock in low rates for 10, 20, or 30 years. Coverage from $100K to $10M+.
          </p>
          <a href="/get-a-quote?utm_source=term-life&utm_medium=site-link" className="btn btn-primary text-base">
            Compare Term Life Rates
          </a>
        </div>
      </section>

      {/* Rate Example */}
      <section className="bg-white py-16">
        <div className="container-main">
          <div className="bg-cream rounded-xl p-8 md:p-12 max-w-2xl mx-auto text-center border border-gold/20">
            <p className="text-navy/60 text-sm uppercase tracking-wider mb-2">Rate Example</p>
            <p className="heading-serif text-2xl md:text-3xl text-navy">
              $500,000 coverage for a healthy 35-year-old male starts at just <span className="text-sage">$20/month</span>
            </p>
            <p className="text-charcoal/60 text-sm mt-3">
              Rates vary by age, health, and coverage amount.{" "}
              <Link href="/life-insurance/rates-by-age" className="text-navy underline hover:text-sage transition-colors">
                See full rates by age
              </Link>{" "}
              or get your exact quote. Issuing ages run to 75, and{" "}
              <Link href="/life-insurance-for-seniors" className="text-navy underline hover:text-sage transition-colors">
                term rates from 60 through 75
              </Link>{" "}
              are on their own pages. Not sure if term or whole is right for you? See our
              {" "}
              <Link href="/faqs/term-life-vs-whole-life" className="underline text-navy/70 font-medium">
                term vs whole life comparison
              </Link>
              .
            </p>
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
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-10">
            Two policies with the same premium are not always the same value. Some carriers include extras, and the best known one is the{" "}
            <Link href="/blog/john-hancock-vitality-program-rewards" className="underline text-navy font-medium hover:text-sage">
              John Hancock Vitality program
            </Link>
            , which rewards you for staying healthy with points, discounts, and an Apple Watch. We will show you which carriers include what before you apply.
          </p>
          <h3 className="heading-serif text-2xl md:text-3xl text-navy mb-6">
            Why Term Life Works for Most Families
          </h3>
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-10">
            Term life insurance is built for real family budgets. It gives you the
            coverage you need at a price that leaves room for everything else , 
            the mortgage, the tuition, the day-to-day.
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
            {[
              {
                icon: "💰",
                title: "Most Affordable Coverage",
                desc: "Term life costs a fraction of permanent insurance, freeing up budget for other financial priorities while still providing substantial protection.",
              },
              {
                icon: "🔒",
                title: "Fixed Premiums That Never Go Up",
                desc: "Your rate is locked in for the entire term. No surprises at renewal ,  what you pay in year 1 is what you pay in year 20.",
              },
              {
                icon: "📋",
                title: "Choose Your Exact Coverage Length",
                desc: "10, 20, or 30 years ,  match your term to your mortgage, your kids&apos; ages, or your retirement timeline.",
              },
              {
                icon: "🔄",
                title: "Convert to Permanent Later",
                desc: "Most term policies let you convert to whole or universal life without a new medical exam ,  a safety net if your needs change.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-6 border border-gold/20"
              >
                <div className="text-3xl mb-3">{item.icon}</div>
                <h4 className="text-lg font-semibold text-navy mb-2">
                  {item.title}
                </h4>
                <p className="text-charcoal/70 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Term Life Works for Businesses */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            Why Term Life Works for Most Businesses
          </h2>
          <div className="gold-divider mb-8" />
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-10">
            Term life isn&apos;t just for families ,  it&apos;s a practical tool for
            protecting your business. A single policy can cover a partnership agreement, satisfy
            a lender, or ensure your company survives the unexpected loss of a key person.
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl">
            <div className="bg-cream rounded-xl p-6 border border-gold/20">
              <div className="text-3xl mb-3">🔑</div>
              <h3 className="text-lg font-semibold text-navy mb-2">Key Person Coverage</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                If a critical executive, top salesperson, or technical lead passes away, the
                financial hit can cripple operations. A term policy on that person gives the
                business tax-free cash to recruit, replace, and stabilize.
              </p>
            </div>
            <div className="bg-cream rounded-xl p-6 border border-gold/20">
              <div className="text-3xl mb-3">🤝</div>
              <h3 className="text-lg font-semibold text-navy mb-2">Buy-Sell Agreements</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                Every partnership needs a funded buy-sell. Term life ensures surviving partners
                have the cash to buy out a deceased owner&apos;s share ,  keeping the
                business in friendly hands and the family fairly compensated.
              </p>
            </div>
            <div className="bg-cream rounded-xl p-6 border border-gold/20">
              <div className="text-3xl mb-3">🏦</div>
              <h3 className="text-lg font-semibold text-navy mb-2">Business Loan Collateral</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                Lenders often require a life insurance policy as loan collateral , 
                especially for SBA loans and commercial real estate. Term coverage satisfies
                that requirement at a fraction of the cost of permanent insurance.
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
            <a href="/get-a-quote?utm_source=term-life&utm_medium=site-link" className="btn btn-primary text-base">
              Compare Term Life Rates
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