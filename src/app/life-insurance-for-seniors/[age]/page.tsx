import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { seniorAges, getSeniorAge, RATE_SOURCE_LABEL } from "@/data/seniorAges";
import JsonLd from "@/components/JsonLd";
import InlineQuoteForm from "@/components/InlineQuoteForm";

interface Props {
  params: Promise<{ age: string }>;
}

export function generateStaticParams() {
  return seniorAges.map((s) => ({ age: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { age } = await params;
  const s = getSeniorAge(age);
  if (!s) return {};
  return {
    alternates: { canonical: `/life-insurance-for-seniors/${s.slug}` },
    title: s.metaTitle,
    description: s.metaDescription,
  };
}

const fmt = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const TERMS: Array<10 | 15 | 20> = [20, 15, 10];

export default async function SeniorAgePage({ params }: Props) {
  const { age } = await params;
  const s = getSeniorAge(age);
  if (!s) notFound();

  const base = "https://www.applyforlife.com";
  const availableTerms = TERMS.filter((t) => s.rates.some((r) => r.term === t));
  const missingTerms = TERMS.filter((t) => !availableTerms.includes(t));

  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm uppercase tracking-wider mb-4">
            Life Insurance for Seniors
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            {s.h1}
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            A healthy applicant at {s.age} can cover $250,000 with a 10-year term
            from around{" "}
            <span className="text-gold font-semibold">{s.heroStat}</span>. Here is
            what is actually available at {s.age}, and what it costs.
          </p>
          <a
            href={`/get-a-quote?utm_source=seniors-${s.slug}&utm_medium=site-link`}
            className="btn btn-primary text-base"
          >
            Get My Exact Rate, Free
          </a>
          <p className="text-white/60 text-sm mt-4">
            30+ carriers compared &middot; No obligation &middot; Licensed professionals
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-main max-w-3xl">
          {s.intro.map((p, i) => (
            <p key={i} className="text-lg text-charcoal/80 leading-relaxed mb-6">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Verified rate tables */}
      <section className="bg-cream py-16 md:py-20">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            Verified Life Insurance Rates at {s.age}
          </h2>
          <p className="text-charcoal/70 text-center max-w-3xl mx-auto mb-10">
            Monthly premiums for <strong>level term coverage</strong>, Preferred
            Plus (the best health class), non-smoker. Your exact rate depends on
            your health history, the carrier, and the amount you choose. This is
            what the lowest-priced carrier actually quotes.
          </p>

          {availableTerms.map((t) => {
            const rows = s.rates.filter((r) => r.term === t);
            return (
              <div key={t} className="mb-10">
                <h3 className="heading-serif text-xl md:text-2xl text-navy mb-4">
                  {t}-Year Level Term at {s.age}
                </h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse bg-white">
                    <thead>
                      <tr className="bg-navy text-white">
                        <th className="py-3 px-4 heading-serif">Coverage</th>
                        <th className="py-3 px-4 heading-serif">Male</th>
                        <th className="py-3 px-4 heading-serif">Female</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((r) => (
                        <tr key={`${t}-${r.face}`} className="border-b border-navy/10">
                          <td className="py-3 px-4 font-semibold text-navy">
                            ${r.face.toLocaleString("en-US")}
                          </td>
                          <td className="py-3 px-4 text-charcoal/80">{fmt(r.male)}</td>
                          <td className="py-3 px-4 text-charcoal/80">{fmt(r.female)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}

          <p className="text-charcoal/60 text-sm leading-relaxed">
            {RATE_SOURCE_LABEL} Level term pricing is the same in most states for
            this product set, with a few exceptions such as New York and Montana.
          </p>

          {missingTerms.map((t) => (
            <div
              key={t}
              className="mt-8 bg-white rounded-xl p-6 border border-gold/30 shadow-sm"
            >
              <p className="text-gold uppercase tracking-wider text-xs font-semibold mb-2">
                What is not available at {s.age}
              </p>
              <p className="text-charcoal/80 leading-relaxed">
                <strong>{t}-year level term returns no carriers at issue age {s.age}.</strong>{" "}
                A {t}-year term starting at {s.age} would run to age {s.age + t},
                and carriers do not offer that duration at this issue age. The
                practical horizon is a 10 or 15-year term, or final expense
                coverage if the need is a funeral and final bills.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Availability + guidance */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-8">
            What Is Available at {s.age}
          </h2>
          <div className="space-y-5 mb-14">
            {s.availability.map((p, i) => (
              <p key={i} className="text-lg text-charcoal/80 leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-8">
            How to Approach Coverage at {s.age}
          </h2>
          <div className="space-y-5">
            {s.guidance.map((p, i) => (
              <p key={i} className="text-lg text-charcoal/80 leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 bg-cream rounded-xl p-6 md:p-8 border border-navy/10">
            <h3 className="heading-serif text-xl text-navy mb-3">
              Related coverage worth comparing
            </h3>
            <ul className="space-y-3 text-charcoal/80">
              <li>
                <Link
                  href="/blog/final-expense-life-insurance-guide"
                  className="underline text-navy/80 font-medium"
                >
                  What final expense insurance costs
                </Link>{" "}
                &middot; published rates for guaranteed issue whole life, ages 50 to 80
              </li>
              <li>
                <Link
                  href="/no-exam-life-insurance"
                  className="underline text-navy/80 font-medium"
                >
                  Life insurance without a medical exam
                </Link>{" "}
                &middot; simplified and accelerated underwriting options
              </li>
              <li>
                <Link
                  href="/life-insurance/rates-by-age"
                  className="underline text-navy/80 font-medium"
                >
                  Rates by age from 25 to 65
                </Link>{" "}
                &middot; see what coverage costs at every age
              </li>
              <li>
                <Link
                  href="/life-insurance/coverage-amounts"
                  className="underline text-navy/80 font-medium"
                >
                  How much coverage you actually need
                </Link>{" "}
                &middot; match the face amount to the obligation
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Inline capture */}
      <section className="bg-cream py-16 md:py-20">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            See Your Own Numbers at {s.age}
          </h2>
          <p className="text-charcoal/70 text-center mb-8">
            Tell us the basics and we will run your profile across the carriers
            that actually compete at {s.age}. No obligation, no pressure.
          </p>
          <InlineQuoteForm
            product="life"
            heading={`See your ${s.age} rates`}
            subheading={`The tables above are best-case pricing. Send three details and a licensed agent will run your real numbers at ${s.age} across 30+ carriers.`}
            utmSource={`seniors-${s.slug}`}
          />
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-10">
            Questions About Life Insurance at {s.age}
          </h2>
          <div className="space-y-8">
            {s.faqs.map((f) => (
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
          mainEntity: s.faqs.map((f) => ({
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
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: base,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Life Insurance for Seniors",
              item: `${base}/life-insurance-for-seniors`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: s.h1,
              item: `${base}/life-insurance-for-seniors/${s.slug}`,
            },
          ],
        }}
      />
    </>
  );
}