import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { states, getState } from "@/data/states";
import JsonLd from "@/components/JsonLd";
import StateRateGrid from "@/components/StateRateGrid";
import InlineQuoteForm from "@/components/InlineQuoteForm";

// Cross-links to FAQ hub pages, placed on every state page to build
// internal authority and drive indexing of the FAQ cluster.
const stateFaqLinks = [
  { href: "/faqs/how-much-does-life-insurance-cost", label: "How much does life insurance cost?" },
  { href: "/faqs/how-much-life-insurance-do-i-need", label: "How much life insurance do I need?" },
  { href: "/faqs/can-i-get-life-insurance-without-a-medical-exam", label: "Can I get life insurance without a medical exam?" },
  { href: "/faqs/can-i-get-life-insurance-with-health-issues", label: "Can I get life insurance with health issues?" },
];

interface Props {
  params: Promise<{ state: string }>;
}

export function generateStaticParams() {
  return states.map((s) => ({ state: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const s = getState(state);
  if (!s) return {};
  return {
    alternates: { canonical: `/life-insurance/${state}` },
    title: `Life Insurance in ${s.name} (${new Date().getFullYear()}) | Compare Rates | ApplyForLife`,
    description: `Compare affordable life insurance rates in ${s.name}. Term, whole, and final expense coverage from top carriers. Licensed professionals serving ${s.name} families, get your free quote today.`,
  };
}

export default async function StatePage({ params }: Props) {
  const { state } = await params;
  const s = getState(state);
  if (!s) notFound();

  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm uppercase tracking-wider mb-4">
            Life Insurance in {s.name}
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Life Insurance in {s.name}: Affordable Coverage for {s.name} Families
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            {s.blurb}
          </p>
          <a href={`/get-a-quote?utm_source=life-insurance-${s.slug}&utm_medium=site-link`} className="btn btn-primary text-base">
            Get Your Free {s.name} Quote
          </a>
          <p className="text-white/60 text-sm mt-4">
            No obligation &middot; 30+ carriers compared &middot; Licensed in {s.name}
          </p>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="bg-white py-14">
        <div className="container-main">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto text-center">
            <div className="bg-cream rounded-xl p-6 border border-gold/20">
              <p className="heading-serif text-3xl text-navy mb-1">{s.population}</p>
              <p className="text-charcoal/60 text-sm">{s.name} residents</p>
            </div>
            <div className="bg-cream rounded-xl p-6 border border-gold/20">
              <p className="heading-serif text-3xl text-navy mb-1">${s.mortgage}</p>
              <p className="text-charcoal/60 text-sm">Average mortgage balance</p>
            </div>
            <div className="bg-cream rounded-xl p-6 border border-gold/20">
              <p className="heading-serif text-3xl text-navy mb-1">30+</p>
              <p className="text-charcoal/60 text-sm">Carriers compared</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why {state} */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            Why {s.name} Families Choose Life Insurance
          </h2>
          <div className="gold-divider mb-8" />
          <p className="text-charcoal/80 text-lg leading-relaxed max-w-4xl mb-10">
            {s.blurb} With an average mortgage of {s.mortgage} and a median household
            income of {s.medianIncome}, {s.name} families have real financial weight
            on their shoulders. Life insurance is the affordable way to make sure that
            weight never falls on the people you love.
          </p>

          <h3 className="heading-serif text-2xl md:text-3xl text-navy mb-6">
            Popular Coverage in {s.name}
          </h3>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl">
            <div className="bg-white rounded-xl p-6 border border-gold/20">
              <p className="text-2xl mb-2">🛡️</p>
              <h4 className="heading-serif text-xl text-navy mb-2">Term Life</h4>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                Lock in low rates for 10, 20, or 30 years. The most affordable way to
                protect a mortgage, income, and growing family.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gold/20">
              <p className="text-2xl mb-2">💎</p>
              <h4 className="heading-serif text-xl text-navy mb-2">Whole Life</h4>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                Lifetime coverage with cash value that grows. Estate planning and
                guaranteed protection for the long haul.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 border border-gold/20">
              <p className="text-2xl mb-2">🕊️</p>
              <h4 className="heading-serif text-xl text-navy mb-2">Final Expense</h4>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                Affordable whole life designed to cover funeral and final bills,
                especially popular with {s.name} seniors planning ahead.{" "}
                <Link
                  href="/blog/final-expense-life-insurance-guide"
                  className="underline text-navy/70 font-medium"
                >
                  See what final expense costs
                </Link>{" "}
                and{" "}
                <Link
                  href="/life-insurance-for-seniors"
                  className="underline text-navy/70 font-medium"
                >
                  comparison shop senior coverage
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rate Grid (verified CompuLife figures) */}
      <StateRateGrid stateName={s.name} />

      {/* Inline capture. GA4 shows assistant-referred visitors (the AI Assistant
          channel, chatgpt.com) landing on state pages, and this template had no
          form at all, only a link to /get-a-quote. Copy stays brand-neutral
          because this page lives in the faceless ApplyForLife lane. */}
      <section className="bg-white py-16">
        <div className="container-main max-w-2xl">
          <InlineQuoteForm
            product="life"
            heading={`Get your ${s.name} rate`}
            subheading="Level term pricing does not change by city, but underwriting does. Send three details and a licensed agent will shop 30+ carriers for your best rate."
            utmSource={`life-insurance-${s.slug}`}
          />
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            Getting Covered in {s.name} Is Simple
          </h2>
          <div className="gold-divider mb-10" />
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl">
            {[
              { n: "1", t: "Compare Rates", d: "Answer a few quick questions, no medical exam needed for most plans." },
              { n: "2", t: "Pick Your Policy", d: "Choose term, whole, or final expense coverage that fits your budget." },
              { n: "3", t: "Get Covered", d: "Most {name} applicants are approved in days, not weeks.".replace("{name}", s.name) },
            ].map((step) => (
              <div key={step.n} className="text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-navy text-gold flex items-center justify-center heading-serif text-xl mb-4">
                  {step.n}
                </div>
                <h4 className="heading-serif text-xl text-navy mb-2">{step.t}</h4>
                <p className="text-charcoal/70 text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            Life Insurance in {s.name}: FAQs
          </h2>
          <div className="gold-divider mb-10 mx-auto" />
          <div className="space-y-6">
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                How much does life insurance cost in {s.name}?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                A healthy 35-year-old can get $500,000 of term coverage for around $20/month.
                Costs depend on age, health, coverage amount, and term length, getting your
                exact quote is free and takes minutes.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                Do I need a medical exam for life insurance in {s.name}?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                No. Many plans in {s.name} offer no-medical-exam approval based on a simple
                health questionnaire. You can be covered in days.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                What types of life insurance are available in {s.name}?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                Term life, whole life, universal life, and final expense, all available from
                top-rated carriers we compare for you at no charge.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                How do I choose the right coverage amount in {s.name}?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                A good rule of thumb is 10-12x your annual income, plus enough to cover your
                mortgage and outstanding debts. Our licensed professionals help you get the
                number exactly right, free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-16">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Ready to Protect Your {s.name} Family?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Compare rates from 30+ carriers in minutes. Free quotes, no obligation, and
            licensed professionals who know {s.name} coverage inside out.
          </p>
          <a href={`/get-a-quote?utm_source=life-insurance-${s.slug}&utm_medium=site-link`} className="btn btn-primary text-base">
            Get Your Free {s.name} Quote
          </a>
        </div>
      </section>

      {/* Texas only cross-link: the geo property in the ApplyForLife lane.
          Contextual inbound link so Google discovers the newer domain. */}
      {s.slug === "texas" && (
        <section className="bg-cream py-16">
          <div className="container-main max-w-3xl text-center">
            <h2 className="heading-serif text-2xl md:text-3xl text-navy mb-4">
              Want Texas Rates by City?
            </h2>
            <div className="gold-divider mx-auto mb-6" />
            <p className="text-charcoal/75 leading-relaxed mb-6">
              We also publish a Texas focused guide with coverage notes and verified
              rate examples for Houston, Dallas, San Antonio, Austin, Fort Worth and
              other metros.
            </p>
            <a
              href="https://termlifeinsurancetexas.com/?utm_source=applyforlife&utm_medium=internal-link&utm_campaign=texas-state-page"
              className="btn btn-primary text-base"
            >
              See the Texas Term Life Guide
            </a>
          </div>
        </section>
      )}

      {/* Common life insurance questions (cross-links to FAQ hub) */}
      <section className="bg-white py-16">
        <div className="container-main">
          <h3 className="heading-serif text-2xl text-navy mb-6 text-center">
            Common Life Insurance Questions
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {stateFaqLinks.map((f) => (
              <Link
                key={f.href}
                href={f.href}
                className="text-sm px-4 py-2 rounded-full border bg-cream text-navy border-gold/30 hover:bg-gold/10 transition-colors"
              >
                {f.label}
              </Link>
            ))}
            <Link
              href="/faqs"
              className="text-sm px-4 py-2 rounded-full border bg-navy text-gold border-navy hover:bg-navy/90 transition-colors"
            >
              All FAQs
            </Link>
          </div>
        </div>
      </section>

      {/* Other states */}
      <section className="bg-cream py-16">
        <div className="container-main">
          <h3 className="heading-serif text-2xl text-navy mb-6 text-center">
            Life Insurance by State
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {states.map((other) => (
              <Link
                key={other.slug}
                href={`/life-insurance/${other.slug}`}
                className={`text-sm px-4 py-2 rounded-full border transition-colors ${
                  other.slug === s.slug
                    ? "bg-navy text-gold border-navy"
                    : "bg-white text-navy border-gold/30 hover:bg-gold/10"
                }`}
              >
                {other.name}
              </Link>
            ))}
          </div>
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
                  name: "Life Insurance",
                  item: "https://www.applyforlife.com/life-insurance",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: `Life Insurance in ${s.name}`,
                  item: `https://www.applyforlife.com/life-insurance/${s.slug}`,
                },
              ],
            },
            {
              "@type": "FAQPage",
              mainEntity: [
                {
                  "@type": "Question",
                  name: `How much does life insurance cost in ${s.name}?`,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: `A healthy 35-year-old can get $500,000 of term coverage for around $20/month. Costs depend on age, health, coverage amount, and term length; getting your exact quote is free and takes minutes.`,
                  },
                },
                {
                  "@type": "Question",
                  name: `Do I need a medical exam for life insurance in ${s.name}?`,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: `No. Many plans in ${s.name} offer no-medical-exam approval based on a simple health questionnaire. You can be covered in days.`,
                  },
                },
                {
                  "@type": "Question",
                  name: `What types of life insurance are available in ${s.name}?`,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: `Term life, whole life, universal life, and final expense, all available from top-rated carriers we compare for you at no charge.`,
                  },
                },
                {
                  "@type": "Question",
                  name: `How do I choose the right coverage amount in ${s.name}?`,
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: `A good rule of thumb is 10-12x your annual income, plus enough to cover your mortgage and outstanding debts. Our licensed professionals help you get the number exactly right, free.`,
                  },
                },
              ],
            },
          ],
        }}
      />
    </>
  );
}
