import type { Metadata } from "next";
import KeyManQuoteForm from "@/components/KeyManQuoteForm";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/key-man-quote" },
  title: "Get a Key Man Life Insurance Quote | ApplyForLife",
  description:
    "Request a key man (key person) life insurance quote for your business. A licensed agent will review your needs and get you the lowest rate from 30+ top carriers. Free, no obligation.",
  robots: { index: false, follow: true },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much key person coverage do I need?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A common rule of thumb is 5-10x the key person's annual compensation. We'll help you run the right calculation for your situation.",
      },
    },
  ],
};

export default function KeyManQuotePage() {
  return (
    <>
      <JsonLd data={faqSchema} />

      {/* Hero */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container-main text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-gold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Key Man (Key Person) Insurance
          </div>
          <h1 className="heading-serif text-3xl md:text-5xl leading-tight mb-6 max-w-3xl mx-auto">
            Get Your Key Man Life Insurance Quote
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Tell us a few details and a licensed agent will get you the lowest rate
            from 30+ top carriers. No obligation, no pressure.
          </p>
        </div>
      </section>

      {/* Quote form */}
      <section className="bg-cream py-16 md:py-20">
        <div className="container-main">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-lg border border-navy/5">
              <h2 className="heading-serif text-2xl text-navy mb-2 text-center">
                Request Your Key Man Quote
              </h2>
              <p className="text-charcoal/60 text-sm text-center mb-8">
                A licensed agent will personally review your situation and get you
                the best rate. Most quotes returned within 1 business day.
              </p>
              <KeyManQuoteForm />
              <p className="text-center text-xs text-charcoal/50 mt-4">
                Prefer to talk now? Call{" "}
                <a href="tel:2142722769" className="text-navy font-semibold hover:text-gold transition-colors">
                  214-272-2769
                </a>{" "}
                or email{" "}
                <a href="mailto:applyforlife@sjlagency.com" className="text-navy font-semibold hover:text-gold transition-colors">
                  applyforlife@sjlagency.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}