"use client";

import Script from "next/script";
import { useState, useEffect, useRef } from "react";

const TURNSTILE_SITE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const COVERAGE_OPTIONS = [
  "$100,000",
  "$250,000",
  "$500,000",
  "$750,000",
  "$1,000,000",
  "$2,000,000",
  "$3,000,000+",
];

const TERM_OPTIONS = [
  "10 Year",
  "15 Year",
  "20 Year",
  "30 Year",
  "Permanent / Whole Life",
  "Not Sure",
];

const GENDER_OPTIONS = ["Male", "Female"];

const SMOKER_OPTIONS = ["No", "Yes"];

export default function KeyManQuoteForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    age: "",
    gender: "",
    smoker: "",
    coverageAmount: "",
    termLength: "",
    state: "",
    message: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    gclid: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  // Explicit SMS opt-in. Default false: implied or pre-checked consent does not
  // satisfy TCPA for marketing texts, so this must be ticked on purpose.
  const [smsConsent, setSmsConsent] = useState(false);
  // Anti-spam: honeypot (hidden, humans never fill it) + page-load timestamp.
  const [website, setWebsite] = useState("");
  const [pageLoadMs] = useState(() => Date.now());
  // Cloudflare Turnstile token (progressive: only when a site key is configured).
  const [cfToken, setCfToken] = useState("");
  const widgetRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);

  // Render Turnstile once its api.js is available. Skipped entirely when no
  // site key is configured so real users are never blocked mid-rollout.
  useEffect(() => {
    if (!TURNSTILE_SITE) return;
    const w = window as any;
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

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const utmFields = ["utm_source", "utm_medium", "utm_campaign", "gclid"];
    const captured: Record<string, string> = {};
    utmFields.forEach((field) => {
      const val = params.get(field);
      if (val) {
        captured[field] = val;
        sessionStorage.setItem(field, val);
      } else {
        const stored = sessionStorage.getItem(field);
        if (stored) captured[field] = stored;
      }
    });
    setFormData((prev) => ({ ...prev, ...captured }));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const payload: Record<string, unknown> = {
        ...formData,
        smsConsent,
        website,
        pageLoadMs,
      };
      if (cfToken) payload.cfTurnstileToken = cfToken;

      const resp = await fetch("/api/key-man-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await resp.json();
            if (resp.ok && data.success) {
              // Fire GA4 conversion so we can measure key-man lead volume.
              const gtag = (window as any).gtag;
              if (typeof gtag === "function") {
                gtag("event", "generate_lead", { form_id: "key-man-quote", product: "Key Person Insurance" });
              }
              // Fire Meta Pixel Lead event for retargeting + conversion.
              try {
                if (typeof (window as any).fbq === "function") {
                  (window as any).fbq("track", "Lead", { content_name: "Key Man Quote", content_category: "Business Life Insurance" });
                }
              } catch (_e) { /* noop */ }
              // Mark session as converted so the exit-intent popup never
              // covers someone who already submitted a quote.
              try {
                window.sessionStorage.setItem("afl_converted", "1");
              } catch (_e) { /* noop */ }
              setSuccess(true);
            } else {
              setError(data.error || "Something went wrong. Please try again.");
            }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="bg-sage/10 border-2 border-sage rounded-xl p-8 text-center">
        <span className="text-4xl">✅</span>
        <h3 className="heading-serif text-2xl text-navy mt-4 mb-2">
          Thank You! Your Quote Request Has Been Received.
        </h3>
        <p className="text-charcoal/70 max-w-md mx-auto">
          A licensed agent will review your key person insurance needs and reach out
          with your quote within 1 business day. If you need immediate assistance,
          call{" "}
          <a href="tel:2142722769" className="text-navy font-semibold underline hover:text-gold transition-colors">
            214-272-2769
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot: hidden from humans, bots fill it. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="firstName" className="block text-sm font-semibold text-navy mb-1.5">
            First Name *
          </label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            required
            value={formData.firstName}
            onChange={handleChange}
            placeholder="John"
            className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-semibold text-navy mb-1.5">
            Last Name *
          </label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            required
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Smith"
            className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
          />
        </div>
      </div>
      <div>
        <label htmlFor="company" className="block text-sm font-semibold text-navy mb-1.5">
          Company Name
        </label>
        <input
          type="text"
          id="company"
          name="company"
          value={formData.company}
          onChange={handleChange}
          placeholder="Acme Construction LLC"
          className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-navy mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="john@company.com"
            className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-navy mb-1.5">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="(214) 555-1234"
            className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
          />
        </div>
      </div>

      {/* ── Quote details (the person being insured) ── */}
      <div className="border-t border-gold/20 pt-5">
        <h4 className="heading-serif text-lg text-navy mb-4">
          About the Person Being Insured
        </h4>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="age" className="block text-sm font-semibold text-navy mb-1.5">
              Age *
            </label>
            <input
              type="number"
              id="age"
              name="age"
              required
              min={18}
              max={80}
              value={formData.age}
              onChange={handleChange}
              placeholder="45"
              className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
            />
          </div>
          <div>
            <label htmlFor="gender" className="block text-sm font-semibold text-navy mb-1.5">
              Gender *
            </label>
            <select
              id="gender"
              name="gender"
              required
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
            >
              <option value="">Select...</option>
              {GENDER_OPTIONS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="smoker" className="block text-sm font-semibold text-navy mb-1.5">
              Tobacco Use *
            </label>
            <select
              id="smoker"
              name="smoker"
              required
              value={formData.smoker}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
            >
              <option value="">Select...</option>
              {SMOKER_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="state" className="block text-sm font-semibold text-navy mb-1.5">
              State *
            </label>
            <input
              type="text"
              id="state"
              name="state"
              required
              maxLength={2}
              value={formData.state}
              onChange={handleChange}
              placeholder="TX"
              className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal uppercase"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-gold/20 pt-5">
        <h4 className="heading-serif text-lg text-navy mb-4">Coverage You're Considering</h4>
        <div className="grid sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="coverageAmount" className="block text-sm font-semibold text-navy mb-1.5">
              Coverage Amount *
            </label>
            <select
              id="coverageAmount"
              name="coverageAmount"
              required
              value={formData.coverageAmount}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
            >
              <option value="">Select...</option>
              {COVERAGE_OPTIONS.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="termLength" className="block text-sm font-semibold text-navy mb-1.5">
              Term Length *
            </label>
            <select
              id="termLength"
              name="termLength"
              required
              value={formData.termLength}
              onChange={handleChange}
              className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
            >
              <option value="">Select...</option>
              {TERM_OPTIONS.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy mb-1.5">
          Anything Else We Should Know? (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          placeholder="e.g., We're a 5-person construction company with an SBA loan..."
          className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal resize-y"
        />
      </div>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3 text-sm">
          {error}
        </div>
      )}
      {TURNSTILE_SITE ? (
        <div ref={widgetRef} className="cf-turnstile" data-sitekey={TURNSTILE_SITE} />
      ) : null}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id="kmq-sms"
          checked={smsConsent}
          onChange={(e) => setSmsConsent(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-gold"
        />
        <label htmlFor="kmq-sms" className="text-xs leading-relaxed text-charcoal/60">
          I consent to receive SMS messages from SJL Insurance Agency about my business
          insurance quote. Msg &amp; data rates may apply. Reply STOP to opt out. Consent is not
          a condition of purchase.
        </label>
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="btn btn-primary text-base w-full sm:w-auto disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Get My Free Key Man Life Quote →"}
      </button>
      <p className="text-xs text-charcoal/50 text-center">
        🔒 Your information is kept private. No obligation, no spam.
      </p>

      {TURNSTILE_SITE ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      ) : null}
    </form>
  );
}