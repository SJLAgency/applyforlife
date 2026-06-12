import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | SJL Insurance Agency | ApplyForLife",
  description:
    "Meet Seth Legatowicz — 30 years helping families nationwide. Based in Garland, TX. Licensed in 40+ states. Representing 50+ top carriers.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Meet Seth &mdash; Your Nationwide Insurance Expert
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Based in Texas. Licensed in 40+ states. 30 years helping families nationwide.
          </p>
        </div>
      </section>

      {/* The SJL Story */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">The SJL Story</h2>
          <div className="gold-divider mb-8" />
          <div className="prose prose-lg text-charcoal/80 space-y-6">
            <p>
              For 30 years, Seth Legatowicz has been helping families across the country protect what matters most. Based in Garland, TX, SJL Insurance Agency represents over 50 of the nation&apos;s top insurance carriers &mdash; giving clients the buying power of a national company with the personal service of a dedicated agent.
            </p>
            <p>
              Unlike faceless online quote sites, Seth takes the time to understand your unique situation. Whether you&apos;re in Texas, California, Florida, New York, or anywhere in between, you get one-on-one guidance from an agent who actually knows the industry &mdash; not a call center.
            </p>
            <p>
              We don&apos;t believe in one-size-fits-all. Every family is different, and every insurance plan should be too. Whether you need $100K in term coverage or a comprehensive financial plan with life, disability, LTC, and annuities &mdash; we take the time to understand your needs and find the right solution.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">How It Works</h2>
          <div className="gold-divider mx-auto mb-12" />
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { step: "1", title: "Get Your Free Quote", desc: "Online form or quick phone call. Takes 2 minutes." },
              { step: "2", title: "We Compare", desc: "Seth shops 50+ carriers to find your best rates and options." },
              { step: "3", title: "You Choose", desc: "We explain everything in plain English. No pressure, just clarity." },
              { step: "4", title: "We Handle the Rest", desc: "From application to policy delivery, we're with you every step." },
            ].map((item) => (
              <div key={item.step} className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-full bg-sage/10 text-sage flex items-center justify-center text-xl heading-serif shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-navy">{item.title}</h3>
                  <p className="text-charcoal/70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="bg-navy text-white py-16">
        <div className="container-main">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {[
              "30+ years in the industry",
              "Licensed in 40+ states coast to coast",
              "50+ top-rated insurance carriers",
              "Thousands of families served nationwide",
              "Based in Garland, TX — serving clients everywhere",
            ].map((item) => (
              <div key={item} className="flex flex-col items-center">
                <div className="w-8 h-0.5 bg-gold mb-3" />
                <p className="text-white/80 text-sm">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 md:py-24 text-center">
        <div className="container-main">
          <Link href="/contact" className="btn btn-primary text-base">
            Get Your Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}