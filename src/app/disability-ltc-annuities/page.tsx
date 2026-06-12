import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disability, LTC & Annuities | ApplyForLife",
  description:
    "Disability income insurance, long term care insurance, and annuities from SJL Insurance Agency. Protect your income, health, and retirement.",
};

export default function DisabilityLtcAnnuitiesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Beyond Life Insurance &mdash; Complete Financial Protection
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Disability Income &bull; Long Term Care &bull; Annuities
          </p>
        </div>
      </section>

      {/* Disability Income */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <div className="max-w-4xl">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Disability Income Insurance</h2>
            <div className="gold-divider mb-8" />
            <p className="text-charcoal/80 text-lg leading-relaxed mb-8">
              Your ability to earn an income is your most valuable asset. Disability income insurance replaces a portion of your income if you&apos;re unable to work due to illness or injury. We represent top carriers for both individual and group disability policies.
            </p>
            <Link href="/contact" className="btn btn-primary text-base">
              Protect Your Income
            </Link>
          </div>
        </div>
      </section>

      {/* Long Term Care */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <div className="max-w-4xl">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Long Term Care Insurance</h2>
            <div className="gold-divider mb-8" />
            <p className="text-charcoal/80 text-lg leading-relaxed mb-8">
              The cost of long term care can deplete a lifetime of savings in months. LTC insurance helps cover the cost of nursing homes, assisted living, and in-home care across the country. We&apos;ll help you find a policy that fits your budget and protects your retirement.
            </p>
            <Link href="/contact" className="btn btn-gold text-base">
              Explore LTC Options
            </Link>
          </div>
        </div>
      </section>

      {/* Annuities */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <div className="max-w-4xl">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Annuities</h2>
            <div className="gold-divider mb-8" />
            <p className="text-charcoal/80 text-lg leading-relaxed mb-8">
              Want guaranteed retirement income you can&apos;t outlive? Annuities provide steady, predictable payments for life. We offer fixed, indexed, and variable annuities from top-rated carriers &mdash; designed to help you retire with confidence.
            </p>
            <Link href="/contact" className="btn btn-outline text-base">
              Compare Annuity Rates
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}