"use client";

import { useState } from "react";

const STEPS = [
  {
    step: "01",
    title: "Tell Us About Your Business",
    short: "2 minutes, zero jargon",
    detail:
      "Share a few basics: which solution you need (key person, buy-sell funding, or loan collateral), who the key person is, and roughly how much coverage your business needs. That's it to start.",
    bullets: [
      "Which coverage fits: Key Person, Buy-Sell, or Loan Collateral",
      "Key person's role and approximate age",
      "Coverage amount you have in mind",
    ],
  },
  {
    step: "02",
    title: "Compare Top Carrier Rates",
    short: "We shop 30+ insurers for you",
    detail:
      "We do the legwork. Using the details you shared, we compare rates and terms from 30+ top carriers to find the best match for your specific business situation. You see options, not just one quote.",
    bullets: [
      "30+ carriers, one streamlined comparison",
      "Rates and terms tailored to your business",
      "No pressure, no obligation to buy",
    ],
  },
  {
    step: "03",
    title: "Apply & Get Covered",
    short: "Guided by a licensed pro",
    detail:
      "Once you pick a plan, our licensed team walks you through the application end to end. No jargon, no pressure. In many cases policies can issue within days.",
    bullets: [
      "Personal guidance from a licensed specialist",
      "Clear, jargon-free paperwork",
      "Policies can issue in as little as days",
    ],
  },
];

export default function HowItWorksSteps() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  const go = (dir: number) =>
    setActive((a) => Math.min(STEPS.length - 1, Math.max(0, a + dir)));

  return (
    <div className="max-w-4xl mx-auto">
      {/* Progress track */}
      <div className="flex items-center justify-between mb-10">
        {STEPS.map((s, i) => (
          <div key={s.step} className="flex items-center flex-1 last:flex-none">
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-current={active === i ? "step" : undefined}
              className={`w-12 h-12 rounded-full flex items-center justify-center heading-serif text-lg shrink-0 transition-all cursor-pointer ${
                active === i
                  ? "bg-gold text-navy ring-4 ring-gold/25"
                  : i < active
                  ? "bg-navy text-gold"
                  : "bg-white text-charcoal/40 border-2 border-charcoal/15 hover:border-gold/50"
              }`}
            >
              {i < active ? "✓" : s.step}
            </button>
            {i < STEPS.length - 1 && (
              <div
                className={`h-1 flex-1 mx-3 rounded-full ${
                  i < active ? "bg-navy" : "bg-charcoal/10"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Active step detail */}
      <div className="bg-cream rounded-2xl p-8 md:p-10 border border-navy/5 text-center">
        <div className="text-sm font-semibold uppercase tracking-widest text-gold mb-3">
          {step.short}
        </div>
        <h3 className="heading-serif text-2xl md:text-3xl text-navy mb-4">{step.title}</h3>
        <p className="text-charcoal/70 text-base leading-relaxed max-w-2xl mx-auto mb-6">
          {step.detail}
        </p>
        <ul className="max-w-lg mx-auto space-y-2 mb-8 text-left">
          {step.bullets.map((b) => (
            <li key={b} className="flex gap-2 text-charcoal/80 text-sm">
              <span className="text-gold shrink-0 mt-0.5">✓</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {/* CTA on every step — leads never hit a dead end */}
        <a
          href="/get-a-quote?utm_source=business-life-insurance&utm_medium=site-link"
          className="btn btn-primary text-base mb-5"
        >
          Get My Free Business Quote
        </a>

        {/* Nav */}
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={active === 0}
            className="btn btn-outline text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Back
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={active === STEPS.length - 1}
            className="btn btn-outline text-sm disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next Step →
          </button>
        </div>
      </div>

      {/* Inline clickable step list (mobile-friendly secondary nav) */}
      <div className="grid sm:grid-cols-3 gap-3 mt-8">
        {STEPS.map((s, i) => (
          <button
            key={s.step}
            type="button"
            onClick={() => setActive(i)}
            className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
              active === i
                ? "border-gold bg-gold/5"
                : "border-charcoal/10 hover:border-gold/40"
            }`}
          >
            <div className="heading-serif text-navy mb-1">{s.step}</div>
            <div className="text-sm font-semibold text-navy">{s.title}</div>
            <div className="text-xs text-charcoal/50 mt-1">{s.short}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
