import Link from "next/link";
import type { Metadata } from "next";
import { states } from "@/data/states";

export const metadata: Metadata = {
  alternates: { canonical: "/life-insurance" },
  title: "Life Insurance by State | ApplyForLife",
  description:
    "Compare affordable life insurance rates in every state we serve. Term life, whole life, and final expense coverage from top carriers, free quotes, no obligation.",
};

export default function LifeInsuranceByStatePage() {
  return (
    <>
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm uppercase tracking-wider mb-4">
            Life Insurance by State
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Life Insurance Coverage in Every State We Serve
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Term life, whole life, and final expense coverage from 30+ carriers, with
            licensed professionals who know your state&apos;s coverage inside out.
          </p>
          <a href="/get-a-quote?utm_source=life-insurance-hub&utm_medium=site-link" className="btn btn-primary text-base">
            Get Your Free Quote
          </a>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            Choose Your State
          </h2>
          <div className="gold-divider mb-10 mx-auto" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {states.map((s) => (
              <Link
                key={s.slug}
                href={`/life-insurance/${s.slug}`}
                className="bg-white rounded-xl p-5 border border-gold/20 hover:border-gold hover:shadow-md transition-all text-center"
              >
                <p className="text-navy/40 text-xs uppercase tracking-wider mb-1">{s.abbr}</p>
                <p className="heading-serif text-lg text-navy">Life Insurance in {s.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="container-main max-w-3xl text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            Not Sure Where to Start?
          </h2>
          <div className="gold-divider mb-8 mx-auto" />
          <p className="text-charcoal/70 text-lg leading-relaxed mb-8">
            Comparing life insurance rates is fast, free, and obligation-free. Answer a few
            quick questions and we&apos;ll show you coverage options from top-rated carriers,
            with a licensed professional to guide you through every step.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/get-a-quote?utm_source=life-insurance-hub&utm_medium=site-link" className="btn btn-primary text-base">
              Compare Rates Now
            </a>
            <a
              href="/life-insurance/rates-by-age"
              className="btn btn-secondary text-base"
            >
              See Rates by Age
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
            <Link href="/life-insurance/coverage-amounts" className="text-gold hover:underline">
              Compare Coverage Amounts
            </Link>
            <span className="text-charcoal/30">|</span>
            <Link href="/life-insurance/how-much-do-i-need" className="text-gold hover:underline">
              Use the Coverage Calculator
            </Link>
            <span className="text-charcoal/30">|</span>
            <Link href="/faqs" className="text-gold hover:underline">
              Life Insurance FAQs
            </Link>
            <span className="text-charcoal/30">|</span>
            <Link href="/blog/final-expense-life-insurance-guide" className="text-gold hover:underline">
              Final Expense Insurance Guide
            </Link>
            <span className="text-charcoal/30">|</span>
            <Link href="/blog/life-insurance-no-medical-exam" className="text-gold hover:underline">
              Life Insurance Without a Medical Exam
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
