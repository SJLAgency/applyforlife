'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// Floating bottom-right "Text us" affordance on applyforlife.com.
//
// Mirrors the placement pattern visitors are used to (bottom-right floating
// element, as on competitor sites) but routes to SMS instead of live chat, so
// it needs no staffing. Inbound texts flow into the existing SMS Reply Monitor
// (every 3 min) and are auto-logged to Zoho CRM Contact timeline Notes by
// sms_logger.py.
//
// NOTE: this number is SMS-only (Twilio). It must never be presented as a
// callable line. Voice goes to the office line 214-272-2769.

const SMS_TEL = '2147616434';
const SMS_DISPLAY = '(214) 761-6434';
const DISMISS_KEY = 'afl_textus_dismissed';

// Pages where a floating CTA would collide with an existing form or tool.
const HIDE_ON = ['/get-a-quote', '/contact', '/uw-tool', '/ezlifeapp'];

export default function TextUsButton() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      setDismissed(window.localStorage.getItem(DISMISS_KEY) === '1');
    } catch {
      /* storage blocked, show the button */
    }
  }, []);

  // Avoid rendering during hydration mismatch, and keep the home experience
  // clean on pages that already have a form.
  if (!mounted || dismissed) return null;
  if (HIDE_ON.some((p) => pathname?.startsWith(p))) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* ignore */
    }
  };

  const onTextClick = () => {
    try {
      // GA4 event via gtag when present (GTM/GA4 on this site).
      const w = window as unknown as { gtag?: (...a: unknown[]) => void };
      w.gtag?.('event', 'text_us_click', {
        event_category: 'engagement',
        event_label: 'floating_text_button',
        page_path: pathname,
      });
    } catch {
      /* analytics must never block the tap */
    }
  };

  return (
    <div
      className="fixed bottom-24 right-4 z-40 flex flex-col items-end gap-2 text-sm print:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {expanded && (
        <div className="bg-white rounded-xl shadow-2xl border border-navy/10 p-4 w-64 animate-fade-in-up">
          <p className="heading-serif text-lg text-navy mb-1">Text us</p>
          <p className="text-charcoal/70 text-xs leading-relaxed mb-3">
            Send us a message and a licensed professional will reply. No
            obligation, no phone tag.
          </p>
          <a
            href={`sms:${SMS_TEL}`}
            onClick={onTextClick}
            className="btn btn-gold w-full !py-2.5 !px-4"
          >
            Text {SMS_DISPLAY}
          </a>
          <p className="text-charcoal/50 text-[11px] leading-snug mt-3">
            Message and data rates may apply. Reply STOP to opt out. This line
            accepts text messages only.
          </p>
        </div>
      )}

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss text message button"
          className="w-6 h-6 rounded-full bg-navy/70 text-white/90 hover:bg-navy flex items-center justify-center text-xs leading-none shadow-md"
        >
          x
        </button>
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-label="Text us, opens message options"
          className="inline-flex items-center gap-2 rounded-full bg-gold text-white font-semibold uppercase tracking-wide text-xs px-4 py-3 shadow-xl hover:brightness-95 transition-all"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          Text Us
        </button>
      </div>
    </div>
  );
}
