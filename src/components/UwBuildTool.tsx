"use client";

import { useMemo, useState } from "react";
import { pennMutualBuildChart } from "@/data/uw/pennMutual";

const CLASSES = [
  { key: "preferredPlus", label: "Preferred Plus" },
  { key: "preferred", label: "Preferred" },
  { key: "select", label: "Select" },
  { key: "standard", label: "Standard" },
] as const;

export default function UwBuildTool() {
  const [feet, setFeet] = useState(5);
  const [inches, setInches] = useState(9);
  const [weight, setWeight] = useState(180);
  const [lostWeight, setLostWeight] = useState(false);
  const [loss, setLoss] = useState(0);
  const [checked, setChecked] = useState(false);

  const result = useMemo(() => {
    const heightIn = feet * 12 + inches;
    const row = pennMutualBuildChart.find((r) => r.heightIn === heightIn);
    // Guide rule: intentional weight loss in the past year means add back half
    // the loss before rating the build.
    const rated = lostWeight ? weight + Math.round(loss / 2) : weight;
    if (!row) return { outOfRange: true as const, heightIn, rated };
    const fits = CLASSES.map((c) => ({
      ...c,
      max: row[c.key] as number,
      ok: rated <= (row[c.key] as number),
    }));
    const best = fits.find((f) => f.ok) ?? null;
    const standard = row.standard;
    return {
      outOfRange: false as const,
      heightIn,
      rated,
      fits,
      best,
      overBy: rated - standard,
    };
  }, [feet, inches, weight, lostWeight, loss]);

  const prettyHeight = `${feet} ft ${inches} in`;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-gold/20 p-6">
        <h2 className="heading-serif text-xl text-navy mb-1">Build check</h2>
        <p className="text-sm text-charcoal/60 mb-5">
          Where does this applicant land on build alone? Carrier: Penn Mutual. Everything else
          (blood pressure, cholesterol, tobacco, driving, family history) moves the final class, so
          this is one input of several.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-navy mb-1.5">Feet</label>
            <select
              value={feet}
              onChange={(e) => {
                setFeet(Number(e.target.value));
                setChecked(true);
              }}
              className="w-full px-3 py-2.5 border border-gold/30 rounded-lg bg-cream/50 text-charcoal"
            >
              {[4, 5, 6].map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy mb-1.5">Inches</label>
            <select
              value={inches}
              onChange={(e) => {
                setInches(Number(e.target.value));
                setChecked(true);
              }}
              className="w-full px-3 py-2.5 border border-gold/30 rounded-lg bg-cream/50 text-charcoal"
            >
              {Array.from({ length: 12 }, (_, i) => i).map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy mb-1.5">Weight (lbs)</label>
            <input
              type="number"
              value={weight}
              min={50}
              max={700}
              onChange={(e) => {
                setWeight(Number(e.target.value));
                setChecked(true);
              }}
              className="w-full px-3 py-2.5 border border-gold/30 rounded-lg bg-cream/50 text-charcoal"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy mb-1.5">Lost weight?</label>
            <button
              type="button"
              onClick={() => {
                setLostWeight(!lostWeight);
                setChecked(true);
              }}
              className={`w-full px-3 py-2.5 rounded-lg border text-sm font-semibold transition-all ${
                lostWeight
                  ? "border-gold bg-gold/10 text-navy"
                  : "border-gold/20 bg-cream/50 text-charcoal/70"
              }`}
            >
              {lostWeight ? "Yes, in past year" : "No"}
            </button>
          </div>
        </div>

        {lostWeight && (
          <div className="mt-4 max-w-[12rem]">
            <label className="block text-sm font-semibold text-navy mb-1.5">
              Pounds lost
            </label>
            <input
              type="number"
              value={loss}
              min={0}
              max={300}
              onChange={(e) => setLoss(Number(e.target.value))}
              className="w-full px-3 py-2.5 border border-gold/30 rounded-lg bg-cream/50 text-charcoal"
            />
            <p className="text-xs text-charcoal/50 mt-1">Half the loss is added back in.</p>
          </div>
        )}
      </div>

      {checked && (
        <div className="bg-white rounded-xl border border-gold/20 p-6">
          {result.outOfRange ? (
            <p className="text-charcoal/80">
              {prettyHeight} is outside the published table (4 ft 8 in through 6 ft 6 in). Penn
              Mutual says to consult underwriting directly at that height.
            </p>
          ) : (
            <>
              <div className="flex flex-wrap items-baseline gap-3 mb-5">
                <span className="text-sm text-charcoal/60">
                  {prettyHeight}, rated at {result.rated} lbs
                </span>
                <span className="heading-serif text-2xl text-navy">
                  {result.best
                    ? `Build supports ${result.best.label} or below`
                    : "Over the Standard build limit"}
                </span>
              </div>

              {!result.best && (
                <p className="text-sm text-charcoal/70 mb-5">
                  {result.rated} lbs is {result.overBy} lbs over the Standard ceiling of{" "}
                  {result.fits[3].max} lbs. Penn Mutual would rate this as a table risk on build
                  alone, or you could look at a carrier with a looser build chart.
                </p>
              )}

              <div className="grid sm:grid-cols-4 gap-3">
                {result.fits.map((f) => (
                  <div
                    key={f.key}
                    className={`rounded-lg border p-4 ${
                      f.ok ? "border-sage bg-sage/10" : "border-charcoal/10 bg-cream/60"
                    }`}
                  >
                    <p className="font-semibold text-navy text-sm">{f.label}</p>
                    <p className="text-xs text-charcoal/60 mt-1">max {f.max} lbs</p>
                    <p className={`text-xs font-semibold mt-2 ${f.ok ? "text-sage" : "text-charcoal/40"}`}>
                      {f.ok ? "within limit" : `${result.rated - f.max} lbs over`}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs text-charcoal/50 mt-5 leading-relaxed">
                Penn Mutual term class labels are Preferred Plus, Preferred, Select, Standard.
                Permanent products use Preferred Plus, Preferred, Standard. Source: Penn Mutual
                Financial Professional Underwriting Guide, Height and Weight Table (guide dated
                05/01/2025). Verify against the current guide on Gateway before relying on it.
              </p>
            </>
          )}
        </div>
      )}

      <div className="bg-navy text-white rounded-xl p-6">
        <h3 className="heading-serif text-lg mb-2">Next on this tool</h3>
        <ul className="text-sm text-white/80 space-y-1.5">
          <li>Blood pressure, cholesterol, tobacco, driving and family history, across every carrier in the library</li>
          <li>Build charts for the rest of the carriers as their guides get loaded</li>
          <li>One combined verdict: best class per carrier, plus which carriers knock the case out</li>
        </ul>
      </div>

      <button
        type="button"
        onClick={async () => {
          await fetch("/api/uw-auth", { method: "DELETE" });
          window.location.reload();
        }}
        className="text-sm text-charcoal/60 underline hover:text-navy"
      >
        Sign out
      </button>
    </div>
  );
}
