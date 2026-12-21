"use client";

import { useMemo, useState } from "react";
import { estimateLifePremium, rateBasisLong, rateBasisShort, type Sex } from "@/lib/lifeRates";

/**
 * CoverageCalculator - "How much life insurance do I need?"
 * 5-step wizard (income -> owe -> leave behind -> already have -> your rate)
 * with a sticky result panel that updates live, a full line-item breakdown on
 * the final step, and an age-based monthly premium estimate from the verified
 * CompuLife table in src/lib/lifeRates.ts.
 * Income replacement is NOT discounted: coverage = income x years.
 */
export default function CoverageCalculator() {
  const [step, setStep] = useState(1);
  const [income, setIncome] = useState(60000);
  const [mortgage, setMortgage] = useState(200000);
  const [debts, setDebts] = useState(15000);
  const [finalExpenses, setFinalExpenses] = useState(15000);
  const [emergency, setEmergency] = useState(0);
  const [childcare, setChildcare] = useState(0);
  const [kids, setKids] = useState<{ age: number; school: "Public" | "Private" }[]>([]);
  const [existing, setExisting] = useState(0);
  const [age, setAge] = useState(35);
  const [retire, setRetire] = useState(65);
  const [sex, setSex] = useState<Sex>("M");

  const COLLEGE_PUBLIC = 25000;
  const COLLEGE_PRIVATE = 58000;
  const kidCost = (k: { age: number; school: string }) => {
    const yrs = Math.max(0, 18 - k.age);
    const annual = k.school === "Private" ? COLLEGE_PRIVATE : COLLEGE_PUBLIC;
    return Math.round(annual * Math.pow(1.05, yrs) * 4);
  };
  const collegeTotal = kids.reduce((t, k) => t + kidCost(k), 0);

  const result = useMemo(() => {
    const yrs = Math.min(40, Math.max(0, retire - age));
    const incomeRepl = income * yrs;
    const debtTotal = mortgage + debts;
    const extras = finalExpenses + emergency + childcare + collegeTotal;
    const gross = incomeRepl + debtTotal + extras;
    const raw = gross - existing;
    const rounded = Math.max(0, Math.round(raw / 50000) * 50000);
    return { incomeRepl, debtTotal, extras, gross, raw, rounded };
  }, [income, age, retire, mortgage, debts, finalExpenses, emergency, childcare, existing, kids]);

  const bracket =
    result.rounded >= 1000000
      ? "$1,000,000+"
      : result.rounded >= 500000
      ? "$500,000-$1,000,000"
      : result.rounded >= 250000
      ? "$250,000-$500,000"
      : "Under $250,000";

  const premium = estimateLifePremium(result.rounded / 1000, age, sex);

  const inputCls =
    "w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-gold";
  const labelCls = "block text-sm font-medium text-charcoal/70 mb-1";
  const panelTitle = "text-lg font-bold text-navy mb-4";

  const steps = [
    { n: 1, label: "Income" },
    { n: 2, label: "What you owe" },
    { n: 3, label: "Leave behind" },
    { n: 4, label: "Already have" },
    { n: 5, label: "Your rate" },
  ];

  const row = (label: string, value: string, bold = false) => (
    <tr key={label} className={bold ? "border-t-2 border-gold" : "border-b border-navy/5"}>
      <td className="py-1.5 pr-3 text-left text-sm text-charcoal/70">{label}</td>
      <td
        className={`py-1.5 pl-3 text-right text-sm ${bold ? "font-bold text-navy text-base" : "text-navy"}`}
      >
        {value}
      </td>
    </tr>
  );

  const fmt = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

  const dot = (n: number, label: string) => (
    <button
      key={n}
      type="button"
      onClick={() => setStep(n)}
      className={`flex flex-1 min-w-[74px] flex-col items-center gap-1.5 cursor-pointer bg-transparent border-0`}
    >
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold border-2 transition-colors ${
          step === n
            ? "bg-gold border-gold text-white"
            : step > n
            ? "bg-gold/15 border-gold text-gold"
            : "bg-cream border-navy/20 text-charcoal/50"
        }`}
      >
        {n}
      </span>
      <span className="text-[0.7rem] text-charcoal/60 text-center leading-tight">{label}</span>
    </button>
  );

  return (
    <div className="bg-cream rounded-2xl border border-gold/20 p-6 md:p-8 shadow-sm">
      <h2 className="heading-serif text-2xl text-navy mb-6">Coverage Calculator</h2>

      <div className="grid md:grid-cols-[1fr_320px] gap-8 items-start">
        {/* Wizard main column */}
        <div>
          <div className="flex gap-2 mb-6">{steps.map((s) => dot(s.n, s.label))}</div>

          {step === 1 && (
            <div>
              <p className={panelTitle}>Step 1 of 5: Your income</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls} htmlFor="calc-income">Annual income ($)</label>
                  <input id="calc-income" type="number" className={inputCls} value={income || ""} onChange={(e) => setIncome(Number(e.target.value))} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="calc-age">Current age</label>
                  <input id="calc-age" type="number" min={18} max={70} className={inputCls} value={age || ""} onChange={(e) => setAge(Number(e.target.value))} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="calc-retire">
                    Income replaced until retirement age: {retire} (about {Math.min(40, Math.max(0, retire - age))} years)
                  </label>
                  <input id="calc-retire" type="range" min={40} max={80} className="w-full accent-gold" value={retire} onChange={(e) => setRetire(Number(e.target.value))} />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <p className={panelTitle}>Step 2 of 5: What you owe</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls} htmlFor="calc-mortgage">Mortgage balance ($)</label>
                  <input id="calc-mortgage" type="number" className={inputCls} value={mortgage || ""} onChange={(e) => setMortgage(Number(e.target.value))} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="calc-debts">Other debts ($)</label>
                  <input id="calc-debts" type="number" className={inputCls} value={debts || ""} onChange={(e) => setDebts(Number(e.target.value))} />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <p className={panelTitle}>Step 3 of 5: What you&apos;d leave behind</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls} htmlFor="calc-final">Final expenses ($)</label>
                  <input id="calc-final" type="number" className={inputCls} value={finalExpenses || ""} onChange={(e) => setFinalExpenses(Number(e.target.value))} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="calc-emergency">Emergency fund ($)</label>
                  <input id="calc-emergency" type="number" className={inputCls} placeholder="0" value={emergency || ""} onChange={(e) => setEmergency(Number(e.target.value))} />
                </div>
                <div>
                  <label className={labelCls} htmlFor="calc-childcare">Childcare costs ($)</label>
                  <input id="calc-childcare" type="number" className={inputCls} placeholder="0" value={childcare || ""} onChange={(e) => setChildcare(Number(e.target.value))} />
                </div>
                <div className="md:col-span-2">
                  <span className={labelCls}>Kids&apos; college funding (per child)</span>
                  <div className="space-y-2">
                    {kids.map((k, i) => (
                      <div key={i} className="grid grid-cols-[70px_1fr_auto] gap-2 items-center">
                        <input type="number" min={0} max={17} aria-label="child age" className={inputCls} value={k.age || ""} onChange={(e) => { const n = [...kids]; n[i] = { ...k, age: Math.min(17, Math.max(0, Number(e.target.value) || 0)) }; setKids(n); }} />
                        <select value={k.school} className={inputCls} onChange={(e) => { const n = [...kids]; n[i] = { ...k, school: e.target.value as "Public" | "Private" }; setKids(n); }}>
                          <option value="Public">Public</option>
                          <option value="Private">Private</option>
                        </select>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="text-navy">~${kidCost(k).toLocaleString()}</span>
                          <button type="button" onClick={() => setKids(kids.filter((_, j) => j !== i))} className="text-red-600 cursor-pointer border-0 bg-transparent">Remove</button>
                        </div>
                      </div>
                    ))}
                    {kids.length === 0 && <p className="text-xs text-charcoal/50">No children yet. Add a child to fund their college, or skip.</p>}
                    <button type="button" onClick={() => setKids([...kids, { age: 5, school: "Public" }])} className="btn btn-secondary text-sm cursor-pointer">+ Add a child</button>
                  </div>
                  <p className="text-xs text-charcoal/50 mt-1">Estimate based on current 4-year public/private college costs, grown to the child&apos;s enrollment year.</p>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <p className={panelTitle}>Step 4 of 5: What you already have</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className={labelCls} htmlFor="calc-existing">Existing coverage + savings ($)</label>
                  <input id="calc-existing" type="number" className={inputCls} placeholder="0" value={existing || ""} onChange={(e) => setExisting(Number(e.target.value))} />
                </div>
              </div>
            </div>
          )}

          {step === 5 && (
            <div>
              <p className={panelTitle}>Step 5 of 5: Your rate</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <span className={labelCls}>Sex (used for pricing)</span>
                  <div className="flex rounded-lg border border-navy/15 bg-white p-1" role="group" aria-label="Sex used for rate pricing">
                    {(["M", "F"] as Sex[]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSex(s)}
                        aria-pressed={sex === s}
                        className={`flex-1 rounded-md px-3 py-1.5 text-sm font-semibold transition-colors cursor-pointer border-0 ${
                          sex === s ? "bg-gold text-white" : "bg-transparent text-charcoal/60 hover:text-navy"
                        }`}
                      >
                        {s === "M" ? "Male" : "Female"}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 bg-white rounded-xl p-6 text-center border-2 border-gold">
                <h3 className="heading-serif text-xl text-navy mb-1">Your coverage plan</h3>
                <p className="heading-serif text-4xl text-navy">
                  ${result.rounded.toLocaleString("en-US")}
                </p>
                <p className="text-charcoal/60 mt-1 text-sm">
                  Coverage bracket: <span className="font-semibold text-sage">{bracket}</span>
                </p>

                <table className="mx-auto mt-5 w-full max-w-md">
                  <tbody>
                    {row("Income replacement", fmt(result.incomeRepl))}
                    {row("Debts & mortgage", fmt(result.debtTotal))}
                    {row("Final expenses", fmt(finalExpenses))}
                    {row("Emergency fund", fmt(emergency))}
                    {row("Childcare", fmt(childcare))}
                    {row("College", fmt(collegeTotal))}
                    {row("Total need", fmt(result.gross))}
                    {row("Less: existing coverage", "-" + fmt(existing))}
                    {row("Recommended coverage", fmt(result.rounded), true)}
                  </tbody>
                </table>

                <p className="text-charcoal/50 text-xs mt-3">
                  Total need is the sum of the rows above. Recommended coverage is
                  rounded to the nearest $50,000.
                </p>

                <p className="text-charcoal/50 text-sm mt-4">
                  This is a planning estimate, not a quote. {rateBasisLong(sex)}
                </p>
                <a href="/get-a-quote?utm_source=calculator&utm_medium=site-link" className="btn btn-primary mt-5">
                  Get My Free Quote
                </a>
              </div>
            </div>
          )}

          <div className="flex justify-between gap-3 mt-6">
            <button type="button" onClick={() => setStep((s) => Math.max(1, s - 1))} className={`btn btn-secondary ${step === 1 ? "invisible" : ""}`}>
              Back
            </button>
            {step < 5 && (
              <button type="button" onClick={() => setStep((s) => Math.min(5, s + 1))} className="btn btn-primary">
                Next
              </button>
            )}
          </div>
        </div>

        {/* Sticky result panel */}
        <aside className="md:sticky md:top-6 bg-navy text-white rounded-xl p-6 text-center">
          <p className="text-[0.72rem] uppercase tracking-widest text-white/70">Your recommended coverage</p>
          <p className="heading-serif text-3xl text-gold my-2">${result.rounded.toLocaleString("en-US")}</p>
          <p className="text-white/85 text-sm">
            Est. premium <span className="text-gold font-bold">{premium !== null ? `~$${premium}/month` : "$0"}</span>
          </p>
          <p className="text-white/60 text-xs mt-1.5">{rateBasisShort(sex)} {age}</p>
          <p className="text-white/50 text-[0.68rem] mt-1">
            Best available rate for a healthy non-smoking {sex === "F" ? "female" : "male"}. Estimate only, not a quote.
          </p>
        </aside>
      </div>
    </div>
  );
}
