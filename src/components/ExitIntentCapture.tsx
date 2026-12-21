"use client";

import { useEffect, useRef, useState } from "react";

/**
 * ExitIntentCapture - a lightweight email-only lead popup.
 *
 * Triggers:
 *  - Desktop: when the mouse leaves the top of the viewport (exit intent).
 *  - Mobile / no-mouse: after a delay (default 30s) if the visitor is still
 *    on the page and hasn't already given us a lead.
 *
 * Shows only once per browser session (sessionStorage). Submitting or
 * dismissing stores the flag so we never nag the same visitor. Captures just
 * the email (low friction) and posts to /api/email-capture, which drops a
 * Zoho Lead labeled with the page + source so the follow-up pipeline can
 * pick it up.
 */
export default function ExitIntentCapture({
  delayMs = 30000,
  title = "Don't lose your quote.",
  subtitle = "Get the life insurance quotes for your situation sent straight to your inbox. No phone call required.",
  buttonLabel = "Email Me the Quotes",
  source = "exit-intent",
}: {
  delayMs?: number;
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  source?: string;
}) {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const armed = useRef(false);

  useEffect(() => {
    // Respect user preference / branding opt-outs
    const storageKey = "afl_exit_capture";
    let shown = false;
    try {
      shown = window.sessionStorage.getItem(storageKey) === "1";
    } catch {
      /* private mode */
    }
    if (shown) return;

    const path = window.location.pathname || "/";
    // Pages that already carry the primary conversion tool/form. On these we
    // use a gentler timer (later + only if the visitor scrolled/engaged) so a
    // visitor mid-way through the quoter or form is never interrupted, but the
    // popup still gets a chance to fire for visitors who read and leave.
    const formPages = [
      "/get-a-quote",
      "/key-man-insurance",
      "/business-life-insurance",
      "/danielagency",
      "/contact",
      "/insurance-planner",
    ];
    const onFormPage = formPages.includes(path);

    // Never interrupt someone currently typing in a field
    const isTyping = () => {
      const el = document.activeElement;
      return !!el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA");
    };

    // Skip if the visitor already converted (submitted a quote form this
    // session) — the inline forms mark this on success.
    const alreadyConverted = () => {
      try {
        return (
          window.sessionStorage.getItem("afl_converted") === "1" ||
          window.sessionStorage.getItem("afl_exit_capture") === "1"
        );
      } catch {
        return false;
      }
    };

    const fire = () => {
      if (armed.current) return; // already fired once
      if (isTyping()) return; // don't interrupt active form entry
      if (alreadyConverted()) return; // don't nag after conversion
      armed.current = true;
      setShow(true);
    };

    // Desktop: exit intent (mouse leaves top of viewport)
    const onMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !e.relatedTarget) {
        fire();
      }
    };
    // Mobile/content fallback: show after a delay if the visitor has engaged
    // (scrolled at least once). Works on form pages too, but with a longer
    // delay so it never interrupts someone at the start of the form.
    let hasScrolled = false;
    const onScroll = () => {
      hasScrolled = true;
    };
    const timerDelay = onFormPage ? Math.max(delayMs, 60000) : delayMs;
    const timer = window.setTimeout(() => {
      if (hasScrolled || document.body.scrollHeight <= window.innerHeight) {
        fire();
      }
    }, timerDelay);

    const onUnload = () => {
      try {
        window.sessionStorage.setItem(storageKey, "1");
      } catch {
        /* ignore */
      }
    };

    document.addEventListener("mouseout", onMouseOut);
    document.addEventListener("scroll", onScroll);
    window.addEventListener("beforeunload", onUnload);

    return () => {
      document.removeEventListener("mouseout", onMouseOut);
      document.removeEventListener("scroll", onScroll);
      window.removeEventListener("beforeunload", onUnload);
      window.clearTimeout(timer);
    };
  }, [delayMs]);

  const markShown = () => {
    try {
      window.sessionStorage.setItem("afl_exit_capture", "1");
    } catch {
      /* ignore */
    }
  };

  const handleDismiss = () => {
    markShown();
    setShow(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const page = window.location.pathname || "/";
      // Merge first-touch attribution so an AI-assistant/social/paid visitor is
      // still correctly labeled even if they navigated internally first.
      let origin: any = {};
      try { origin = JSON.parse(localStorage.getItem("afl_first_origin") || "{}"); } catch { /* ignore */ }
      let liveRefDomain = "";
      if (document.referrer) { try { liveRefDomain = new URL(document.referrer).hostname; } catch { /* ignore */ } }
      const resp = await fetch("/api/email-capture", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email, source, page,
          referrer: document.referrer || origin.referrer || "",
          referrerDomain: liveRefDomain || origin.referrerDomain || "",
          landingPage: window.location.pathname || origin.landingPage || "",
        }),
      });
      const data = await resp.json();
      if (resp.ok && data.success) {
        markShown();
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

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60 p-4"
      onClick={handleDismiss}
      role="dialog"
      aria-modal="true"
      aria-label="Get rates by email"
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-navy text-white px-6 py-5 relative">
          <button
            onClick={handleDismiss}
            aria-label="Close"
            className="absolute top-3 right-4 text-white/60 hover:text-white text-2xl leading-none"
          >
            &times;
          </button>
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-gold mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" /> Free Quotes
          </div>
          <h2 className="heading-serif text-2xl leading-tight">{title}</h2>
        </div>
        <div className="px-6 py-6">
          {done ? (
            <div className="text-center py-4">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="heading-serif text-xl text-navy mb-2">
                You&apos;re all set!
              </h3>
              <p className="text-charcoal/70 text-sm">
                We&apos;ll email your rates shortly. In the meantime, you can
                call us anytime at 214-272-2769.
              </p>
            </div>
          ) : (
            <>
              <p className="text-charcoal/70 text-sm leading-relaxed mb-5">
                {subtitle}
              </p>
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  aria-label="Email address"
                  className="w-full px-4 py-3 border border-gold/30 rounded-lg bg-cream/50 focus:outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 text-charcoal"
                />
                {error && (
                  <p className="text-xs text-red-600">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary w-full disabled:opacity-60"
                >
                  {submitting ? "Sending..." : buttonLabel}
                </button>
              </form>
              <p className="text-center text-xs text-charcoal/50 mt-4">
                No obligation. No spam. Unsubscribe anytime.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
