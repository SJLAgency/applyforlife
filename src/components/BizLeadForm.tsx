"use client";

import Script from "next/script";
import { useState, useEffect, useRef } from "react";

const TURNSTILE_SITE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

export default function BizLeadForm({
  defaultProduct,
}: {
  defaultProduct?: string;
} = {}) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    company: "",
    productInterest: defaultProduct || "Not Sure, Need Advice",
    message: "",
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    gclid: "",
  });
  const [submitting, setSubmitting] = useState(false);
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

      const resp = await fetch("/api/biz-lead-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await resp.json();
            if (resp.ok && data.success) {
                          // Fire GA4 conversion so we can measure business lead volume.
                          const gtag = (window as any).gtag;
                          if (typeof gtag === "function") {
                            gtag("event", "generate_lead", { form_id: "biz-lead", product: formData.productInterest });
                          }
                          // Fire Meta Pixel Lead event for retargeting + conversion.
                          try {
                            if (typeof (window as any).fbq === "function") {
                              (window as any).fbq("track", "Lead", { content_name: "Business Life Insurance", content_category: "Business Life Insurance" });
                            }
                          } catch (_e) { /* noop */ }
                          // Lead captured in Zoho as a Contact. Send them straight to the quote
                          // page to get their actual rate.
                          window.location.href = "/get-a-quote";
                        } else {
              setError(data.error || "Something went wrong. Please try again.");
            }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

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
      <div>
        <label className="block text-sm font-semibold text-navy mb-3">
          I'm Interested In
        </label>
        <div className="space-y-2">
          {[
            { value: "Key Person Insurance", label: "Key Person Insurance" },
            { value: "Buy-Sell Agreement Funding", label: "Buy-Sell Agreement Funding" },
            { value: "Business Loan Protection", label: "Business Loan Protection" },
            { value: "Not Sure, Need Advice", label: "Not Sure, I Need Advice" },
          ].map((opt) => (
            <label
              key={opt.value}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border cursor-pointer transition-all ${
                formData.productInterest === opt.value
                  ? "border-gold bg-gold/5"
                  : "border-gold/20 bg-cream/50 hover:border-gold/40"
              }`}
            >
              <input
                type="radio"
                name="productInterest"
                value={opt.value}
                checked={formData.productInterest === opt.value}
                onChange={handleChange}
                className="w-4 h-4 text-gold accent-gold"
              />
              <span className="text-sm text-charcoal">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-navy mb-1.5">
          Tell Me About Your Business (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          value={formData.message}
          onChange={handleChange}
          placeholder="e.g., We're a 5-person construction company with an SBA loan and two partners..."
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
          id="biz-sms"
          checked={smsConsent}
          onChange={(e) => setSmsConsent(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-gold"
        />
        <label htmlFor="biz-sms" className="text-xs leading-relaxed text-charcoal/60">
          I consent to receive SMS messages from SJL Insurance Agency about my business
          insurance review. Msg &amp; data rates may apply. Reply STOP to opt out. Consent is not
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