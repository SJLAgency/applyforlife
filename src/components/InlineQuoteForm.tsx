"use client";

import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";

const TURNSTILE_SITE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

/**
 * InlineQuoteForm, a compact lead capture for content pages.
 *
 * Why this exists: GA4 shows assistant-referred visitors (the AI Assistant
 * channel, chatgpt.com) landing on rates-by-age, coverage-amounts and the state
 * pages. Those pages carried no form at all, only a link to /get-a-quote, so a
 * visitor who arrived already convinced had to navigate again to convert. This
 * captures them where they land.
 *
 * Plumbing is deliberately identical to the contact page so both routes behave
 * the same way downstream:
 *  - posts to /api/submit-quote (the same route, same Zoho/webhook path)
 *  - merges the first-touch origin recorded by FirstVisitOrigin ("afl_first_origin")
 *    so a lead that entered on a state page from ChatGPT keeps that source
 *  - carries the same honeypot + min-submit-time anti-spam fields
 *  - Turnstile is progressive: rendered only when a site key exists, and the
 *    server only enforces it when its secret is set
 */
export default function InlineQuoteForm({
  product = "life",
  heading = "Get your exact rate",
  subheading = "Two minutes, no obligation, and a licensed agent does the comparing for you.",
  utmSource = "inline-form",
}: {
  product?: string;
  heading?: string;
  subheading?: string;
  utmSource?: string;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [pageLoadMs] = useState(() => Date.now()); // anti-spam min-submit-time
  const [cfToken, setCfToken] = useState("");
  const startedRef = useRef(false);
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

  function handleFirstInput() {
    if (startedRef.current) return;
    startedRef.current = true;
    const gtag = (window as any).gtag;
    if (typeof gtag === "function") {
      gtag("event", "form_start", { form_id: `inline-${utmSource}` });
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload: Record<string, any> = Object.fromEntries(data);
    payload.pageLoadMs = pageLoadMs;
    payload.product = payload.product || product;
    // SMS consent arrives as "yes" when the box is checked and is absent when it is
    // not. Normalize to a real boolean so the API route and the SMS gate can trust
    // it. Never inferred and never pre-checked.
    payload.smsConsent = payload.smsConsent === "yes" || payload.smsConsent === "on";

    // First-touch attribution, same shape as the contact page. A visitor who
    // landed on this page from an assistant and then scrolled would otherwise
    // report our own domain as the referrer.
    try {
      const first = JSON.parse(localStorage.getItem("afl_first_origin") || "null");
      let refDomain = "";
      if (document.referrer) {
        try {
          refDomain = new URL(document.referrer).hostname;
        } catch {
          refDomain = "";
        }
      }
      payload.referrer = (first && first.referrer) || document.referrer || "";
      payload.referrerDomain = (first && first.referrerDomain) || refDomain || "";
      payload.landingPage = (first && first.landingPage) || window.location.pathname || "";
      payload.utmSource = (first && first.utmSource) || utmSource;
      payload.utmMedium = (first && first.utmMedium) || "site-link";
      payload.utmCampaign = (first && first.utmCampaign) || "";
      payload.pagePath = window.location.pathname || "";
    } catch {
      /* attribution is best effort and must never block a submit */
    }

    if (cfToken) payload.cfTurnstileToken = cfToken;

    try {
      const res = await fetch("/api/submit-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Something went wrong. Please try again.");

      const gtag = (window as any).gtag;
      if (typeof gtag === "function") {
        gtag("event", "generate_lead", { form_id: `inline-${utmSource}`, product });
      }
      // Mark session as converted so the exit-intent popup never covers
      // someone who already submitted a quote.
      try {
        window.sessionStorage.setItem("afl_converted", "1");
      } catch (_e) { /* noop */ }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputCls =
    "w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-gold";

  if (submitted) {
    return (
      <div className="bg-white rounded-xl border border-navy/5 shadow-sm p-8 text-center">
        <div className="text-sage text-4xl mb-3">&#10003;</div>
        <h3 className="heading-serif text-2xl text-navy mb-3">Thanks, we&apos;ll be in touch</h3>
        <p className="text-charcoal/70">
          A licensed agent will review your details and reach out shortly with your numbers.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-navy/5 shadow-sm p-6 md:p-8">
      <h3 className="heading-serif text-2xl md:text-3xl text-navy mb-2">{heading}</h3>
      <p className="text-charcoal/70 text-sm md:text-base mb-6">{subheading}</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor={`iqf-name-${utmSource}`} className="block text-sm font-medium text-charcoal/70 mb-1">
              Name
            </label>
            <input
              id={`iqf-name-${utmSource}`}
              name="name"
              required
              autoComplete="name"
              onFocus={handleFirstInput}
              className={inputCls}
              placeholder="John Smith"
            />
          </div>
          <div>
            <label htmlFor={`iqf-phone-${utmSource}`} className="block text-sm font-medium text-charcoal/70 mb-1">
              Phone
            </label>
            <input
              id={`iqf-phone-${utmSource}`}
              name="phone"
              type="tel"
              autoComplete="tel"
              onFocus={handleFirstInput}
              className={inputCls}
              placeholder="(214) 555-1234"
            />
          </div>
        </div>
        <div>
          <label htmlFor={`iqf-email-${utmSource}`} className="block text-sm font-medium text-charcoal/70 mb-1">
            Email
          </label>
          <input
            id={`iqf-email-${utmSource}`}
            name="email"
            type="email"
            required
            autoComplete="email"
            onFocus={handleFirstInput}
            className={inputCls}
            placeholder="john@example.com"
          />
        </div>

        {/* Hidden product so the lead arrives tagged with what page it came from. */}
        <input type="hidden" name="product" value={product} />

        {/* Honeypot. Hidden from humans and from screen readers, never filled by hand. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`iqf-website-${utmSource}`}>Website</label>
          <input
            id={`iqf-website-${utmSource}`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        {TURNSTILE_SITE ? (
          <div ref={widgetRef} className="cf-turnstile" data-sitekey={TURNSTILE_SITE} />
        ) : null}

        {error ? <p className="text-sm text-red-600">{error}</p> : null}

        {/* SMS opt-in. Unchecked by default on purpose: consent must be an
            affirmative action, so nothing may pre-select it. Submitting without
            this box is completely fine, the lead just gets email only. */}
        <div className="flex items-start gap-3">
          <input
            type="checkbox"
            id={`iqf-sms-${utmSource}`}
            name="smsConsent"
            value="yes"
            className="mt-1 h-4 w-4 shrink-0 accent-gold"
          />
          <label htmlFor={`iqf-sms-${utmSource}`} className="text-xs leading-relaxed text-charcoal/60">
            I consent to receive SMS messages from SJL Insurance Agency about my insurance quote.
            Msg &amp; data rates may apply. Reply STOP to opt out. Consent is not a condition of purchase.
          </label>
        </div>

        <button type="submit" disabled={submitting} className="btn btn-primary w-full text-base">
          {submitting ? "Sending..." : "Get My Free Quote"}
        </button>

        <p className="text-center text-xs text-charcoal/50">
          Your information is kept private and secure. By submitting, you agree to be contacted
          about your quote request.
        </p>
      </form>

      {TURNSTILE_SITE ? (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js"
          strategy="afterInteractive"
        />
      ) : null}
    </div>
  );
}