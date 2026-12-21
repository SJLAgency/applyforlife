"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState, type FormEvent } from "react";

const TURNSTILE_SITE = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

const PRODUCT_LABELS: Record<string, string> = {
  disability: "Disability Income",
  "long-term-care": "Long-Term Care",
  annuities: "Annuities",
  life: "Life / Full Coverage",
};

const PRODUCT_DEFAULT_MESSAGE: Record<string, string> = {
  disability: "I'm interested in Disability Income insurance.",
  "long-term-care": "I'm interested in Long-Term Care insurance.",
  annuities: "I'm interested in Annuities / guaranteed retirement income.",
  life: "I'd like a free life insurance quote.",
};

export default function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [product, setProduct] = useState("");
  const [prefill, setPrefill] = useState("");
  const [pageLoadMs] = useState(() => Date.now()); // anti-spam min-submit-time
  const [cfToken, setCfToken] = useState("");
  const [cfReady, setCfReady] = useState(false);
  const widgetRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("product") || "";
    setProduct(p);
    let msg = "";
    try {
      msg = sessionStorage.getItem("plannerSummary") || "";
    } catch (e) {}
    if (msg) {
      setPrefill(msg);
    } else if (p && PRODUCT_DEFAULT_MESSAGE[p]) {
      setPrefill(PRODUCT_DEFAULT_MESSAGE[p]);
    }
  }, []);

  // Render the Turnstile widget once when the Cloudflare api.js becomes
  // available. The server only enforces Turnstile when TURNSTILE_SECRET_KEY
  // is set in env; if TURNSTILE_SITE is empty we skip entirely (progressive
  // enablement so real users are never blocked mid-rollout).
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
        setCfReady(true);
      } else if (tries < 40) {
        tries += 1;
        setTimeout(attempt, 250);
      }
    };
    attempt();
    return () => { renderedRef.current = true; };
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload: Record<string, any> = Object.fromEntries(data);
    payload.pageLoadMs = pageLoadMs;
    // Consent checkbox: "yes" when checked, absent when not. Normalize to a real
    // boolean so the API route and the SMS gate can trust it. Never inferred.
    payload.smsConsent = payload.smsConsent === "yes" || payload.smsConsent === "on";

    // First-touch attribution. Visitors often land on a state or blog page from
    // an external source and then navigate here, so document.referrer alone would
    // report our own domain. FirstVisitOrigin recorded the real entry point for
    // this session in localStorage; prefer that and fall back to the live referrer.
    try {
      const first = JSON.parse(localStorage.getItem("afl_first_origin") || "null");
      let refDomain = "";
      if (document.referrer) {
        try { refDomain = new URL(document.referrer).hostname; } catch { refDomain = ""; }
      }
      payload.referrer = (first && first.referrer) || document.referrer || "";
      payload.referrerDomain = (first && first.referrerDomain) || refDomain || "";
      payload.landingPage = (first && first.landingPage) || window.location.pathname || "";
      payload.utmSource = (first && first.utmSource) || "";
      payload.utmMedium = (first && first.utmMedium) || "";
      payload.utmCampaign = (first && first.utmCampaign) || "";
      payload.pagePath = window.location.pathname || "";
    } catch { /* attribution is best effort and must never block a submit */ }
    // Best-effort token. When TURNSTILE_SITE is unset, or the widget hasn't
    // produced a token yet (slow load), we still submit; the server only
    // blocks when IT has the secret configured, so keep the client/server
    // states in sync for a smooth rollout.
    if (cfToken) payload.cfTurnstileToken = cfToken;

    try {
      const res = await fetch("/api/submit-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Something went wrong. Please try again.");
      try { sessionStorage.removeItem("plannerSummary"); } catch (e) {}
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <section className="bg-cream py-20 md:py-28">
        <div className="container-main text-center max-w-xl animate-fade-in-up">
          <div className="text-sage text-5xl mb-4">✓</div>
          <h1 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            Thanks, We&apos;ll Be in Touch!
          </h1>
          <p className="text-charcoal/70 text-lg mb-8">
            A licensed agent will review your request and reach out shortly. In the meantime, feel free to call or email.
          </p>
          <Link href="/" className="btn btn-outline">
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

  const inputCls =
    "w-full rounded-lg border border-navy/15 bg-white px-3 py-2 text-navy focus:outline-none focus:ring-2 focus:ring-gold";
  const labelCls = "block text-sm font-medium text-charcoal/70 mb-1";

  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Ready to Get Started? Let&apos;s Talk.
          </h1>
          <p className="text-lg md:text-xl text-white/80">
            Free quotes. No obligation. Real advice.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <div className="grid lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* Quote Form */}
            <div className="lg:col-span-2 bg-white rounded-xl p-8 shadow-sm border border-navy/5">
              {product && PRODUCT_LABELS[product] && (
                <div className="mb-6 p-4 bg-gold/10 border border-gold/40 rounded-lg">
                  <p className="font-semibold text-navy">
                    You&apos;re requesting a {PRODUCT_LABELS[product]} quote
                  </p>
                  <p className="text-sm text-charcoal/70 mt-1">
                    Fill out the form and we&apos;ll get you an accurate, no-obligation quote.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelCls} htmlFor="c-name">Full name</label>
                    <input id="c-name" name="name" required className={inputCls} placeholder="John Smith" />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="c-phone">Phone</label>
                    <input id="c-phone" name="phone" type="tel" className={inputCls} placeholder="(214) 555-1234" />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls} htmlFor="c-email">Email</label>
                    <input id="c-email" name="email" type="email" required className={inputCls} placeholder="john@example.com" />
                  </div>
                </div>
                <input type="hidden" name="product" value={product || "life"} />
                {/* Honeypot: hidden from humans; a bot auto-filling every
                    field trips it and the API silently drops the request. */}
                <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", top: "-9999px", width: 1, height: 1, overflow: "hidden" }}>
                  <label htmlFor="c-website">Website</label>
                  <input id="c-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                </div>
                <div>
                  <label className={labelCls} htmlFor="c-message">Tell us about your needs</label>
                  <textarea id="c-message" name="message" rows={6} className={inputCls} defaultValue={prefill} placeholder="Tell us about your insurance needs..." />
                </div>
                {/* Cloudflare Turnstile — invisible managed widget renders here */}
                {TURNSTILE_SITE && (
                  <div ref={widgetRef} className="cf-turnstile" data-sitekey={TURNSTILE_SITE} />
                )}
                {/* SMS opt-in. Deliberately INSIDE the form and unchecked by
                    default. The previous version of this box sat outside the
                    <form>, had no name attribute, and was pre-checked, so it
                    collected nothing while looking compliant. A pre-selected
                    consent box is both a TCPA risk and a known cause of A2P
                    campaign rejection. Submitting without it is fine. */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="c-sms"
                    name="smsConsent"
                    value="yes"
                    className="mt-1 h-4 w-4 shrink-0 accent-gold"
                  />
                  <label htmlFor="c-sms" className="text-xs leading-relaxed text-charcoal/60">
                    I consent to receive SMS messages from SJL Insurance Agency regarding my insurance quote at the phone number I provide. Message frequency varies (1-10 msgs/mo). Message &amp; data rates may apply. Reply HELP for help, STOP to opt out. Consent is not a condition of purchase.{" "}
                    <a href="/privacy" className="text-gold underline">Privacy Policy</a> |{" "}
                    <a href="/terms" className="text-gold underline">Terms</a>
                  </label>
                </div>
                <button type="submit" disabled={submitting} className="btn btn-primary w-full">
                  {submitting ? "Sending..." : "Get My Quote"}
                </button>
                {error && <p className="text-red-600 text-sm">{error}</p>}
              </form>

              {/* Cloudflare Turnstile loader — only loads when keys configured */}
              {TURNSTILE_SITE && (
                <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="afterInteractive" />
              )}

              <p className="text-center text-sm text-charcoal/50 mt-4">Your information is kept private and secure. By submitting, you agree to be contacted regarding your quote request.</p>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="heading-serif text-xl text-navy mb-4">ApplyForLife</h3>
                <div className="space-y-3 text-charcoal/70">
                  <a href="tel:2142722769" className="block text-navy font-semibold hover:text-gold transition-colors">214-272-2769</a>
                  <a href="mailto:applyforlife@sjlagency.com" className="block text-navy font-semibold hover:text-gold transition-colors">applyforlife@sjlagency.com</a>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-navy mb-3">Start Your Application</h4>
                <p className="text-sm text-charcoal/70 mb-3">Already have a quote? Apply online:</p>
                <a href="/ezlifeapp" className="btn btn-gold text-sm text-center w-full">
                  ✏️ Start Application
                </a>
              </div>

              <div>
                <h4 className="font-semibold text-navy mb-3">Business Hours</h4>
                <div className="space-y-1 text-charcoal/70 text-sm">
                  <p>Mon - Fri: 8:00 AM - 6:00 PM CST</p>
                  <p>Sat: By Appointment</p>
                  <p>Sun: Closed</p>
                </div>
              </div>

              <div className="bg-navy text-white rounded-xl p-6">
                <p className="heading-serif text-lg mb-2">Not sure what you need?</p>
                <p className="text-white/70 text-sm leading-relaxed">
                  No problem. We will listen to your situation and recommend the right coverage, no pressure, just honest advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
