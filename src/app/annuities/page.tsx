import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/annuities" },
  title: "Annuities & Guaranteed Retirement Income | ApplyForLife",
  description:
    "Annuities provide guaranteed retirement income you can't outlive. Compare fixed, indexed, and income annuities from top-rated carriers.",
};

export default function AnnuitiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Annuities, Guaranteed Income You Can&apos;t Outlive
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Turn a lump sum into a steady, predictable paycheck for life. Annuities solve the one retirement fear no market can: outliving your money.
          </p>
          <a href="/contact?product=annuities" className="btn btn-primary text-base">
            Get an Annuity Quote
          </a>
        </div>
      </section>

      {/* The Problem */}
      <section className="bg-white py-16">
        <div className="container-main">
          <div className="bg-cream rounded-xl p-8 md:p-12 max-w-3xl mx-auto text-center border border-gold/20">
            <p className="text-navy/60 text-sm uppercase tracking-wider mb-2">The Retirement Gap</p>
            <p className="heading-serif text-2xl md:text-3xl text-navy">
              Social Security and a pension rarely cover your full lifestyle. An annuity fills the gap with income that lasts as long as you do.
            </p>
            <p className="text-charcoal/70 mt-4 text-lg">
              Think of it as building your own pension, one that can't run out, no matter how long you live.
            </p>
          </div>
        </div>
      </section>

      {/* What Is an Annuity */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">What Is an Annuity?</h2>
          <div className="gold-divider mb-8" />
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-10">
            An annuity is a contract between you and an insurance company. You make a payment, and in return the company guarantees you regular income payments, starting immediately or at a future date. Unlike savings you can drain, an annuity pays for as long as you live, which is exactly the protection retirees want most.
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl">
            {[
              {
                icon: "💵",
                title: "Fixed Annuities",
                desc: "Guaranteed interest and predictable, stable payments. Principal is protected. The conservative choice for safety and certainty.",
              },
              {
                icon: "📈",
                title: "Indexed Annuities",
                desc: "Upside tied to a market index like the S&P 500, with principal protected from downturns. Growth potential without the market risk.",
              },
              {
                icon: "💸",
                title: "Income Annuities",
                desc: "Convert a lump sum into guaranteed lifetime income now. The simplest way to create a personal pension you can't outlive.",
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

      {/* How It Helps */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Why Annuities Work for Retirement</h2>
          <div className="gold-divider mb-8" />
          <ul className="grid md:grid-cols-2 gap-4 max-w-3xl">
            {[
              "Guaranteed income for life, no matter how long you live",
              "Payments you can't outlive, protecting you from the biggest retirement fear",
              "Tax-deferred growth during accumulation",
              "Joint-life options that keep income flowing to your spouse",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-charcoal/80 text-lg">
                <span className="text-navy mt-0.5 shrink-0 font-bold">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-12 text-center">
            <a href="/contact?product=annuities" className="btn btn-primary text-base">
              Get an Annuity Quote
            </a>
            <p className="text-charcoal/60 text-sm mt-4">
              Not sure how much income you need? We&apos;ll help you figure it out.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Build Income You Can&apos;t Outlive
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8 text-lg">
            Compare fixed, indexed, and income annuities from top-rated carriers and design a retirement that pays you for life.
          </p>
          <a href="/contact?product=annuities" className="btn btn-gold text-base shadow-lg">
            Get My Annuity Quote
          </a>
        </div>
      </section>
    </>
  );
}
