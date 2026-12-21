"use client";

import { useEffect } from "react";

/**
 * FirstVisitOrigin, mounted sitewide (root layout). On the FIRST page a visitor
 * loads in a session, it records the true acquisition origin (external referrer,
 * landing path, UTM/gclid params) into localStorage under "afl_first_origin".
 *
 * Why this exists: a visitor who arrives from Google onto a state/blog page and
 * then navigates internally to the EZLife form would otherwise only report our
 * own domain as referrer, losing the search engine / campaign that actually sent
 * them. Recording the first page of the session and having the EZLife form merge
 * it in preserves that real first-touch attribution. Key "afl_first_origin" is
 * never overwritten within the same session (best-effort; expiry via timestamp).
 */
export default function FirstVisitOrigin() {
  useEffect(() => {
    try {
      if (typeof window === "undefined") return;
      // Session gate: only the first page load in a session writes the record.
      // Treat records older than 30 min as a new session.
      const existingRaw = localStorage.getItem("afl_first_origin");
      if (existingRaw) {
        try {
          const ex = JSON.parse(existingRaw);
          const ageMs = Date.now() - (ex.ts || 0);
          if (ex.referrer || ex.utmSource || ex.landingPage) {
            if (ageMs < 30 * 60 * 1000) return; // same session, keep first
          }
        } catch { /* fall through and rewrite */ }
      }

      const params = new URLSearchParams(window.location.search);
      const utmKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
      const utm: Record<string, string> = {};
      for (const k of utmKeys) {
        const v = params.get(k);
        if (v) utm[k] = v;
      }
      let referrerDomain = "";
      if (document.referrer) {
        try { referrerDomain = new URL(document.referrer).hostname; } catch { /* ignore */ }
      }
      const record = {
        referrer: document.referrer || "",
        referrerDomain,
        landingPage: window.location.pathname || "",
        landingUrl: window.location.href.slice(0, 500) || "",
        utmSource: utm["utm_source"] || "",
        utmMedium: utm["utm_medium"] || "",
        utmCampaign: utm["utm_campaign"] || "",
        utmTerm: utm["utm_term"] || "",
        utmContent: utm["utm_content"] || "",
        gclid: utm["gclid"] || "",
        fbclid: utm["fbclid"] || "",
        ts: Date.now(),
      };
      // Only persist when there is something meaningful (external ref or UTM).
      // A blank first page (direct entry) should not mask a later attributed page.
      const meaningful =
        (record.referrer && !/applyforlife\.com$/.test(referrerDomain)) ||
        !!(record.utmSource || record.gclid || record.fbclid);
      if (meaningful) {
        localStorage.setItem("afl_first_origin", JSON.stringify(record));
      }
    } catch { /* localStorage can throw in private mode; best-effort */ }
  }, []);

  return null;
}
