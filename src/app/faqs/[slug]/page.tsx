import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { faqs, getFaq } from "@/data/faqs";
import JsonLd from "@/components/JsonLd";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return faqs.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const f = getFaq(slug);
  if (!f) return {};
  return {
    alternates: { canonical: `/faqs/${slug}` },
    title: f.metaTitle,
    description: f.metaDescription,
  };
}

export default async function FaqPage({ params }: Props) {
  const { slug } = await params;
  const f = getFaq(slug);
  if (!f) notFound();

  const schemaQa = [
    { name: f.question, text: f.shortAnswer },
    ...f.followUps,
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm uppercase tracking-wider mb-4">
            Life Insurance FAQ
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl leading-tight mb-6 max-w-4xl mx-auto">
            {f.question}
          </h1>
          <a
            href="/get-a-quote?utm_source=faq&utm_medium=site-link"
            className="btn btn-primary text-base"
          >
            Get My Free Quote
          </a>
          <p className="text-white/60 text-sm mt-4">
            30+ carriers compared &middot; No obligation &middot; Licensed professionals
          </p>
        </div>
      </section>

      {/* Direct answer box */}
      <section className="bg-cream py-10">
        <div className="container-main max-w-3xl">
          <div className="bg-white rounded-xl p-6 md:p-8 border border-gold/30 shadow-sm">
            <p className="text-gold uppercase tracking-wider text-xs font-semibold mb-3">
              The short answer
            </p>
            <p className="text-lg md:text-xl text-navy leading-relaxed">
              {f.shortAnswer}
            </p>
          </div>
        </div>
      </section>

      {/* Supporting detail */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-main max-w-3xl">
          <div className="space-y-10">
            {f.sections.map((s) => (
              <div key={s.heading}>
                <h2 className="heading-serif text-2xl md:text-3xl text-navy mb-4">
                  {s.heading}
                </h2>
                <div className="space-y-4">
                  {s.body.map((p, i) => (
                    <p key={i} className="text-charcoal/75 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="gold-divider my-10" />

          {/* Follow-up FAQs */}
          <h2 className="heading-serif text-2xl md:text-3xl text-navy mb-6">
            Related questions
          </h2>
          <div className="space-y-6">
            {f.followUps.map((q) => (
              <div key={q.name}>
                <h4 className="heading-serif text-lg text-navy mb-1">{q.name}</h4>
                <p className="text-charcoal/75 leading-relaxed">{q.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <section className="bg-cream py-16">
        <div className="container-main">
          <h3 className="heading-serif text-2xl text-navy mb-6 text-center">
            Explore more answers
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {f.related.map((r) => (
              <a
                key={r.href}
                href={r.href}
                className="text-sm px-4 py-2 rounded-full border bg-white text-navy border-gold/30 hover:bg-gold/10"
              >
                {r.label}
              </a>
            ))}
            <a
              href="/faqs"
              className="text-sm px-4 py-2 rounded-full border bg-white text-navy border-gold/30 hover:bg-gold/10"
            >
              All FAQs
            </a>
            <a
              href="/life-insurance"
              className="text-sm px-4 py-2 rounded-full border bg-navy text-gold border-navy hover:bg-navy/90"
            >
              Life insurance by state
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-16">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Get Your Exact Rate in Minutes
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Compare quotes from 30+ top-rated carriers. Free, no obligation, and no
            medical exam needed for most plans.
          </p>
          <a
            href="/get-a-quote?utm_source=faq&utm_medium=site-link"
            className="btn btn-primary text-base"
          >
            Compare My Rates Now
          </a>
        </div>
      </section>

      {/* Structured data: FAQ + breadcrumbs */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.applyforlife.com/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Life Insurance FAQs",
                  item: "https://www.applyforlife.com/faqs",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: f.question,
                  item: `https://www.applyforlife.com/faqs/${slug}`,
                },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: schemaQa.map((qa) => ({
                "@type": "Question",
                name: qa.name,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: qa.text,
                },
              })),
            },
          ],
        }}
      />
    </>
  );
}
