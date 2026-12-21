"use client";

import { useEffect } from "react";

/**
 * QuoteTracking, captures UTM params + referrer when a visitor lands on
 * /get-a-quote, and stores them so we can attribute the lead to the page
 * that drove it (state pages, rates-by-age, social campaigns, etc).
 *
 * Storage: localStorage under "afl_quote_source". The CompuLife lead email
 * doesn't carry the referring page, so this is our page-level attribution
 * layer. The CompuLife pipeline (compulife_pipeline.py) reads this via the
 * lead's browser fingerprint is not available, instead, we log the source
 * on page load so any analytics (Vercel Analytics) sees it as a URL param.
 */
export default function QuoteTracking() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const utmSource = params.get("utm_source");
      const utmMedium = params.get("utm_medium");
      const utmCampaign = params.get("utm_campaign");
      const referrer = document.referrer || "";

      const source = {
        utm_source: utmSource,
        utm_medium: utmMedium,
        utm_campaign: utmCampaign,
        referrer,
        ts: new Date().toISOString(),
      };

      // Persist the most recent attribution (merge with existing)
      const existing = localStorage.getItem("afl_quote_source");
      const parsed = existing ? JSON.parse(existing) : {};
      const merged = { ...parsed, ...source };
      localStorage.setItem("afl_quote_source", JSON.stringify(merged));

      // Fire GA4 event for quote page landings (best-effort, no-op without GA4)
      const gtag = (window as any).gtag;
      if (typeof gtag === "function") {
        gtag("event", "quote_page_view", {
          utm_source: utmSource || "",
          utm_medium: utmMedium || "",
          utm_campaign: utmCampaign || "",
          referrer,
        });
      }

      // Surface it as a URL param (keeps analytics clean); remove a stale
      // utm_source if the page was reached with no source this time
      if (utmSource && params.has("utm_source")) {
        // already present, nothing to do
      } else if (!utmSource && params.has("utm_source")) {
        const url = new URL(window.location.href);
        url.searchParams.delete("utm_source");
        url.searchParams.delete("utm_medium");
        url.searchParams.delete("utm_campaign");
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      // localStorage can throw in private mode; tracking is best-effort
    }
  }, []);

  return null;
}
