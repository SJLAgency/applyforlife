"use client";

import { useState } from "react";

/**
 * InlineEmailCapture - a compact email-only lead form for blog post CTAs.
 * Posts to /api/email-capture (source="blog") which drops a Zoho Lead labeled
 * with the page, so a reader who finishes an article can hand over their email
 * without leaving the page. Low friction: one field.
 */
export default function InlineEmailCapture({
  title = "Get the quotes for your situation",
  subtitle = "Enter your email and we'll send you personalized life insurance quotes. No obligation, no spam.",
  buttonLabel = "Email Me the Quotes",
}: {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
}) {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const page = window.location.pathname || "/";
      let origin: any = {};
      try { origin = JSON.parse(localStorage.getItem("afl_first_origin") || "{}"); } catch { /* ignore */ }
      let liveRefDomain = "";
      if (document.referrer) { try { liveRefDomain = new URL(document.referrer).hostname; } catch { /* ignore */ } }
      const resp = await fetch("/api/email-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email, source: "blog", page,
          referrer: document.referrer || origin.referrer || "",
          referrerDomain: liveRefDomain || origin.referrerDomain || "",
          landingPage: window.location.pathname || origin.landingPage || "",
        }),
      });
      const data = await resp.json();
      if (resp.ok && data.success) {
        setDone(true);
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="text-center py-2">
        <div className="text-3xl mb-2">✅</div>
        <p className="text-navy font-semibold">You&apos;re all set!</p>
        <p className="text-charcoal/70 text-sm mt-1">
          We&apos;ll email your quotes shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          aria-label="Email address"
          className="flex-1 px-4 py-3 border border-gold/30 rounded-lg bg-white focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
        />
        <button
          type="submit"
          disabled={submitting}
          className="btn btn-primary disabled:opacity-60"
        >
          {submitting ? "Sending..." : buttonLabel}
        </button>
      </div>
      {error && <p className="text-xs text-red-600 mt-2">{error}</p>}
      <p className="text-xs text-charcoal/50 mt-3">
        No obligation. No spam. Unsubscribe anytime.
      </p>
    </form>
  );
}
