import type { Metadata } from "next";
import InsurancePlanner from "@/components/InsurancePlanner";

export const metadata: Metadata = {
  alternates: { canonical: "/insurance-planner" },
  title: "Insurance Needs Planner | Life, Disability, LTC & Retirement | ApplyForLife",
  description:
    "Plan your full insurance picture in minutes. Life insurance, disability income, long-term care, and guaranteed retirement income in one calculator.",
};

export default function InsurancePlannerPage() {
  return (
    <>
      <section className="bg-navy text-white py-20 md:py-24">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm uppercase tracking-wider mb-4">
            Insurance Needs Planner
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl leading-tight mb-6 max-w-4xl mx-auto">
            Your Full Insurance Needs, One Calculator
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Life insurance, disability income, long-term care, and guaranteed retirement
            income. Answer a few questions and see your whole insurance picture, with
            estimated costs.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-main max-w-4xl">
          <InsurancePlanner />
        </div>
      </section>
    </>
  );
}
