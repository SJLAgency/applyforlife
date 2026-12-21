import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/mortgage-protection-insurance" },
  title: "Mortgage Protection Insurance vs Term Life | ApplyForLife",
  description:
    "Those mortgage protection mailers protect the lender, not your family. Compare mortgage protection insurance against level term life, see who gets paid, and get a real quote in minutes.",
};

const comparisonRows = [
  {
    feature: "Who receives the payout",
    mpi: "Your mortgage lender",
    term: "The beneficiaries you choose",
    edge: "term",
  },
  {
    feature: "Death benefit over time",
    mpi: "Decreases as your loan balance falls",
    term: "Stays level for the entire term",
    edge: "term",
  },
  {
    feature: "Premium over time",
    mpi: "Typically level",
    term: "Locked and level for the term",
    edge: "tie",
  },
  {
    feature: "What the money can be used for",
    mpi: "Paying off the mortgage only",
    term: "Any purpose your family decides",
    edge: "term",
  },
  {
    feature: "If you refinance or sell",
    mpi: "Tied to the original loan, may need to reapply",
    term: "Stays with you, no reapplication",
    edge: "term",
  },
  {
    feature: "Medical underwriting",
    mpi: "Often no exam and few health questions",
    term: "Usually includes health questions and may require labs",
    edge: "mpi",
  },
  {
    feature: "Living benefits riders",
    mpi: "Rarely included",
    term: "Commonly included at no extra premium",
    edge: "term",
  },
  {
    feature: "Typical cost for the same coverage",
    mpi: "Higher, because everyone is accepted",
    term: "Lower for healthy applicants in a strong risk class",
    edge: "term",
  },
];

const faqs = [
  {
    q: "Is mortgage protection insurance mandatory?",
    a: "No. Mortgage protection insurance is never required to get a mortgage, and no federal or state law mandates it. If a lender is telling you that you must buy coverage, the lender is allowed to require that the loan be insured, but it cannot force you to buy that coverage from a specific company or product. In most cases you can satisfy a lender by naming them on a term life policy you own yourself, which usually costs less and keeps your family in control of the money.",
  },
  {
    q: "What is the difference between mortgage protection insurance and term life insurance?",
    a: "The main difference is who gets the money. With mortgage protection insurance the lender is the beneficiary, so the payout retires the loan and your family does not receive the proceeds. With a term life policy you name your own beneficiaries, so the money goes to your family and they decide how to use it. Term life also keeps a level death benefit for the whole term, while most mortgage protection policies pay a decreasing benefit as the loan balance goes down.",
  },
  {
    q: "Does the death benefit really decrease on a mortgage protection policy?",
    a: "On most policies sold through the mail, yes. They are built as decreasing term coverage. Your premium stays the same every month, but the amount the policy would pay falls as your mortgage balance falls. By the time the loan is nearly paid off, you may still be paying the original premium for a much smaller benefit. Always ask directly whether the face amount is level for the full term or reduces with the loan balance.",
  },
  {
    q: "Can my family use term life insurance to pay off the mortgage?",
    a: "Yes, and that is what most families do. Because your beneficiaries receive the money directly, they can pay off the mortgage, pay down higher interest debt, cover your lost income, or handle medical bills and final expenses. Having the choice is the point. If your mortgage rate is low, they may decide the smarter move is to keep paying it and clear higher interest debt first.",
  },
  {
    q: "What happens to my coverage if I refinance?",
    a: "With mortgage protection insurance the coverage is attached to a specific loan, so refinancing usually means the policy no longer matches and you may need to apply for new coverage at an older age. A term life policy is attached to you rather than to a property, so you can refinance, sell, move to another state, or pay the house off entirely and the policy keeps working exactly as it did.",
  },
  {
    q: "Do modern term policies really include living benefits?",
    a: "Many do. Accelerated death benefit riders are commonly built into modern term policies at no additional premium. Depending on the carrier and product, they can let you access part of your death benefit if you are diagnosed with a qualifying critical illness such as a heart attack, a stroke, or certain cancers, or if you need long term care because of a chronic condition. Which conditions qualify and how much you can access varies by carrier, so this is one of the details worth comparing closely.",
  },
  {
    q: "What if I have a health condition and cannot qualify for term life?",
    a: "Then a guaranteed acceptance product may genuinely be your best available option, and having some coverage is far better than having none. This is an honest tradeoff rather than a case of one product being bad and the other being good. The problem is that many people who would easily qualify for a low cost, fully underwritten term policy are sold a higher cost alternative simply because a mailer reached them first. That is what a quick eligibility check is designed to settle.",
  },
];

export default function MortgageProtectionInsurancePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      {/* Hero */}
      <section className="bg-navy text-white py-16 md:py-24">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            That Mortgage Protection Mailer Protects Your Lender, Not Your Family
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Most mortgage protection policies pay your bank and shrink in value every year, while
            the premium stays exactly the same. A level term life policy can cost less, pay the
            people you choose, and keep paying the same amount the entire time.
          </p>
          <a
            href="#get-your-number"
            className="btn btn-gold inline-block"
          >
            GET YOUR REAL NUMBER
          </a>
        </div>
      </section>

      {/* The one question */}
      <section className="bg-cream py-16 md:py-20">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-2xl md:text-4xl text-navy mb-6">
            The One Question That Decides Everything
          </h2>
          <p className="text-charcoal/80 mb-4">
            Ask a single question about any policy that claims to protect your mortgage:{" "}
            <strong>who gets the money?</strong>
          </p>
          <p className="text-charcoal/80 mb-4">
            With mortgage protection insurance, the answer is your lender. When you die, the insurer
            pays the bank the remaining loan balance. Your mortgage disappears. The rest of the
            proceeds generally do not go to your family.
          </p>
          <p className="text-charcoal/80 mb-4">
            With a term life policy, the answer is whoever you name. Your spouse, your partner, your
            adult children, a trust. The insurer writes the check to them, not to the bank, and they
            decide what happens next.
          </p>
          <p className="text-charcoal/80">
            That difference is the whole ballgame. A family with the money in hand can retire the
            mortgage, clear high interest credit cards, replace your lost income, or cover medical
            bills from your final illness. A family whose payout went straight to the bank gets a
            paid off house and every other bill still sitting on the counter.
          </p>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-16 md:py-20">
        <div className="container-main">
          <h2 className="heading-serif text-2xl md:text-4xl text-navy mb-4 text-center">
            Mortgage Protection vs Level Term Life
          </h2>
          <p className="text-charcoal/70 text-center max-w-3xl mx-auto mb-10">
            The two products side by side. Most of the differences come down to a single design
            choice: whether the policy is built around the loan or built around you.
          </p>

          <div className="overflow-x-auto rounded-xl border border-navy/10 shadow-sm">
            <table className="w-full min-w-[640px] border-collapse bg-white text-left">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="p-4 text-sm font-semibold">Feature</th>
                  <th className="p-4 text-sm font-semibold">Mortgage Protection</th>
                  <th className="p-4 text-sm font-semibold">Level Term Life</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={i % 2 === 1 ? "bg-cream/60" : "bg-white"}
                  >
                    <td className="p-4 text-sm font-semibold text-navy align-top">
                      {row.feature}
                    </td>
                    <td
                      className={`p-4 text-sm align-top ${
                        row.edge === "mpi" ? "text-charcoal font-medium" : "text-charcoal/70"
                      }`}
                    >
                      {row.mpi}
                    </td>
                    <td
                      className={`p-4 text-sm align-top ${
                        row.edge === "term" ? "text-charcoal font-medium" : "text-charcoal/70"
                      }`}
                    >
                      {row.term}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-charcoal/50 mt-4 text-center max-w-3xl mx-auto">
            Terms vary by carrier and product. This comparison reflects how these products are
            typically structured and is not a description of any specific policy. Always review the
            actual policy documents before you buy.
          </p>
        </div>
      </section>

      {/* The shrinking benefit */}
      <section className="bg-cream py-16 md:py-20">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-2xl md:text-4xl text-navy mb-6">
            You Are Paying a Level Price for a Shrinking Product
          </h2>
          <p className="text-charcoal/80 mb-4">
            Most mortgage protection policies sold through the mail are decreasing term insurance.
            Two things move in opposite directions over the life of the policy.
          </p>
          <p className="text-charcoal/80 mb-4">
            Your premium stays the same. The death benefit goes down as you pay the loan down. So in
            year one you might be paying for a few hundred thousand dollars of protection, and by
            year twenty you are paying the identical premium for coverage that has quietly shrunk
            along with your balance.
          </p>
          <p className="text-charcoal/80 mb-4">
            A level term policy does the opposite. The premium is locked and the benefit never
            moves. A 30 year policy with a $500,000 benefit pays $500,000 whether the claim happens
            in year two or year twenty nine.
          </p>
          <p className="text-charcoal/80">
            There is a subtler point here too. Your mortgage balance and your actual need for
            coverage are not the same number. If your children are grown and independent, your need
            may have fallen faster than your loan has. Level coverage follows your family. Mortgage
            balance coverage only follows the bank's ledger.
          </p>
        </div>
      </section>

      {/* Living benefits */}
      <section className="py-16 md:py-20">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-2xl md:text-4xl text-navy mb-6">
            What Actually Threatens a Mortgage Is Usually Not Death
          </h2>
          <p className="text-charcoal/80 mb-4">
            It is a heart attack at 48 that keeps someone out of work for a year. It is a cancer
            diagnosis that turns a two income household into a one income household with brand new
            medical expenses. The house payment does not pause for any of that.
          </p>
          <p className="text-charcoal/80 mb-4">
            Many modern term policies include accelerated death benefit riders at no additional
            premium, often called living benefits. Depending on the carrier, they can let you access
            a portion of your death benefit if you are diagnosed with a qualifying critical illness
            or if you need long term care because of a chronic condition.
          </p>
          <p className="text-charcoal/80">
            The 2026 LIMRA Insurance Barometer Study found that 78 percent of consumers find long
            term care or critical illness coverage appealing. Most of them do not realize a modern
            term policy already includes a version of it.
          </p>
        </div>
      </section>

      {/* Quoter */}
      <section id="get-your-number" className="bg-navy py-16 md:py-24 scroll-mt-24">
        <div className="container-main">
          <h2 className="heading-serif text-2xl md:text-4xl text-white text-center mb-4">
            See What Level Term Life Actually Costs You
          </h2>
          <p className="text-white/70 text-center max-w-3xl mx-auto mb-10">
            Two minutes is all it takes to replace a guess with a real number. Compare coverage from
            more than 30 carriers with no obligation.
          </p>
          <div className="max-w-3xl mx-auto bg-white rounded-xl p-3 sm:p-6 shadow-lg">
            <iframe
              src="https://www.compulife.net/website/2825/quoter.html"
              className="w-full block"
              style={{ height: "820px", border: "none", borderRadius: "8px", minHeight: "820px" }}
              title="Life Insurance Quote Tool"
              loading="lazy"
              allow="clipboard-read; clipboard-write"
            />
          </div>
          <p className="text-center text-sm text-white/60 mt-6">
            Your information is kept private and secure. No obligation, and no pressure.
          </p>
        </div>
      </section>

      {/* How to compare */}
      <section className="bg-cream py-16 md:py-20">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-2xl md:text-4xl text-navy mb-8">
            Five Questions to Ask Before You Sign That Reply Card
          </h2>
          <ol className="space-y-5">
            {[
              {
                t: "Read the beneficiary section first.",
                d: "If the lender is the beneficiary, you are buying mortgage payment protection. If your family is the beneficiary, you are buying protection for your family that happens to cover the mortgage.",
              },
              {
                t: "Ask whether the death benefit is level or decreasing.",
                d: "Ask it exactly that way. Is the face amount level for the full term, or does it reduce as the loan balance reduces?",
              },
              {
                t: "Ask what happens if you refinance.",
                d: "If the answer is that you would need to reapply, the coverage is attached to the loan rather than to you, and it will get more expensive to replace at an older age.",
              },
              {
                t: "Ask which riders are included at no extra premium.",
                d: "Accelerated death benefits for critical, chronic, or terminal illness are common on modern term policies. Confirm which apply and what conditions qualify.",
              },
              {
                t: "Get a real quote before you decide.",
                d: "An actual number based on your age and health tells you more in two minutes than any mailer can.",
              },
            ].map((item, i) => (
              <li key={item.t} className="flex gap-4">
                <span className="shrink-0 w-8 h-8 rounded-full bg-gold text-navy font-semibold flex items-center justify-center text-sm">
                  {i + 1}
                </span>
                <span className="text-charcoal/80">
                  <strong className="text-navy">{item.t}</strong> {item.d}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-20">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-2xl md:text-4xl text-navy mb-10 text-center">
            Mortgage Protection Insurance Questions
          </h2>
          <div className="space-y-6">
            {faqs.map((f) => (
              <div key={f.q} className="border-b border-navy/10 pb-6">
                <h3 className="heading-serif text-lg md:text-xl text-navy mb-3">{f.q}</h3>
                <p className="text-charcoal/75 text-sm md:text-base leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related / internal links */}
      <section className="bg-cream py-16 md:py-20">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-2xl md:text-3xl text-navy mb-8 text-center">
            Keep Reading
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <a
              href="https://sjlagency.com/blog/mortgage-protection-insurance-vs-term-life.html?utm_source=applyforlife&utm_medium=internal-link&utm_campaign=mortgage-protection-post"
              className="block bg-white rounded-xl p-6 shadow-sm border border-navy/5 hover:shadow-md transition-shadow"
            >
              <h3 className="font-semibold text-navy mb-2">The Full Comparison</h3>
              <p className="text-sm text-charcoal/70">
                A deeper look at what the mailers actually sell and how to read one before you
                respond.
              </p>
            </a>
            <Link
              href="/term-life"
              className="block bg-white rounded-xl p-6 shadow-sm border border-navy/5 hover:shadow-md transition-shadow"
            >
              <h3 className="font-semibold text-navy mb-2">Term Life Insurance</h3>
              <p className="text-sm text-charcoal/70">
                How level term works, how long to buy it for, and how to match it to a mortgage.
              </p>
            </Link>
            <Link
              href="/no-exam-life-insurance"
              className="block bg-white rounded-xl p-6 shadow-sm border border-navy/5 hover:shadow-md transition-shadow"
            >
              <h3 className="font-semibold text-navy mb-2">No Exam Coverage</h3>
              <p className="text-sm text-charcoal/70">
                Want speed without giving up control? Check which exam free programs fit your
                situation.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-navy py-16 md:py-20">
        <div className="container-main max-w-3xl text-center">
          <h2 className="heading-serif text-2xl md:text-4xl text-white mb-6">
            Worth a Second Opinion
          </h2>
          <p className="text-white/75 mb-8">
            If you have one of these offers sitting on your counter and you are not sure what you are
            looking at, comparing it against a level term policy takes a few minutes. That is the
            comparison the mailer is hoping you will skip.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#get-your-number" className="btn btn-gold">
              COMPARE RATES
            </a>
            <Link
              href="/contact"
              className="btn border-2 border-white text-white hover:bg-white/10 transition-colors"
            >
              ASK A QUESTION
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
