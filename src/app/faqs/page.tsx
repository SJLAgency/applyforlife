import Link from "next/link";
import type { Metadata } from "next";
import { faqs, faqCategories } from "@/data/faqs";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/faqs" },
  title: "Life Insurance FAQs: Direct Answers | ApplyForLife",
  description:
    "Straight answers to the most common life insurance questions: cost, how much you need, term vs whole, no medical exam, payouts, taxes, and coverage for seniors and health conditions.",
};

export default function FaqsHubPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-24">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm uppercase tracking-wider mb-4">
            Life Insurance FAQs
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Direct Answers to Your Life Insurance Questions
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Clear, plain-English answers on cost, coverage, health, and payouts. Backed
            by licensed professionals comparing 30+ carriers.
          </p>
          <a href="/get-a-quote?utm_source=faqs&utm_medium=site-link" className="btn btn-primary text-base">
            Get My Free Quote
          </a>
        </div>
      </section>

      {/* FAQ categories */}
      {faqCategories.map((cat) => {
        const items = faqs.filter((f) => f.category === cat.name);
        if (items.length === 0) return null;
        return (
          <section
            key={cat.name}
            className={cat.name === "Cost" ? "bg-white py-16 md:py-20" : "bg-cream py-16 md:py-20"}
          >
            <div className="container-main max-w-4xl">
              <p className="text-gold uppercase tracking-wider text-xs font-semibold mb-1">
                {cat.name}
              </p>
              <h2 className="heading-serif text-2xl md:text-3xl text-navy mb-2">
                {cat.name === "Cost"
                  ? "Cost, need, and timing"
                  : cat.name === "Types"
                  ? "Term vs whole life"
                  : cat.name === "Approval"
                  ? "Getting covered"
                  : cat.name === "Payouts"
                  ? "Payouts, taxes, and beneficiaries"
                  : "Coverage for seniors"}
              </h2>
              <p className="text-charcoal/60 mb-6 max-w-2xl">{cat.blurb}</p>
              <div className="grid md:grid-cols-2 gap-4">
                {items.map((f) => (
                  <Link
                    key={f.slug}
                    href={`/faqs/${f.slug}`}
                    className="bg-white rounded-xl p-5 border border-gold/20 hover:border-gold/50 hover:shadow-md transition-all"
                  >
                    <h3 className="heading-serif text-lg text-navy leading-snug">
                      {f.question}
                    </h3>
                    <p className="text-charcoal/60 text-sm mt-2 leading-relaxed">
                      {f.shortAnswer.length > 110
                        ? f.shortAnswer.slice(0, 110) + "…"
                        : f.shortAnswer}
                    </p>
                    <span className="inline-block mt-3 text-gold text-sm font-semibold">
                      Read answer →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="bg-navy text-white py-16">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Have a Question Not Answered Here?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            A licensed professional can help with your exact situation. Get a free,
            no-obligation quote from 30+ carriers in minutes.
          </p>
          <a href="/get-a-quote?utm_source=faqs&utm_medium=site-link" className="btn btn-primary text-base">
            Talk to a Licensed Agent
          </a>
        </div>
      </section>

      {/* Structured data: ItemList of all FAQ pages */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: faqs.map((f, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: f.question,
            url: `https://www.applyforlife.com/faqs/${f.slug}`,
          })),
        }}
      />
    </>
  );
}
