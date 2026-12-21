import type { Metadata } from "next";
import Link from "next/link";
import EligibilityTriage from "@/components/EligibilityTriage";
import JsonLd from "@/components/JsonLd";
import { noExamPublicPrograms, carriersWithPublicNoExam, noExamSourceVerifiedOn } from "@/data/noExamPublic";

export const metadata: Metadata = {
  alternates: { canonical: "/no-exam-life-insurance" },
  title: "No Exam Life Insurance: See What You Qualify For | ApplyForLife",
  description:
    "Check your eligibility for no exam and accelerated underwriting life insurance in about a minute. Compare exam free programs from 20+ carriers with no obligation.",
};

const faqs = [
  {
    q: "What is no exam life insurance?",
    a: "It is life insurance where the carrier makes an underwriting decision using data instead of a medical exam. Instead of ordering blood work, vitals, and a paramedical exam, the carrier pulls prescription history, motor vehicle records, and database checks, then decides. Many carriers still ask a short medical questionnaire or a phone interview, but the needle, the lab draw, and the visiting examiner are removed.",
  },
  {
    q: "Do I really avoid the medical exam?",
    a: "Under the fully accelerated programs, yes. Some carriers do still require a tele-interview, which is a short phone call with a nurse. A few programs ask for labs only when your age or face amount pushes you outside the automated path. If the carrier determines you need an exam, that happens before a policy is issued and your representative will tell you up front.",
  },
  {
    q: "What ages qualify for no exam coverage?",
    a: "It depends on the carrier. The programs we track generally start at age 17 to 20 and run to age 60, with several carriers extending to age 65 to 70 at reduced face amounts. Above age 60 the maximum coverage typically drops sharply, and full underwriting usually applies for larger amounts.",
  },
  {
    q: "How much coverage can I get without an exam?",
    a: "Common ceilings are $1 million to $3 million. Several carriers go higher for younger applicants, up to $5 million, and a small number will consider more on a fluidless basis when you have had a recent physical. Above roughly $3 million, labs or an exam become more likely regardless of the program.",
  },
  {
    q: "Does a health condition disqualify me?",
    a: "Not automatically. Each program has its own knockout list, and conditions that remove you from one carrier's automated path are often acceptable to another. Well controlled blood pressure, cholesterol, and type 2 diabetes are frequently approved without an exam. The honest answer is that eligibility is carrier specific, which is exactly what this check is for.",
  },
  {
    q: "How fast is approval?",
    a: "With the fastest programs, a decision can come back in minutes and occasionally within the same hour. Most accelerated cases land within a few business days, and a handful take up to about five. Compare that to traditional underwriting, which commonly runs four to eight weeks because of exam scheduling and medical record retrieval.",
  },
  {
    q: "Does no exam coverage cost more?",
    a: "Not necessarily. Pricing is set by the risk class you are placed in, not by whether an exam was ordered. A healthy applicant who qualifies for a top rate class typically pays the same whether the carrier ordered an exam or not. Where cost can rise is if the data driven review places you in a lower class than an exam would have.",
  },
  {
    q: "Is this an approval or a quote?",
    a: "Neither. This page is an educational eligibility preview based on published carrier program rules. It is not an application, it is not a quote, and it is not a decision. Only the insurance carrier can approve coverage, and only after a completed application. Rates and program rules also change, so an agent confirms everything against the current carrier guidelines before you apply.",
  },
];

export default function NoExamLifeInsurancePage() {
  const carrierCount = carriersWithPublicNoExam.length;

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
            No Exam Life Insurance: See What You Qualify For
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Answer four questions and we will show you which of the{" "}
            {noExamPublicPrograms.length} exam free and accelerated underwriting programs whose
            terms the carriers publish themselves fit your age, coverage amount, and state.
          </p>
        </div>
      </section>

      {/* Triage */}
      <section className="bg-white py-14 md:py-20">
        <div className="container-main">
          <EligibilityTriage />
        </div>
      </section>

      {/* Why this exists */}
      <section className="bg-cream py-16">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              Why so many buyers skip the exam now
            </h2>
            <p className="text-charcoal/70">
              Accelerated underwriting is the single biggest change in the life insurance buying
              process in decades. Here is what actually changed and what it means for you.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                t: "Data replaced the needle",
                d: "Carriers now lean on prescription databases, motor vehicle records, and medical history databases to price risk. For a large share of healthy applicants, that data is enough to make an offer without ever drawing blood.",
              },
              {
                t: "Speed changed everything",
                d: "A traditional fully underwritten case routinely takes four to eight weeks, because someone has to schedule a paramedical exam and then chase down your medical records. An accelerated case can be decided before you finish your coffee.",
              },
              {
                t: "Eligibility is carrier specific",
                d: "Every carrier publishes its own age bands, face amount ceilings, and knockout conditions. One carrier's automatic decline is another carrier's standard offer. That is why shopping the program matters more than shopping the rate.",
              },
            ].map((c) => (
              <div key={c.t} className="bg-white rounded-xl border border-gold/20 p-6">
                <h3 className="font-semibold text-navy text-lg mb-2">{c.t}</h3>
                <p className="text-sm text-charcoal/70 leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-charcoal/60 mt-10 max-w-2xl mx-auto">
            We track {noExamPublicPrograms.length} exam free and accelerated programs across{" "}
            {carrierCount} carriers whose program terms are published by the carrier itself.
            Carriers change age bands and face ceilings often, and we last confirmed these terms on{" "}
            {noExamSourceVerifiedOn}. We check current limits with the carrier before every
            application.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy text-center mb-10">
            No exam life insurance questions, answered
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="group bg-cream rounded-xl border border-gold/20 p-5 open:border-gold/40"
              >
                <summary className="font-semibold text-navy cursor-pointer list-none flex items-start justify-between gap-4">
                  <span>{f.q}</span>
                  <span className="text-gold group-open:rotate-45 transition-transform text-xl leading-none shrink-0">
                    +
                  </span>
                </summary>
                <p className="text-sm text-charcoal/70 leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white py-16">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">
            Ready to see your actual rates?
          </h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Compare live pricing across the carriers on our shelf, or use the coverage calculator
            first if you are still sizing up how much you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/get-a-quote?utm_source=no-exam-cta&utm_medium=site-link&utm_campaign=no-exam"
              className="btn btn-primary text-base"
            >
              Compare My Rates
            </a>
            <Link
              href="/life-insurance/how-much-do-i-need"
              className="btn bg-white/10 text-white border border-white/30 hover:bg-white/20 text-base"
            >
              How Much Do I Need?
            </Link>
          </div>
          <p className="text-white/70 text-sm mt-8">
            Want the full explanation first? Read our guide to{" "}
            <Link href="/blog/life-insurance-no-medical-exam" className="text-gold underline">
              life insurance without a medical exam
            </Link>
            , including which carriers skip the exam and how much coverage they allow.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-cream py-10">
        <div className="container-main">
          <p className="text-xs text-charcoal/50 max-w-4xl mx-auto leading-relaxed">
            This page is educational and is not an application, an offer of insurance, a quote, or a
            guarantee of coverage. Eligibility results are an estimate based on published carrier
            program guidelines, which change without notice. Availability, age bands, and face
            amount limits vary by carrier, product, and state, and New York has separate product
            approvals. Final underwriting decisions, risk classification, and premiums are
            determined solely by the issuing insurance carrier after a completed application.
            Nothing here should be relied on as a determination of insurability. ApplyForLife is
            powered by SJL Insurance Agency, LLC, a licensed independent insurance agency. For
            exact eligibility and pricing, speak with a licensed agent.
          </p>
        </div>
      </section>
    </>
  );
}
