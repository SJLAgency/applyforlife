import Link from "next/link";
import { term500kByAge } from "@/data/rates";

// Short, high-signal rate grid for state landing pages.
//
// RATES POLICY: every figure comes from src/data/rates.ts, which is verified
// against SJL's CompuLife quote engine (cqsl.cgi, UserLocation 2825). Never
// replace these with third-party data (NerdWallet, PolicyGenius, etc.).
//
// Spec: $500,000 face, 20-year level term, Preferred Plus (non-smoker),
// monthly modal premium from the lowest-annual-premium carrier.
//
// Note (verified Sep 2026): these figures are identical across states for this
// product set, so one grid legitimately serves all state pages.

const GRID_AGES = [25, 35, 45, 55];

const officeTel = "2142722769";
const officeDisplay = "(214) 272-2769";

const fmt = (n: number) => `$${n.toFixed(2)}`;

export default function StateRateGrid({ stateName }: { stateName: string }) {
  const rows = GRID_AGES.map((age) =>
    term500kByAge.find((r) => r.age === age)
  ).filter((r): r is (typeof term500kByAge)[number] => Boolean(r));

  if (rows.length === 0) return null;

  return (
    <section className="bg-white py-16">
      <div className="container-main max-w-3xl">
        <p className="text-navy/60 text-sm uppercase tracking-wider mb-2 text-center">
          Rate Example
        </p>
        <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
          Life Insurance Rates in {stateName}
        </h2>
        <div className="gold-divider mb-6 mx-auto" />

        <p className="text-charcoal/70 text-center mb-4 leading-relaxed">
          What a healthy {stateName} resident actually pays. These are verified
          monthly premiums for a{" "}
          <strong className="text-navy">$500,000, 20-year term policy</strong>,
          Preferred Plus (non-smoker).
        </p>

        <p className="text-charcoal/60 text-sm text-center mb-8 leading-relaxed max-w-2xl mx-auto">
          One thing worth knowing before you compare: on level term these premiums
          do not change from state to state. Most states price identically, with a
          few exceptions such as New York and Montana. Location affects which
          carriers are available to you and how they underwrite, not the rate
          itself.
        </p>

        <div className="overflow-hidden rounded-xl border border-navy/10 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-navy text-white">
                <th className="py-3 px-4 heading-serif">Age</th>
                <th className="py-3 px-4 heading-serif">Male</th>
                <th className="py-3 px-4 heading-serif">Female</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.age} className={i % 2 === 0 ? "bg-cream/60" : "bg-white"}>
                  <td className="py-3 px-4 font-semibold text-navy">{r.age}</td>
                  <td className="py-3 px-4 text-charcoal/80">{fmt(r.male)}/mo</td>
                  <td className="py-3 px-4 text-charcoal/80">{fmt(r.female)}/mo</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-charcoal/50 text-xs text-center mt-4 leading-relaxed">
          Verified via CompuLife rate engine, September 2026. Best-ranked carrier
          per age. Rates vary by age, health class, carrier, and coverage amount.{" "}
          <Link
            href="/life-insurance/rates-by-age"
            className="underline hover:text-navy transition-colors"
          >
            See the full rate chart by age
          </Link>
          .
        </p>

        <div className="mt-10 text-center bg-cream rounded-xl p-8 border border-gold/20">
          <p className="heading-serif text-2xl text-navy mb-2">
            Find out your exact rate
          </p>
          <p className="text-charcoal/70 text-sm mb-5">
            No obligation. Takes about 2 minutes. Talk to a licensed professional
            who can answer your questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <Link
              href="/get-a-quote?utm_source=state-rate-grid&utm_medium=site-link"
              className="btn btn-gold w-full sm:w-auto"
            >
              GET MY FREE QUOTE
            </Link>
            <a
              href={`tel:${officeTel}`}
              className="btn btn-outline w-full sm:w-auto"
            >
              Call {officeDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
