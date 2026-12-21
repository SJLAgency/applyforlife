"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { US_STATES } from "@/data/usStates";
import { triage, effectiveFaceMax, type Ownership, type TriageInput } from "@/lib/noExamMatch";

// The server enforces Cloudflare Turnstile whenever TURNSTILE_SECRET_KEY is set
// in env. Without a client widget the submission is silently accepted and then
// DROPPED by the anti-spam gate, so the widget must render here too.
const TURNSTILE_SITE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const FACE_OPTIONS = [
  { value: 100000, label: "$100,000" },
  { value: 250000, label: "$250,000" },
  { value: 500000, label: "$500,000" },
  { value: 750000, label: "$750,000" },
  { value: 1000000, label: "$1 million" },
  { value: 2000000, label: "$2 million" },
  { value: 3000000, label: "$3 million" },
  { value: 5000000, label: "$5 million" },
  { value: 10000000, label: "$10 million" },
];

const TERM_OPTIONS = [10, 15, 20, 25, 30];

const money = (n: number) =>
  n <= 0 ? "no stated minimum" : "$" + n.toLocaleString("en-US");

const STEP_LABELS = ["About You", "Coverage", "Health"];

export default function EligibilityTriage() {
  const [step, setStep] = useState(0);
  const [age, setAge] = useState<number>(40);
  const [stateCode, setStateCode] = useState("TX");
  const [tobacco, setTobacco] = useState<boolean | null>(null);
  const [ownership, setOwnership] = useState<Ownership>("individual");
  const [usResident, setUsResident] = useState(true);
  const [face, setFace] = useState(500000);
  const [termYears, setTermYears] = useState(20);
  const [healthFlag, setHealthFlag] = useState<boolean | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [lead, setLead] = useState({ name: "", email: "", phone: "", website: "" });
  const [pageLoadMs, setPageLoadMs] = useState<string>("");
  const [cfToken, setCfToken] = useState("");
  // Explicit SMS opt-in. Default false: implied or pre-checked consent does not
  // satisfy TCPA for marketing texts, so this must be ticked on purpose.
  const [smsConsent, setSmsConsent] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);

  useEffect(() => {
    setPageLoadMs(String(Date.now()));
  }, []);

  // Render the Turnstile widget once Cloudflare's api.js is available. Skipped
  // entirely when the site key is not configured (progressive enablement).
  useEffect(() => {
    if (!TURNSTILE_SITE) return;
    const w = window as unknown as {
      turnstile?: {
        render: (
          el: HTMLElement,
          opts: {
            sitekey: string;
            callback: (t: string) => void;
            "expired-callback": () => void;
            "error-callback": () => void;
          }
        ) => void;
      };
    };
    let tries = 0;
    const attempt = () => {
      if (renderedRef.current) return;
      if (w.turnstile && widgetRef.current) {
        renderedRef.current = true;
        w.turnstile.render(widgetRef.current, {
          sitekey: TURNSTILE_SITE,
          callback: (token: string) => setCfToken(token),
          "expired-callback": () => setCfToken(""),
          "error-callback": () => setCfToken(""),
        });
      } else if (tries < 40) {
        tries += 1;
        setTimeout(attempt, 250);
      }
    };
    attempt();
    return () => {
      renderedRef.current = true;
    };
  }, []);

  const canAdvance =
    step === 0 ? tobacco !== null : step === 1 ? face > 0 : healthFlag !== null;

  const result = useMemo(() => {
    if (step < 3) return null;
    const input: TriageInput = {
      age,
      stateCode,
      face,
      termYears,
      tobacco: !!tobacco,
      ownership,
      usResident,
      healthFlag: !!healthFlag,
    };
    return triage(input);
  }, [step, age, stateCode, face, termYears, tobacco, ownership, usResident, healthFlag]);

  const input = {
    age,
    stateCode,
    face,
    termYears,
    tobacco: !!tobacco,
    ownership,
    usResident,
    healthFlag: !!healthFlag,
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const summary = [
      `No-exam eligibility check`,
      `Age ${age}, ${stateCode}, ${money(face)} ${termYears} year term`,
      `Tobacco: ${tobacco ? "yes" : "no"}; Ownership: ${ownership}; US resident: ${usResident ? "yes" : "no"}`,
      `Health condition screening: ${healthFlag ? "flagged for review" : "none reported"}`,
      `Preview lane: ${result?.lane ?? "n/a"}; programs matched: ${result?.totalMatches ?? 0}`,
    ].join(" | ");

    try {
      const resp = await fetch("/api/submit-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          product: "No Exam Life Insurance",
          message: summary,
          website: lead.website,
          pageLoadMs: Number(pageLoadMs) || 0,
          smsConsent,
          ...(cfToken ? { cfTurnstileToken: cfToken } : {}),
        }),
      });
      const data = await resp.json();
      if (resp.ok && data.success) setSubmitted(true);
      else setError(data.error || "Something went wrong. Please try again.");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // Only programs whose terms are published by the CARRIER are shown here.
  // Producer-only compilations feed the internal tool, never this page.
  const shownMatches = result ? result.matches.slice(0, 6) : [];

  const laneCopy: Record<string, { title: string; blurb: string; tone: string }> = {
    "no-exam-likely": {
      title: "You look like a strong fit for a no-exam program",
      blurb:
        "Based on your answers, several carriers on our shelf run fully accelerated underwriting with no labs and no medical exam for applicants like you. Final underwriting is always the carrier's call.",
      tone: "border-sage bg-sage/10",
    },
    "may-need-uw": {
      title: "Some no-exam paths are still open, with a caveat",
      blurb:
        "You may still qualify without an exam, but one of your answers moves you outside the fully automated programs. A licensed agent can tell you which carriers will still review you exam free.",
      tone: "border-gold bg-gold/10",
    },
    "needs-review": {
      title: "Let's have a licensed agent look at this one",
      blurb:
        "Your answers fall outside the automated no-exam programs we can preview here. That does not mean you cannot get coverage. It means a human needs to shop it for you.",
      tone: "border-gold bg-gold/10",
    },
  };

  return (
    <div className="bg-cream rounded-2xl border border-gold/20 p-6 md:p-10">
      {/* Progress */}
      <div className="flex items-center justify-center gap-2 md:gap-4 mb-8">
        {STEP_LABELS.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => i <= step && setStep(i)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold transition-all ${
                i === step
                  ? "bg-navy text-white"
                  : i < step
                    ? "bg-gold/20 text-navy"
                    : "bg-white text-charcoal/40 border border-charcoal/10"
              }`}
            >
              <span className="tabular-nums">{i + 1}</span>
              <span className="hidden sm:inline">{label}</span>
            </button>
            {i < STEP_LABELS.length - 1 && <span className="text-charcoal/20">/</span>}
          </div>
        ))}
      </div>

      {/* Step 1 */}
      {step === 0 && (
        <div className="max-w-xl mx-auto space-y-6 animate-fade-in-up">
          <h2 className="heading-serif text-2xl md:text-3xl text-navy text-center">
            Let's see what you qualify for
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="t-age" className="block text-sm font-semibold text-navy mb-1.5">
                Your age
              </label>
              <input
                id="t-age"
                type="number"
                min={18}
                max={80}
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
              />
            </div>
            <div>
              <label htmlFor="t-state" className="block text-sm font-semibold text-navy mb-1.5">
                State
              </label>
              <select
                id="t-state"
                value={stateCode}
                onChange={(e) => setStateCode(e.target.value)}
                className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
              >
                {US_STATES.map((s) => (
                  <option key={s.code} value={s.code}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-navy mb-2">
              Have you used tobacco or nicotine in the last 5 years?
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { v: true, l: "Yes" },
                { v: false, l: "No" },
              ].map((o) => (
                <button
                  key={String(o.v)}
                  type="button"
                  onClick={() => setTobacco(o.v)}
                  className={`px-4 py-3 rounded-lg border text-sm font-semibold transition-all ${
                    tobacco === o.v
                      ? "border-gold bg-gold/10 text-navy"
                      : "border-gold/20 bg-white text-charcoal/70 hover:border-gold/40"
                  }`}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-navy mb-2">
              Who will own the policy?
            </label>
            <div className="grid sm:grid-cols-3 gap-3">
              {(
                [
                  { v: "individual", l: "Me personally" },
                  { v: "trust", l: "A trust" },
                  { v: "business", l: "My business" },
                ] as { v: Ownership; l: string }[]
              ).map((o) => (
                <button
                  key={o.v}
                  type="button"
                  onClick={() => setOwnership(o.v)}
                  className={`px-3 py-3 rounded-lg border text-sm font-semibold transition-all ${
                    ownership === o.v
                      ? "border-gold bg-gold/10 text-navy"
                      : "border-gold/20 bg-white text-charcoal/70 hover:border-gold/40"
                  }`}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-navy mb-2">
              Are you a U.S. citizen or permanent resident?
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { v: true, l: "Yes" },
                { v: false, l: "No, or I am here on another visa" },
              ].map((o) => (
                <button
                  key={String(o.v)}
                  type="button"
                  onClick={() => setUsResident(o.v)}
                  className={`px-4 py-3 rounded-lg border text-sm font-semibold transition-all ${
                    usResident === o.v
                      ? "border-gold bg-gold/10 text-navy"
                      : "border-gold/20 bg-white text-charcoal/70 hover:border-gold/40"
                  }`}
                >
                  {o.l}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 2 */}
      {step === 1 && (
        <div className="max-w-xl mx-auto space-y-6 animate-fade-in-up">
          <h2 className="heading-serif text-2xl md:text-3xl text-navy text-center">
            How much coverage are you after?
          </h2>
          <div>
            <label className="block text-sm font-semibold text-navy mb-2">Face amount</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {FACE_OPTIONS.map((o) => (
                <button
                  key={o.value}
                  type="button"
                  onClick={() => setFace(o.value)}
                  className={`px-3 py-3 rounded-lg border text-sm font-semibold transition-all ${
                    face === o.value
                      ? "border-gold bg-gold/10 text-navy"
                      : "border-gold/20 bg-white text-charcoal/70 hover:border-gold/40"
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-navy mb-2">Term length</label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {TERM_OPTIONS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTermYears(t)}
                  className={`px-3 py-3 rounded-lg border text-sm font-semibold transition-all ${
                    termYears === t
                      ? "border-gold bg-gold/10 text-navy"
                      : "border-gold/20 bg-white text-charcoal/70 hover:border-gold/40"
                  }`}
                >
                  {t} yr
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs text-charcoal/50 text-center">
            Not sure how much you need?{" "}
            <Link href="/life-insurance/how-much-do-i-need" className="text-navy underline">
              Use the coverage calculator
            </Link>
            .
          </p>
        </div>
      )}

      {/* Step 3 */}
      {step === 2 && (
        <div className="max-w-xl mx-auto space-y-6 animate-fade-in-up">
          <h2 className="heading-serif text-2xl md:text-3xl text-navy text-center">
            One health question
          </h2>
          <p className="text-sm text-charcoal/70 text-center">
            In the last 10 years, have you been diagnosed with or treated for any of the
            following: heart disease, heart attack, stroke, cancer, COPD or emphysema,
            insulin dependent diabetes, or organ transplant?
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { v: false, l: "No, none of those" },
              { v: true, l: "Yes, one or more" },
            ].map((o) => (
              <button
                key={String(o.v)}
                type="button"
                onClick={() => setHealthFlag(o.v)}
                className={`px-4 py-3 rounded-lg border text-sm font-semibold transition-all ${
                  healthFlag === o.v
                    ? "border-gold bg-gold/10 text-navy"
                    : "border-gold/20 bg-white text-charcoal/70 hover:border-gold/40"
                }`}
              >
                {o.l}
              </button>
            ))}
          </div>
          <p className="text-xs text-charcoal/50 text-center">
            A yes here does not disqualify you. Plenty of people with a health history still get
            approved.
          </p>
        </div>
      )}

      {/* Navigation */}
      {step < 3 && (
        <div className="flex items-center justify-between mt-10 max-w-xl mx-auto">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className={`btn text-charcoal/70 hover:text-navy ${step === 0 ? "invisible" : ""}`}
          >
            Back
          </button>
          <button
            type="button"
            disabled={!canAdvance}
            onClick={() => setStep((s) => Math.min(3, s + 1))}
            className="btn btn-primary text-base disabled:opacity-40"
          >
            {step === 2 ? "See My Options" : "Next"}
          </button>
        </div>
      )}

      {/* Result */}
      {step === 3 && result && (
        <div className="animate-fade-in-up">
          <div className={`rounded-xl border-2 p-6 md:p-8 text-center ${laneCopy[result.lane].tone}`}>
            <h2 className="heading-serif text-2xl md:text-3xl text-navy mb-3">
              {laneCopy[result.lane].title}
            </h2>
            <p className="text-charcoal/80 max-w-2xl mx-auto">{laneCopy[result.lane].blurb}</p>
          </div>

          {result.totalMatches > 0 && (
            <div className="mt-8">
              <h3 className="heading-serif text-xl text-navy mb-1">
                {result.totalMatches}{" "}
                {result.totalMatches === 1 ? "program matches" : "programs match"} your profile
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {shownMatches.map((p, i) => {
                  const cap = effectiveFaceMax(p, age);
                  return (
                    <div
                      key={`${p.carrier}-${p.program}-${i}`}
                      className="bg-white rounded-xl border border-gold/20 p-5"
                    >
                      <p className="font-semibold text-navy">{p.carrier}</p>
                      <p className="text-sm text-gold font-semibold mb-2">{p.program}</p>
                      <p className="text-xs text-charcoal/70 mb-2">
                        {p.ageMin === 0 ? "All ages up to" : `Ages ${p.ageMin} to`} {p.ageMax}
                        {cap ? `, up to ${money(cap)}` : ""}
                      </p>
                      {p.processing && (
                        <p className="text-xs text-charcoal/60 leading-relaxed">{p.processing}</p>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="text-sm text-charcoal/60 mt-5">
                {result.totalMatches > shownMatches.length
                  ? `Plus ${result.totalMatches - shownMatches.length} more programs for your profile. `
                  : ""}
                These terms are published by the carriers themselves. We confirm current limits with
                the carrier before every application.
              </p>
            </div>
          )}

          {result.reasons.length > 0 && (
            <div className="mt-8 bg-white rounded-xl border border-gold/20 p-5">
              <h3 className="font-semibold text-navy mb-3">Worth knowing in your case</h3>
              <ul className="space-y-2">
                {result.reasons.map((r) => (
                  <li key={r} className="text-sm text-charcoal/70 flex gap-2">
                    <span className="text-gold">&#8226;</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Next step */}
          <div className="mt-10 grid lg:grid-cols-2 gap-6">
            <div className="bg-navy text-white rounded-xl p-6 flex flex-col">
              <h3 className="heading-serif text-xl mb-2">See real rates now</h3>
              <p className="text-white/80 text-sm mb-5 flex-1">
                Compare live pricing across the carriers on our shelf for {money(face)} of{" "}
                {termYears} year term coverage.
              </p>
              <a
                href="/get-a-quote?utm_source=no-exam-triage&utm_medium=site-link&utm_campaign=no-exam"
                className="btn btn-primary text-center"
              >
                Compare My Rates
              </a>
            </div>

            <div className="bg-white rounded-xl border border-gold/20 p-6">
              {submitted ? (
                <div className="text-center py-6">
                  <p className="text-3xl mb-3">&#9989;</p>
                  <h3 className="heading-serif text-xl text-navy mb-2">
                    Got it. An agent will reach out.
                  </h3>
                  <p className="text-sm text-charcoal/70">
                    We will confirm which no-exam programs you qualify for and what they cost. Need
                    it faster? Call{" "}
                    <a href="tel:2142722769" className="text-navy font-semibold underline">
                      214-272-2769
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="heading-serif text-xl text-navy">
                    Or have an agent confirm it
                  </h3>
                  <p className="text-sm text-charcoal/60">
                    We will verify your eligibility against current carrier guidelines. No
                    obligation.
                  </p>
                  <input
                    type="text"
                    name="website"
                    value={lead.website}
                    onChange={(e) => setLead({ ...lead, website: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={lead.name}
                    onChange={(e) => setLead({ ...lead, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal text-sm"
                  />
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      placeholder="Email"
                      value={lead.email}
                      onChange={(e) => setLead({ ...lead, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal text-sm"
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={lead.phone}
                      onChange={(e) => setLead({ ...lead, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal text-sm"
                    />
                  </div>
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
                      {error}
                    </div>
                  )}
                  {/* Cloudflare Turnstile widget + loader (only when configured) */}
                  {TURNSTILE_SITE && (
                    <>
                      <div ref={widgetRef} className="cf-turnstile" data-sitekey={TURNSTILE_SITE} />
                      <Script
                        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
                        strategy="afterInteractive"
                      />
                    </>
                  )}
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="et-sms"
                      checked={smsConsent}
                      onChange={(e) => setSmsConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 shrink-0 accent-gold"
                    />
                    <label htmlFor="et-sms" className="text-xs leading-relaxed text-charcoal/60">
                      I consent to receive SMS messages from SJL Insurance Agency about my
                      insurance quote. Msg &amp; data rates may apply. Reply STOP to opt out.
                      Consent is not a condition of purchase.
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn btn-primary w-full disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Confirm My Eligibility"}
                  </button>
                  <p className="text-xs text-charcoal/50 text-center">
                    By submitting you agree to be contacted by phone or email about insurance.
                    SMS is only ever sent if you tick the box above. Consent is not a condition of purchase.
                  </p>
                </form>
              )}
            </div>
          </div>

          <div className="flex justify-center mt-8">
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setSubmitted(false);
              }}
              className="text-sm text-navy underline hover:text-sage transition-colors"
            >
              Start over
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
