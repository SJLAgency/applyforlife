import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About ApplyForLife | Nationwide Insurance Marketplace",
  description:
    "ApplyForLife is a nationwide insurance marketplace, compare rates from 30+ top carriers. Our licensed team serves families and businesses across 40+ states.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Insurance Should Be Simple.{" "}
            <span className="text-gold">We Built a Company to Prove It.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Compare 30+ carriers. Talk to a real licensed professional. Get covered in days, not weeks.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Our Story</h2>
          <div className="gold-divider mb-8" />
          <div className="prose prose-lg text-charcoal/80 space-y-6">
            <p>
              ApplyForLife started with a simple idea: shopping for life insurance shouldn&apos;t feel like a second job. 
              Too many websites make you fill out forms, wait for calls, and wonder if anyone&apos;s actually on your side. 
              We wanted something better, a national marketplace that combines the reach of dozens of top-rated carriers 
              with the human judgment of experienced insurance professionals.
            </p>
            <p>
              Today, ApplyForLife serves customers in over 40 states. Our team brings more than 30 years of combined 
              industry experience, and we&apos;ve built relationships with 30+ of the country&apos;s most trusted life insurance 
              carriers. Whether you&apos;re protecting your family or your business, we help you find the right fit, not 
              the one with the biggest marketing budget.
            </p>
            <p>
              We don&apos;t believe in one-size-fits-all. Every family is different, and every insurance plan should be too. 
              Whether you need $100K in term coverage or a comprehensive financial plan with life, disability, LTC, and 
              annuities, we take the time to understand your needs and find the right solution.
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
              { step: "1", title: "Tell Us What Matters", desc: "Answer a few questions about your coverage needs, budget, and timeline. No pressure, no pitch." },
              { step: "2", title: "We Compare the Market", desc: "Our team shops 30+ carriers side by side, term, whole, universal, and business life, to find options that actually fit." },
              { step: "3", title: "You Pick the Right Plan", desc: "We walk you through the top contenders, explain the trade-offs, and let you decide. No hidden fees, no upsells." },
              { step: "4", title: "Coverage, Delivered", desc: "We handle the paperwork, coordinate the underwriting, and stay with you until your policy is in force." },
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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              "30+ Top Carriers",
              "40+ States Licensed",
              "30+ Years Combined Experience",
              "5,000+ Families Served",
            ].map((item) => (
              <div key={item} className="flex flex-col items-center">
                <div className="w-8 h-0.5 bg-gold mb-3" />
                <p className="text-white/80 text-sm font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20 md:py-24 text-center">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            Ready to Compare? It Takes 10 Minutes.
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto mb-8">
            No obligation. No spam. Just a real conversation with a licensed pro who actually knows the market.
          </p>
          <a href="/get-a-quote?utm_source=about&utm_medium=site-link" className="btn btn-primary text-base">
            Compare Plans Now
          </a>
          <p className="text-xs text-charcoal/50 mt-8">
            Powered by SJL Insurance Agency
          </p>
        </div>
      </section>
    </>
  );
}
