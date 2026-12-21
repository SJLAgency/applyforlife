"use client";

import { useEffect, useMemo, useState } from "react";
import { estimateLifePremium, type Sex } from "@/lib/lifeRates";

const STEP_LABEL: Record<string, string> = {
  life1: "Income", life2: "Owe", life3: "Leave", life4: "Have", life5: "Rate",
  needs: "Full picture", di: "Disability", ltc: "Long-Term Care", ann: "Annuity", summary: "Your plan",
};

const DI_PERIOD_MULT: Record<number, number> = { 2: 0.75, 5: 0.85, 10: 0.95, 65: 1.0 };

function linInterp(x: number, pts: [number, number][]): number {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (x <= pts[i][0]) {
      const x0 = pts[i - 1][0], y0 = pts[i - 1][1], x1 = pts[i][0], y1 = pts[i][1];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return pts[pts.length - 1][1];
}
const diAgeRate = (age: number) => linInterp(age, [[25, 1.0], [30, 1.2], [35, 1.4], [40, 1.7], [45, 2.0], [50, 2.4], [55, 2.8], [60, 3.0]] as [number, number][]) / 100;
const diPremium = (annual: number, age: number, period: number) => Math.max(10, Math.round((annual * diAgeRate(age) * DI_PERIOD_MULT[period]) / 12));
const ltcPremium = (age: number) => Math.round(linInterp(age, [[55, 240], [60, 290], [65, 350], [70, 450], [75, 600], [80, 750]] as [number, number][]));
const annuityPayout = (age: number) => linInterp(age, [[55, 0.056], [60, 0.068], [65, 0.074], [70, 0.082], [75, 0.092]] as [number, number][]);

const fmt = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export default function InsurancePlanner() {
  const [stepIdx, setStepIdx] = useState(0);

  // Life
  const [income, setIncome] = useState(60000);
  const [mortgage, setMortgage] = useState(200000);
  const [debts, setDebts] = useState(15000);
  const [finalExp, setFinalExp] = useState(15000);
  const [emergency, setEmergency] = useState(0);
  const [childcare, setChildcare] = useState(0);
  const [kids, setKids] = useState<{ age: number; school: "Public" | "Private" }[]>([]);
  const [existing, setExisting] = useState(0);
  const [age, setAge] = useState(35);
  const [retire, setRetire] = useState(65);
  const [sex, setSex] = useState<Sex>("M");

  // Needs
  const [diNeeded, setDiNeeded] = useState(false);
  const [ltcNeeded, setLtcNeeded] = useState(false);
  const [annNeeded, setAnnNeeded] = useState(false);

  // DI
  const [dIncome, setDIncome] = useState(60000);
  const [dPct, setDPct] = useState(60);
  const [dExisting, setDExisting] = useState(0);
  const [dPeriod, setDPeriod] = useState(65);

  // LTC
  const [lType, setLType] = useState(5900);
  const [lYears, setLYears] = useState(3);
  const [lInflation, setLInflation] = useState(4);
  const [lExisting, setLExisting] = useState(0);

  // Annuity
  const [aRetire, setARetire] = useState(65);
  const [aTarget, setATarget] = useState(2000);
  const [aGuaranteed, setAGuaranteed] = useState(1000);

  const stepNames = useMemo(() => {
    const s = ["life1", "life2", "life3", "life4", "life5", "needs"];
    if (diNeeded) s.push("di");
    if (ltcNeeded) s.push("ltc");
    if (annNeeded) s.push("ann");
    s.push("summary");
    return s;
  }, [diNeeded, ltcNeeded, annNeeded]);

  const current = stepNames[Math.min(stepIdx, stepNames.length - 1)];
  const next = () => setStepIdx((i) => Math.min(i + 1, stepNames.length - 1));
  const back = () => setStepIdx((i) => Math.max(i - 1, 0));

  const COLLEGE_PUBLIC = 25000;
  const COLLEGE_PRIVATE = 58000;
  const kidCost = (k: { age: number; school: string }) => {
    const yrs = Math.max(0, 18 - k.age);
    const annual = k.school === "Private" ? COLLEGE_PRIVATE : COLLEGE_PUBLIC;
    return Math.round(annual * Math.pow(1.05, yrs) * 4);
  };
  const collegeTotal = kids.reduce((t, k) => t + kidCost(k), 0);

  const r = useMemo(() => {
    const yrs = Math.min(40, Math.max(0, retire - age));
    const incomeRepl = income * yrs;
    const debtTotal = mortgage + debts;
    const extras = finalExp + emergency + childcare + collegeTotal;
    const lifeRaw = incomeRepl + debtTotal + extras - existing;
    const lifeRounded = Math.max(0, Math.round(lifeRaw / 50000) * 50000);
    const lifePrem = estimateLifePremium(lifeRounded / 1000, age, sex);

    let di: { benefit: number; premium: number } | null = null;
    if (diNeeded) {
      const gap = Math.max(0, (dIncome / 12) * (dPct / 100) - dExisting);
      di = { benefit: gap, premium: diPremium(dIncome, age, dPeriod) };
    }

    let ltc: { gap: number; premium: number } | null = null;
    if (ltcNeeded) {
      const yearsUntil = Math.max(0, 85 - age);
      const futureMonthly = lType * Math.pow(1 + lInflation / 100, yearsUntil);
      const total = futureMonthly * 12 * lYears;
      ltc = { gap: Math.max(0, total - lExisting), premium: ltcPremium(age) };
    }

    let ann: { gapMonthly: number; premium: number } | null = null;
    if (annNeeded) {
      const gapMonthly = Math.max(0, aTarget - aGuaranteed);
      const payout = annuityPayout(aRetire);
      ann = { gapMonthly, premium: payout > 0 ? Math.round((gapMonthly * 12) / payout) : 0 };
    }

    return { lifeRounded, lifePrem, di, ltc, ann };
  }, [income, age, retire, mortgage, debts, finalExp, emergency, childcare, existing, sex, diNeeded, dIncome, dPct, dExisting, dPeriod, ltcNeeded, lType, lYears, lInflation, lExisting, annNeeded, aRetire, aTarget, aGuaranteed, kids]);

  const totalPremium = Math.round((r.lifePrem || 0) + (r.di ? r.di.premium : 0) + (r.ltc ? r.ltc.premium : 0));

  // Persist the plan for the contact page
  useEffect(() => {
    if (current !== "summary") return;
    const lines = [
      "My full insurance needs (from the Insurance Needs Planner):",
      `- Life insurance: ${fmt(r.lifeRounded)} coverage, est ~$${r.lifePrem || 0}/month`,
    ];
    if (r.di) lines.push(`- Disability income: ${fmt(r.di.benefit)}/month benefit, est ~$${r.di.premium}/month`);
    if (r.ltc) lines.push(`- Long-term care: ${fmt(r.ltc.gap)} care funding gap, est ~$${r.ltc.premium}/month`);
    if (r.ann) lines.push(`- Guaranteed retirement income: ${fmt(r.ann.gapMonthly)}/month income gap, ~${fmt(r.ann.premium)} lump sum`);
    try { sessionStorage.setItem("plannerSummary", lines.join("\n")); } catch (e) {}
  }, [current, r]);

  const inputCls = "w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-gold";
  const labelCls = "block text-sm font-medium text-charcoal/70 mb-1";
  const panelTitle = "text-lg font-bold text-navy mb-4";

  const summaryCards: { name: string; val: string; sub: string; prem: string }[] = [
    { name: "Life insurance", val: fmt(r.lifeRounded), sub: "coverage amount", prem: r.lifePrem !== null ? `~$${r.lifePrem}/mo` : "$0" },
  ];
  if (r.di) summaryCards.push({ name: "Disability income", val: fmt(r.di.benefit) + "/mo", sub: "monthly benefit", prem: `~$${r.di.premium}/mo` });
  if (r.ltc) summaryCards.push({ name: "Long-term care", val: fmt(r.ltc.gap), sub: "care funding gap", prem: `~$${r.ltc.premium}/mo` });
  if (r.ann) summaryCards.push({ name: "Guaranteed income", val: fmt(r.ann.gapMonthly) + "/mo", sub: "income gap", prem: fmt(r.ann.premium) + " lump" });

  return (
    <div className="bg-cream rounded-2xl border border-gold/20 p-6 md:p-8 shadow-sm">
      <h2 className="heading-serif text-2xl text-navy mb-2">Insurance Needs Planner</h2>
      <p className="text-charcoal/70 text-sm mb-6">
        Most people only need life insurance. If that's you, you'll be done in under a minute.
        You can also plan your disability income, long-term care, and guaranteed retirement income.
      </p>

      <div className="grid md:grid-cols-[1fr_300px] gap-8 items-start">
        <div>
          {/* Progress */}
          <div className="flex gap-2 mb-6">
            {stepNames.map((s, i) => (
              <button key={s + i} type="button" onClick={() => setStepIdx(i)} className="flex flex-1 min-w-[58px] flex-col items-center gap-1.5 bg-transparent border-0 cursor-pointer">
                <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold border-2 transition-colors ${i === Math.min(stepIdx, stepNames.length - 1) ? "bg-gold border-gold text-white" : i < Math.min(stepIdx, stepNames.length - 1) ? "bg-gold/15 border-gold text-gold" : "bg-white border-navy/20 text-charcoal/50"}`}>
                  {i + 1}
                </span>
                <span className="text-[0.62rem] text-charcoal/60 text-center leading-tight">{STEP_LABEL[s]}</span>
              </button>
            ))}
          </div>

          {/* Life 1 */}
          {current === "life1" && (
            <div>
              <p className={panelTitle}>Life insurance &middot; Step 1 of 5: Your income</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div><label className={labelCls} htmlFor="p-income">Annual income ($)</label><input id="p-income" type="number" className={inputCls} value={income || ""} onChange={(e) => setIncome(Number(e.target.value))} /></div>
                <div><label className={labelCls} htmlFor="p-age">Current age</label><input id="p-age" type="number" min={18} max={85} className={inputCls} value={age || ""} onChange={(e) => setAge(Number(e.target.value))} /></div>
                <div><label className={labelCls} htmlFor="p-retire">Income replaced until retirement age: {retire} (about {Math.min(40, Math.max(0, retire - age))} years)</label><input id="p-retire" type="range" min={40} max={80} className="w-full accent-gold" value={retire} onChange={(e) => setRetire(Number(e.target.value))} /></div>
              </div>
            </div>
          )}
          {/* Life 2 */}
          {current === "life2" && (
            <div>
              <p className={panelTitle}>Life insurance &middot; Step 2 of 5: What you owe</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div><label className={labelCls} htmlFor="p-mortgage">Mortgage balance ($)</label><input id="p-mortgage" type="number" className={inputCls} value={mortgage || ""} onChange={(e) => setMortgage(Number(e.target.value))} /></div>
                <div><label className={labelCls} htmlFor="p-debts">Other debts ($)</label><input id="p-debts" type="number" className={inputCls} value={debts || ""} onChange={(e) => setDebts(Number(e.target.value))} /></div>
              </div>
            </div>
          )}
          {/* Life 3 */}
          {current === "life3" && (
            <div>
              <p className={panelTitle}>Life insurance &middot; Step 3 of 5: What you&apos;d leave behind</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div><label className={labelCls} htmlFor="p-final">Final expenses ($)</label><input id="p-final" type="number" className={inputCls} value={finalExp || ""} onChange={(e) => setFinalExp(Number(e.target.value))} /></div>
                <div><label className={labelCls} htmlFor="p-emergency">Emergency fund ($)</label><input id="p-emergency" type="number" className={inputCls} placeholder="0" value={emergency || ""} onChange={(e) => setEmergency(Number(e.target.value))} /></div>
                <div><label className={labelCls} htmlFor="p-childcare">Childcare costs ($)</label><input id="p-childcare" type="number" className={inputCls} placeholder="0" value={childcare || ""} onChange={(e) => setChildcare(Number(e.target.value))} /></div>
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
          {/* Life 4 */}
          {current === "life4" && (
            <div>
              <p className={panelTitle}>Life insurance &middot; Step 4 of 5: What you already have</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="md:col-span-2"><label className={labelCls} htmlFor="p-existing">Existing coverage + savings ($)</label><input id="p-existing" type="number" className={inputCls} placeholder="0" value={existing || ""} onChange={(e) => setExisting(Number(e.target.value))} /></div>
              </div>
            </div>
          )}
          {/* Life 5 */}
          {current === "life5" && (
            <div>
              <p className={panelTitle}>Life insurance &middot; Step 5 of 5: Your rate</p>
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
            </div>
          )}

          {/* Needs */}
          {current === "needs" && (
            <div>
              <p className={panelTitle}>Plan your full insurance picture</p>
              <p className="text-charcoal/70 text-sm mb-4">Most people stop here. Select anything else you&apos;d like to plan for:</p>
              <div className="space-y-3">
                {[
                  { id: "n-di", on: diNeeded, set: setDiNeeded, t: "Disability Income", d: "If you became sick or injured and couldn't work, how much monthly income would you need to keep your family going?" },
                  { id: "n-ltc", on: ltcNeeded, set: setLtcNeeded, t: "Long-Term Care", d: "Have you addressed long-term care? How much would you need monthly for in-home care, assisted living, or nursing care?" },
                  { id: "n-ann", on: annNeeded, set: setAnnNeeded, t: "Guaranteed Retirement Income", d: "Would you like extra guaranteed income in retirement, so you never run out no matter how long you live?" },
                ].map((o) => (
                  <label key={o.id} className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer ${o.on ? "border-gold bg-gold/10" : "border-navy/15 bg-white"}`}>
                    <input type="checkbox" className="mt-1 accent-gold" checked={o.on} onChange={(e) => o.set(e.target.checked)} />
                    <span>
                      <span className="block font-semibold text-navy">{o.t}</span>
                      <span className="block text-sm text-charcoal/70">{o.d}</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* DI */}
          {current === "di" && (
            <div>
              <p className={panelTitle}>Disability Income &middot; Monthly benefit</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div><label className={labelCls} htmlFor="d-income">Annual income ($)</label><input id="d-income" type="number" className={inputCls} value={dIncome || ""} onChange={(e) => setDIncome(Number(e.target.value))} /></div>
                <div><label className={labelCls} htmlFor="d-pct">% of income to replace: {dPct}%</label><input id="d-pct" type="range" min={40} max={70} className="w-full accent-gold" value={dPct} onChange={(e) => setDPct(Number(e.target.value))} /></div>
                <div><label className={labelCls} htmlFor="d-existing">Existing monthly coverage ($, employer + SSDI)</label><input id="d-existing" type="number" className={inputCls} placeholder="0" value={dExisting || ""} onChange={(e) => setDExisting(Number(e.target.value))} /></div>
                <div>
                  <label className={labelCls} htmlFor="d-period">How long would you need it?</label>
                  <select id="d-period" className={inputCls} value={dPeriod} onChange={(e) => setDPeriod(Number(e.target.value))}>
                    <option value={2}>2 years</option>
                    <option value={5}>5 years</option>
                    <option value={10}>10 years</option>
                    <option value={65}>Until age 65</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* LTC */}
          {current === "ltc" && (
            <div>
              <p className={panelTitle}>Long-Term Care &middot; Your care costs</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className={labelCls} htmlFor="l-type">Type of care you&apos;d want</label>
                  <select id="l-type" className={inputCls} value={lType} onChange={(e) => setLType(Number(e.target.value))}>
                    <option value={6483}>In-home care / home health aide</option>
                    <option value={5900}>Assisted living</option>
                    <option value={9277}>Nursing home (semi-private)</option>
                    <option value={10646}>Nursing home (private)</option>
                  </select>
                </div>
                <div><label className={labelCls} htmlFor="l-years">Years of care to fund: {lYears}</label><input id="l-years" type="range" min={2} max={5} className="w-full accent-gold" value={lYears} onChange={(e) => setLYears(Number(e.target.value))} /></div>
                <div><label className={labelCls} htmlFor="l-existing">Existing coverage / savings ($, optional)</label><input id="l-existing" type="number" className={inputCls} placeholder="0" value={lExisting || ""} onChange={(e) => setLExisting(Number(e.target.value))} /></div>
                <div><label className={labelCls} htmlFor="l-inflation">Inflation: {lInflation}%</label><input id="l-inflation" type="range" min={3} max={5} className="w-full accent-gold" value={lInflation} onChange={(e) => setLInflation(Number(e.target.value))} /></div>
              </div>
            </div>
          )}

          {/* Annuity */}
          {current === "ann" && (
            <div>
              <p className={panelTitle}>Guaranteed Retirement Income &middot; Your income goal</p>
              <div className="grid md:grid-cols-2 gap-5">
                <div><label className={labelCls} htmlFor="a-retire">Age you&apos;d start retirement income</label><input id="a-retire" type="number" min={55} max={75} className={inputCls} value={aRetire || ""} onChange={(e) => setARetire(Number(e.target.value))} /></div>
                <div><label className={labelCls} htmlFor="a-target">Monthly income you&apos;d like in retirement ($)</label><input id="a-target" type="number" className={inputCls} value={aTarget || ""} onChange={(e) => setATarget(Number(e.target.value))} /></div>
                <div className="md:col-span-2"><label className={labelCls} htmlFor="a-guaranteed">Guaranteed income you already have ($/month, Social Security + pension)</label><input id="a-guaranteed" type="number" className={inputCls} placeholder="0" value={aGuaranteed || ""} onChange={(e) => setAGuaranteed(Number(e.target.value))} /></div>
              </div>
            </div>
          )}

          {/* Summary */}
          {current === "summary" && (
            <div>
              <p className={panelTitle}>Your full insurance picture</p>
              <div className="space-y-3">
                {summaryCards.map((c) => (
                  <div key={c.name} className="flex items-center justify-between bg-white rounded-xl p-4 border border-navy/10">
                    <div>
                      <div className="font-semibold text-navy">{c.name}</div>
                      <div className="text-xl font-bold text-navy">{c.val}</div>
                      <div className="text-xs text-charcoal/60">{c.sub}</div>
                    </div>
                    <div className="text-right text-sm font-medium text-sage">{c.prem}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 bg-white rounded-xl p-6 text-center border-2 border-gold">
                <h3 className="heading-serif text-xl text-navy mb-1">Estimated total protection cost</h3>
                <p className="heading-serif text-4xl text-navy">~${totalPremium.toLocaleString("en-US")}/month</p>
                <p className="text-charcoal/50 text-sm mt-2">
                  Estimates only, based on your answers. A real quote depends on underwriting. Life figures use verified 20-year
                  term rates for a healthy non-smoking {sex === "F" ? "female" : "male"} (September 2026).
                </p>
                <a href="/contact?product=life" className="btn btn-primary mt-5">Get My Full Quote</a>
              </div>
            </div>
          )}

          {/* Nav */}
          <div className="flex justify-between gap-3 mt-6">
            <button type="button" onClick={back} className={`btn btn-secondary ${stepIdx === 0 ? "invisible" : ""}`}>Back</button>
            {current !== "summary" && <button type="button" onClick={next} className="btn btn-primary">Next</button>}
          </div>
        </div>

        {/* Sticky result */}
        <aside className="md:sticky md:top-6 bg-navy text-white rounded-xl p-6 text-center">
          <p className="text-[0.72rem] uppercase tracking-widest text-white/70">Your insurance picture</p>
          <p className="heading-serif text-3xl text-gold my-2">{fmt(r.lifeRounded)}</p>
          <p className="text-white/85 text-sm">Life est. <span className="text-gold font-bold">{r.lifePrem !== null ? `~$${r.lifePrem}/month` : "$0"}</span></p>
          <div className="mt-4 text-left border-t border-white/15">
            {r.di && <p className="flex justify-between text-sm text-white/80 py-2 border-b border-white/10"><span>Disability</span><b className="text-gold">{fmt(r.di.benefit)}/mo</b></p>}
            {r.ltc && <p className="flex justify-between text-sm text-white/80 py-2 border-b border-white/10"><span>Long-term care</span><b className="text-gold">{fmt(r.ltc.gap)}</b></p>}
            {r.ann && <p className="flex justify-between text-sm text-white/80 py-2"><span>Annuity (lump)</span><b className="text-gold">{fmt(r.ann.premium)}</b></p>}
          </div>
        </aside>
      </div>
    </div>
  );
}
