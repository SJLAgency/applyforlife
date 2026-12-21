import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";

// Quote request submission — forwards to the Hermes quote-submission webhook
// via the Cloudflare tunnel. Hermes (running locally where creds live) emails
// Seth and saves the lead. NOTE: never use execSync/local scripts here — those
// paths don't exist on Vercel serverless.
const WEBHOOK_PATH = "/webhooks/ezlife-submission";
const HARDCODED_TUNNEL = "https://forgot-representations-windsor-chains.trycloudflare.com";
const WEBHOOK_SECRET = process.env.QUOTE_WEBHOOK_SECRET || "ezlife-sjl-webhook-secret-2026";
// Turnstile (Cloudflare) — active only when both keys are set in env.
const TURNSTILE_SECRET = process.env.TURNSTILE_SECRET_KEY || "";

async function verifyTurnstile(token: string | undefined): Promise<boolean> {
  if (!TURNSTILE_SECRET) return true; // not configured → don't block real users
  if (!token) return false;
  try {
    const form = new URLSearchParams();
    form.append("secret", TURNSTILE_SECRET);
    form.append("response", token);
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
    });
    const j = await r.json();
    return !!(j && j.success);
  } catch {
    return false;
  }
}

function signature(body: string, secret: string): string {
  return "sha256=" + createHmac("sha256", secret).update(body).digest("hex");
}

// AI assistant referrers. GA4 files these under its built-in "AI Assistant"
// channel; we mirror the idea on the lead itself so the Zoho record shows what
// actually sent the person. Assistants frequently strip the referrer from their
// in-app browser, so this labels the lead only when a referrer survived.
const AI_REFERRERS: Array<[RegExp, string]> = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$|(^|\.)openai\.com$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
  [/(^|\.)copilot\.microsoft\.com$|(^|\.)bing\.com$/, "Copilot"],
  [/(^|\.)gemini\.google\.com$|(^|\.)bard\.google\.com$/, "Gemini"],
  [/(^|\.)claude\.ai$|(^|\.)anthropic\.com$/, "Claude"],
  [/(^|\.)grok\.com$|(^|\.)x\.ai$/, "Grok"],
  [/(^|\.)poe\.com$/, "Poe"],
  [/(^|\.)you\.com$/, "You.com"],
  [/(^|\.)phind\.com$/, "Phind"],
];

function aiSourceFor(domain: string): string {
  const d = (domain || "").toLowerCase().trim();
  if (!d) return "";
  for (const [re, label] of AI_REFERRERS) if (re.test(d)) return label;
  return "";
}

function clip(v: unknown, max: number): string {
  return typeof v === "string" ? v.slice(0, max) : "";
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, product, message } = body;

    if (!name || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // ── Anti-spam (see submit-quote.js on sjlagency for the same logic) ──
    // Internal pipeline monitor test → bypass anti-spam gates (no real Turnstile token).
    const isMonitorTest = body && body._monitor_test === true;
    // 1) Honeypot: a real human never fills this hidden field.
    if (!isMonitorTest && typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ success: true, message: "Quote request submitted successfully." });
    }
    // 2) Min submit time: humans take >3s; bots submit instantly.
    const elapsedMs = Date.now() - (Number(body.pageLoadMs) || 0);
    if (!isMonitorTest && Number.isFinite(elapsedMs) && elapsedMs >= 0 && elapsedMs < 3000) {
      return NextResponse.json({ success: true, message: "Quote request submitted successfully." });
    }
    // 3) Turnstile token (only enforced when TURNSTILE_SECRET_KEY is set).
    if (!isMonitorTest && !(await verifyTurnstile(body.cfTurnstileToken))) {
      return NextResponse.json({ success: true, message: "Quote request submitted successfully." });
    }
    // ─────────────────────────────────────────────────────────────────────

    const referrerDomain = clip(body.referrerDomain, 120);
    const aiSource = aiSourceFor(referrerDomain);

    const payload = {
      name,
      email,
      phone: phone || "",
      product: product || "life",
      message: message || "",
      source: "applyforlife.com",
      // Explicit SMS opt-in, carried from the form checkbox. Boolean, never inferred.
      smsConsent: body.smsConsent === true,
      // Attribution (see FirstVisitOrigin + AI_REFERRERS above). Passed straight
      // through to Hermes, which stamps it on the Zoho contact and the internal
      // lead notification so AI-sourced leads are visible in the CRM.
      aiSource: aiSource,
      referrer: clip(body.referrer, 500),
      referrerDomain,
      landingPage: clip(body.landingPage, 200),
      pagePath: clip(body.pagePath, 200),
      utmSource: clip(body.utmSource, 120),
      utmMedium: clip(body.utmMedium, 120),
      utmCampaign: clip(body.utmCampaign, 200),
    };

    const tunnelBase = process.env.QUOTE_WEBHOOK_URL || HARDCODED_TUNNEL;
    const webhookUrl = `${tunnelBase.replace(/\/+$/, "")}${WEBHOOK_PATH}`;
    const bodyStr = JSON.stringify(payload);

    const resp = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Hub-Signature-256": signature(bodyStr, WEBHOOK_SECRET),
      },
      body: bodyStr,
    });

    if (!resp.ok) {
      throw new Error(`Webhook returned ${resp.status}`);
    }

    return NextResponse.json({
      success: true,
      message: "Quote request submitted successfully. We'll be in touch shortly.",
    });
  } catch (error) {
    console.error("submit-quote error:", error);
    return NextResponse.json(
      { error: "Failed to submit. Please try again or call 214-272-2769." },
      { status: 500 }
    );
  }
}
