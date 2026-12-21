import type { Metadata } from "next";
import Link from "next/link";
import { seniorAges } from "@/data/seniorAges";
import JsonLd from "@/components/JsonLd";
import InlineQuoteForm from "@/components/InlineQuoteForm";

export const metadata: Metadata = {
  alternates: { canonical: "/life-insurance-for-seniors" },
  title: "Life Insurance for Seniors: Rates and Options at 60, 65, 70 and 75 | ApplyForLife",
  description:
    "Verified life insurance rates for seniors by age. What coverage is available at 60, 65, 70 and 75, when 20-year term stops being offered, and when final expense makes more sense. Compare 30+ carriers free.",
};

const HUB_FAQS = [
  {
    q: "At what age does life insurance get too expensive?",
    a: "There is no cliff, but the cost curve steepens sharply after 60. A healthy applicant pays about $58 a month for $250,000 of 10-year term at 60, roughly $100 at 65, $161 at 70, and $333 at 75. Coverage stays available well past 75. What changes is the shape of coverage that makes sense: shorter terms and smaller faces rather than large 20-year policies.",
  },
  {
    q: "Can a 70-year-old get life insurance without a medical exam?",
    a: "Yes. Simplified and accelerated underwriting products are available in this age band, and guaranteed issue final expense coverage requires no health questions at all from age 50 to 80. The trade-off is a higher cost per dollar of coverage, and guaranteed issue policies carry a two-year graded death benefit at the start.",
  },
  {
    q: "Is final expense or term life better for a senior?",
    a: "It depends on what the money is for. Final expense is built for a funeral and final bills, is a small whole life policy that never expires, and uses simplified or guaranteed underwriting. Term is more efficient when the goal is covering a mortgage or a spouse's income for a set number of years. Many seniors use a shorter term policy for the larger obligations and final expense for the burial cost.",
  },
];

export default function SeniorsHubPage() {
  const base = "https://www.applyforlife.com";
  return (
    <>
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm uppercase tracking-wider mb-4">
            Life Insurance for Seniors
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            What Life Insurance Actually Costs at 60, 65, 70 and 75
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Verified monthly premiums, what coverage is still available at each
            age, and the point where final expense coverage becomes the smarter
            answer instead of term.
          </p>
          <a
            href="/get-a-quote?utm_source=seniors-hub&utm_medium=site-link"
            className="btn btn-primary text-base"
          >
            Get My Exact Rate, Free
          </a>
          <p className="text-white/60 text-sm mt-4">
            30+ carriers compared &middot; No obligation &middot; Licensed professionals
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-main max-w-3xl">
          <p className="text-lg text-charcoal/80 leading-relaxed mb-6">
            Shopping for life insurance later in life is a different exercise
            than buying it at 35. The product menu narrows, underwriting gets
            stricter, and a long level term that made sense at 55 stops making
            sense at 70. What does not change is that coverage is still available
            to almost everyone, including applicants who have been declined in
            the past.
          </p>
          <p className="text-lg text-charcoal/80 leading-relaxed">
            The four pages below use real, verified premiums from our quote
            engine rather than national averages, so you can see what the
            lowest-priced carrier is actually quoting at your age before you talk
            to anyone.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-main max-w-5xl">
          <div className="grid gap-6 md:grid-cols-2">
            {seniorAges.map((s) => (
              <Link
                key={s.slug}
                href={`/life-insurance-for-seniors/${s.slug}`}
                className="bg-white rounded-xl p-8 border border-navy/10 shadow-sm hover:shadow-md transition-shadow"
              >
                <p className="text-gold uppercase tracking-wider text-xs font-semibold mb-2">
                  Issue age {s.age}
                </p>
                <h2 className="heading-serif text-2xl text-navy mb-3">{s.h1}</h2>
                <p className="text-charcoal/70 leading-relaxed mb-4">
                  {s.age === 75
                    ? "10 and 15-year terms, plus the verified finding that no carrier offers a 20-year term at this age."
                    : `Verified 10, 15 and 20-year term rates, and what underwriting looks like at ${s.age}.`}
                </p>
                <p className="text-navy font-semibold">
                  $250,000, 10-year term from {s.heroStat} for men
                </p>
                <span className="text-navy/70 text-sm font-medium mt-3 inline-block">
                  See the full rate table
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-8">
            Three Things That Change as You Age
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="heading-serif text-xl text-navy mb-2">
                Long terms disappear
              </h3>
              <p className="text-charcoal/80 leading-relaxed">
                A 20-year level term is available at 60, 65 and 70, but at 75 no
                carrier we can quote offers it. The practical horizon late in life
                is a 10 or 15-year term, which is usually enough to cover a
                mortgage or a spouse&apos;s transition.
              </p>
            </div>
            <div>
              <h3 className="heading-serif text-xl text-navy mb-2">
                The face amount should shrink with the need
              </h3>
              <p className="text-charcoal/80 leading-relaxed">
                At 35, coverage replaces decades of income. At 70, the realistic
                exposures are a funeral, final bills, a remaining mortgage
                balance, and debt that would otherwise land on family. That is
                usually $10,000 to $250,000 rather than $500,000, and right-sizing
                the face amount matters more than shopping the carrier.
              </p>
            </div>
            <div>
              <h3 className="heading-serif text-xl text-navy mb-2">
                Final expense stops being a compromise
              </h3>
              <p className="text-charcoal/80 leading-relaxed">
                Guaranteed issue final expense coverage accepts every applicant
                from 50 to 80 regardless of health, with no medical exam and no
                health questions. For a burial-only need it is often the better
                product, not the consolation prize, because the premium is locked
                for life and the coverage never expires.{" "}
                <Link
                  href="/blog/final-expense-life-insurance-guide"
                  className="underline text-navy/80 font-medium"
                >
                  See published final expense rates
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-main max-w-3xl">
          <InlineQuoteForm
            product="life"
            heading="Get your own numbers"
            subheading="Send three details and a licensed agent will run your age and health profile across the carriers that compete for it."
            utmSource="seniors-hub"
          />
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-10">
            Common Questions
          </h2>
          <div className="space-y-8">
            {HUB_FAQS.map((f) => (
              <div key={f.q}>
                <h3 className="heading-serif text-xl text-navy mb-2">{f.q}</h3>
                <p className="text-charcoal/80 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HUB_FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: base },
            {
              "@type": "ListItem",
              position: 2,
              name: "Life Insurance for Seniors",
              item: `${base}/life-insurance-for-seniors`,
            },
          ],
        }}
      />
    </>
  );
}