import type { Metadata } from "next";
import {
  term500kByAge,
  termByRiskClass,
  termByLength,
  rateFactors,
} from "@/data/rates";
import JsonLd from "@/components/JsonLd";
import InlineQuoteForm from "@/components/InlineQuoteForm";

export const metadata: Metadata = {
  alternates: { canonical: "/life-insurance/rates-by-age" },
  title: "Life Insurance Rates by Age (2026) | Monthly Cost Charts | ApplyForLife",
  description:
    "Verified life insurance rates by age, monthly costs for $500K term coverage at ages 25-65, how health class changes your rate, and what affects your premium. Compare free quotes from 30+ carriers.",
};

const fmt = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default function RatesByAgePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm uppercase tracking-wider mb-4">
            Life Insurance Rates by Age
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            How Much Does Life Insurance Cost at Your Age?
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Verified rates for $500,000 of term coverage, a healthy 30-year-old can get
            covered for around <span className="text-gold font-semibold">$18/month</span>.
            Rates rise as you age, so locking in early pays off.
          </p>
          <a href="/get-a-quote?utm_source=rates-by-age&utm_medium=site-link" className="btn btn-primary text-base">
            Get My Exact Rate, Free
          </a>
          <p className="text-white/60 text-sm mt-4">
            30+ carriers compared &middot; No medical exam needed for most plans
          </p>
        </div>
      </section>

      {/* Main rate table */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            Term Life Insurance Rates by Age
          </h2>
          <p className="text-charcoal/70 text-lg text-center max-w-3xl mx-auto mb-10">
            Verified monthly premiums for a <strong>$500,000, 20-year term policy</strong>,
            Preferred Plus (best health class), non-smoker. Your exact quote depends on your
            health history, carrier, and coverage amount.
          </p>
          <div className="overflow-x-auto max-w-3xl mx-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="py-3 px-4 heading-serif">Age</th>
                  <th className="py-3 px-4 heading-serif">Male</th>
                  <th className="py-3 px-4 heading-serif">Female</th>
                  <th className="py-3 px-4 heading-serif">Age</th>
                  <th className="py-3 px-4 heading-serif">Male</th>
                  <th className="py-3 px-4 heading-serif">Female</th>
                </tr>
              </thead>
              <tbody>
                {(() => {
                  const left = term500kByAge.slice(0, 5);
                  const right = term500kByAge.slice(5);
                  const rows = Math.max(left.length, right.length);
                  const cells: React.ReactNode[] = [];
                  for (let i = 0; i < rows; i++) {
                    const l = left[i];
                    const r = right[i];
                    cells.push(
                      <tr key={i} className={i % 2 === 0 ? "bg-cream/60" : "bg-white"}>
                        <td className="py-3 px-4 font-semibold text-navy">{l.age}</td>
                        <td className="py-3 px-4 text-charcoal/80">{fmt(l.male)}/mo</td>
                        <td className="py-3 px-4 text-charcoal/80">{fmt(l.female)}/mo</td>
                        {r ? (
                          <>
                            <td className="py-3 px-4 font-semibold text-navy">{r.age}</td>
                            <td className="py-3 px-4 text-charcoal/80">{fmt(r.male)}/mo</td>
                            <td className="py-3 px-4 text-charcoal/80">{fmt(r.female)}/mo</td>
                          </>
                        ) : (
                          <>
                            <td className="py-3 px-4" />
                            <td className="py-3 px-4" />
                            <td className="py-3 px-4" />
                          </>
                        )}
                      </tr>
                    );
                  }
                  return cells;
                })()}
              </tbody>
            </table>
          </div>
          <p className="text-charcoal/50 text-xs text-center mt-4 max-w-3xl mx-auto">
            Verified via CompuLife rate engine, Aug 2026, best-ranked carrier per age,
            Texas rates. Rates vary by carrier, health class, and state. Get a personalized
            quote for your exact rate.
          </p>

          {/* Inline capture. GA4 shows assistant-referred visitors (the AI
              Assistant channel, chatgpt.com) landing on this page, and it had no
              form at all, only a link to /get-a-quote. */}
          <div className="max-w-2xl mx-auto mt-14">
            <InlineQuoteForm
              product="life"
              heading="Get your exact rate"
              subheading="The table above is an average. Send three details and a licensed agent will run your real numbers from 30+ carriers."
              utmSource="rates-by-age"
            />
          </div>
        </div>
      </section>

      {/* Cost by health class */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            How Health Class Changes Your Rate
          </h2>
          <p className="text-charcoal/70 text-lg text-center max-w-3xl mx-auto mb-10">
            Verified monthly premiums for <strong>$500,000 of 20-year term coverage</strong>{" "}
            across health ratings. Improving your health can literally save you thousands
            over the life of the policy.
          </p>
          {(["M", "F"] as const).map((sex) => (
            <div key={sex} className="max-w-3xl mx-auto mb-10">
              <h3 className="heading-serif text-xl md:text-2xl text-navy mb-4">
                {sex === "M" ? "Male" : "Female"}, monthly premium by health class
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-navy text-white">
                      <th className="py-3 px-4 heading-serif">Age</th>
                      <th className="py-3 px-4 heading-serif">Preferred Plus</th>
                      <th className="py-3 px-4 heading-serif">Preferred</th>
                      <th className="py-3 px-4 heading-serif">Regular</th>
                    </tr>
                  </thead>
                  <tbody>
                    {termByRiskClass
                      .filter((r) => r.sex === sex)
                      .map((r, i) => (
                        <tr key={`${sex}-${r.age}`} className={i % 2 === 0 ? "bg-white" : "bg-cream/60"}>
                          <td className="py-3 px-4 font-semibold text-navy">{r.age}</td>
                          <td className="py-3 px-4 text-charcoal/80">{fmt(r.preferredPlus)}/mo</td>
                          <td className="py-3 px-4 text-charcoal/80">{fmt(r.preferred)}/mo</td>
                          <td className="py-3 px-4 text-charcoal/80">{fmt(r.regular)}/mo</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
          <p className="text-charcoal/50 text-xs text-center max-w-4xl mx-auto">
            Verified via CompuLife rate engine, Aug 2026. Preferred Plus is the best health
            rating ("Preferred Best"); Regular reflects a standard risk class.
          </p>
        </div>
      </section>

      {/* Cost by term length */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            Cost by Term Length
          </h2>
          <p className="text-charcoal/70 text-lg text-center max-w-3xl mx-auto mb-10">
            Verified monthly premiums for <strong>$500,000 of term coverage, age 40,
            Preferred Plus</strong>, male / female. A 30-year term costs more because your
            rate is locked in longer.
          </p>
          <div className="overflow-x-auto max-w-3xl mx-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="py-3 px-4 heading-serif">Term</th>
                  <th className="py-3 px-4 heading-serif">Male</th>
                  <th className="py-3 px-4 heading-serif">Female</th>
                </tr>
              </thead>
              <tbody>
                {termByLength.map((t, i) => (
                  <tr key={t.term} className={i % 2 === 0 ? "bg-cream/60" : "bg-white"}>
                    <td className="py-3 px-4 font-semibold text-navy">{t.term}</td>
                    <td className="py-3 px-4 text-charcoal/80">{fmt(t.male)}/mo</td>
                    <td className="py-3 px-4 text-charcoal/80">{fmt(t.female)}/mo</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-charcoal/50 text-xs text-center mt-4 max-w-3xl mx-auto">
            Verified via CompuLife rate engine, Aug 2026.
          </p>
        </div>
      </section>

      {/* Rate factors */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            What Determines Your Life Insurance Rate?
          </h2>
          <div className="gold-divider mb-12 mx-auto" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {rateFactors.map((f) => (
              <div key={f.title} className="bg-white rounded-xl p-6 border border-gold/20">
                <p className="text-2xl mb-3">{f.icon}</p>
                <h3 className="heading-serif text-xl text-navy mb-2">{f.title}</h3>
                <p className="text-charcoal/70 text-sm leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            How to Get the Best Rate at Your Age
          </h2>
          <div className="gold-divider mb-10 mx-auto" />
          <div className="space-y-6">
            <div>
              <h3 className="heading-serif text-xl text-navy mb-1">1. Buy younger, even by a few years</h3>
              <p className="text-charcoal/70 leading-relaxed">
                Every birthday adds to your premium. Locking in at 35 instead of 40 can save you
                hundreds a year for the entire term.
              </p>
            </div>
            <div>
              <h3 className="heading-serif text-xl text-navy mb-1">2. Compare multiple carriers</h3>
              <p className="text-charcoal/70 leading-relaxed">
                Rates for the exact same coverage can differ by 30-50% between carriers. We
                compare 30+ at once so you always see the best available.
              </p>
            </div>
            <div>
              <h3 className="heading-serif text-xl text-navy mb-1">3. Consider no-exam coverage</h3>
              <p className="text-charcoal/70 leading-relaxed">
                No-medical-exam policies are perfect for healthy applicants who want coverage in
                days, not weeks, often at nearly the same rate as a full exam policy.
              </p>
            </div>
            <div>
              <h3 className="heading-serif text-xl text-navy mb-1">4. Drop the habits you can change</h3>
              <p className="text-charcoal/70 leading-relaxed">
                Quitting smoking is the fastest way to cut your premium by 2-4x. After 12
                smoke-free months, you can re-apply at non-smoker rates.
              </p>
            </div>
            <div>
              <h3 className="heading-serif text-xl text-navy mb-1">5. Right-size your coverage</h3>
              <p className="text-charcoal/70 leading-relaxed">
                A good rule of thumb is 10-12x your annual income plus your mortgage. Don&apos;t
                overpay for coverage you don&apos;t need, a licensed pro can help you get it right.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            Life Insurance Rates by Age: FAQs
          </h2>
          <div className="gold-divider mb-10 mx-auto" />
          <div className="space-y-6">
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                How much does life insurance cost per month?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                A healthy 30-year-old can get $500,000 of 20-year term coverage for around
                $18/month at the best health rating. Costs depend on age, health, coverage
                amount, and term length, getting your exact quote is free and takes minutes.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                At what age should I buy life insurance?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                The best time is when you have people depending on you financially, often
                between 25 and 40. Buying before 40 locks in the lowest rates, and you avoid
                the risk of developing a health condition that raises your premium.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                Do life insurance rates go up as I age?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                With level term life, your rate is locked for the entire term, it never goes
                up. But if you buy a new policy at an older age, rates are higher because life
                expectancy is shorter. Whole life premiums are also locked at purchase.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                Can a 50-year-old get affordable life insurance?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                Yes. A healthy 50-year-old can get $500,000 of 20-year term coverage for around
                $70/month at the best health rating. Rates climb into the $200s by age 60,
                which is why buying earlier pays.
              </p>
            </div>
            <div>
              <h4 className="heading-serif text-lg text-navy mb-1">
                What&apos;s the difference between term and whole life cost?
              </h4>
              <p className="text-charcoal/70 leading-relaxed">
                Term life is pure protection and costs far less than whole life at the same
                age. Whole life builds cash value and covers you for life, which is why it
                costs more. Most families start with term and add whole life later if estate
                planning calls for it. Ask us for current whole life quotes from our carriers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-16">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            See Your Exact Rate in Minutes
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Compare quotes from 30+ top-rated carriers. Free, no obligation, and no medical
            exam needed for most plans. Your rate is personal, let&apos;s find it.
          </p>
          <a href="/get-a-quote?utm_source=rates-by-age&utm_medium=site-link" className="btn btn-primary text-base">
            Compare My Rates Now
          </a>
        </div>
      </section>

      {/* Related reading */}
      <section className="bg-white py-16">
        <div className="container-main max-w-3xl">
          <p className="text-charcoal/70 leading-relaxed">
            Three questions come up right after someone sees their age band.{" "}
            <a
              href="/blog/life-insurance-rates-by-age-2026"
              className="text-sage underline hover:text-gold transition-colors"
            >
              What the full 2026 rate chart looks like by age and term
            </a>
            ,{" "}
            <a
              href="/blog/how-much-life-insurance-do-i-need"
              className="text-sage underline hover:text-gold transition-colors"
            >
              how much coverage actually fits your household
            </a>
            , and{" "}
            <a
              href="/blog/life-insurance-needs-by-age"
              className="text-sage underline hover:text-gold transition-colors"
            >
              how your coverage needs change as you get older
            </a>
            . Past 65 the market changes, so we publish{" "}
            <a
              href="/life-insurance-for-seniors"
              className="text-sage underline hover:text-gold transition-colors"
            >
              verified senior rates at 60, 65, 70 and 75
            </a>{" "}
            on their own pages. If you would rather skip the reading, the quote takes about two
            minutes.
          </p>
        </div>
      </section>

      {/* More rate tools */}
      <section className="bg-white py-16">
        <div className="container-main text-center">
          <h3 className="heading-serif text-2xl text-navy mb-6">
            More Rate Tools
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            <a href="/life-insurance/coverage-amounts" className="text-sm px-4 py-2 rounded-full border bg-white text-navy border-gold/30 hover:bg-gold/10">
              Compare Coverage Amounts
            </a>
            <a href="/life-insurance/how-much-do-i-need" className="text-sm px-4 py-2 rounded-full border bg-white text-navy border-gold/30 hover:bg-gold/10">
              Coverage Calculator
            </a>
            <a href="/life-insurance" className="text-sm px-4 py-2 rounded-full border bg-white text-navy border-gold/30 hover:bg-gold/10">
              Life Insurance by State
            </a>
          </div>
        </div>
      </section>

      {/* Structured data: FAQ */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How much does life insurance cost per month?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "A healthy 30-year-old can get $500,000 of 20-year term coverage for around $18/month at the best health rating. Costs depend on age, health, coverage amount, and term length; getting your exact quote is free and takes minutes.",
              },
            },
            {
              "@type": "Question",
              name: "At what age should I buy life insurance?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "The best time is when you have people depending on you financially, often between 25 and 40. Buying before 40 locks in the lowest rates, and you avoid the risk of developing a health condition that raises your premium.",
              },
            },
            {
              "@type": "Question",
              name: "Do life insurance rates go up as I age?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "With level term life, your rate is locked for the entire term, it never goes up. But if you buy a new policy at an older age, rates are higher because life expectancy is shorter. Whole life premiums are also locked at purchase.",
              },
            },
            {
              "@type": "Question",
              name: "Can a 50-year-old get affordable life insurance?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. A healthy 50-year-old can get $500,000 of 20-year term coverage for around $70/month at the best health rating. Rates climb into the $200s by age 60, which is why buying earlier pays.",
              },
            },
            {
              "@type": "Question",
              name: "What's the difference between term and whole life cost?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Term life is pure protection and costs far less than whole life at the same age. Whole life builds cash value and covers you for life, which is why it costs more. Most families start with term and add whole life later if estate planning calls for it.",
              },
            },
          ],
        }}
      />
    </>
  );
}
