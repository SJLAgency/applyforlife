import { NextRequest, NextResponse } from "next/server";

// Lightweight email-only lead capture for exit-intent / lead-magnet popups.
// Creates a Zoho Lead from just an email address (low friction, high volume).
// Modeled on /api/biz-lead-capture but requires ONLY email so a visitor can
// hand it over in one field.

const ZOHO_CLIENT_ID = process.env.ZOHO_CLIENT_ID || "";
const ZOHO_CLIENT_SECRET = process.env.ZOHO_CLIENT_SECRET || "";
const ZOHO_REFRESH_TOKEN = process.env.ZOHO_REFRESH_TOKEN || "";
const ZOHO_ACCOUNTS_URL = "https://accounts.zoho.com";
const ZOHO_API_URL = "https://www.zohoapis.com/crm/v2";

// AI assistant referrers (mirrors submit-quote). Labels the lead when a
// referrer survived — assistants often strip it from their in-app browser, so
// an empty label is honest undercounting, not a failure.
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

let tokenCache: { access_token: string; expires_at: number } = {
  access_token: "",
  expires_at: 0,
};

async function getAccessToken(): Promise<string> {
  if (tokenCache.access_token && Date.now() < tokenCache.expires_at - 60000) {
    return tokenCache.access_token;
  }
  const resp = await fetch(`${ZOHO_ACCOUNTS_URL}/oauth/v2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      refresh_token: ZOHO_REFRESH_TOKEN,
      client_id: ZOHO_CLIENT_ID,
      client_secret: ZOHO_CLIENT_SECRET,
      grant_type: "refresh_token",
    }),
  });
  const result = await resp.json();
  tokenCache.access_token = result.access_token;
  tokenCache.expires_at = Date.now() + (result.expires_in || 3600) * 1000;
  return tokenCache.access_token;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      email,
      firstName,
      lastName,
      phone,
      productInterest,
      source, // e.g. "exit-intent", "lead-magnet", "blog"
      page, // pathname where captured, e.g. "/key-man-insurance"
      referrer,
      referrerDomain,
      landingPage,
    } = body;

    // Email is the only hard requirement for a lightweight capture.
    if (!email || !String(email).includes("@")) {
      return NextResponse.json(
        { error: "A valid email is required" },
        { status: 400 }
      );
    }

    const token = await getAccessToken();

    const aiSource = aiSourceFor((referrerDomain as string) || "");
    const leadSubSource = aiSource
      ? `Email Capture - AI Search (${aiSource})`
      : "Email Capture";
    const description = [
      aiSource ? `[AI SEARCH: ${aiSource}]` : "",
      `Captured via on-site popup (${source || "unknown"}) on ${page || "unknown page"}.`,
      firstName || lastName ? `Lead name: ${firstName || ""} ${lastName || ""}`.trim() : "",
      phone ? `Phone: ${phone}` : "",
      productInterest ? `Product Interest: ${productInterest}` : "",
      referrer ? `Referrer: ${String(referrer).slice(0, 200)}` : "",
      referrerDomain ? `Referrer domain: ${String(referrerDomain).slice(0, 120)}` : "",
      landingPage ? `Landing page: ${String(landingPage).slice(0, 200)}` : "",
      "---\nSMS CONSENT: no",
    ]
      .filter(Boolean)
      .join("\n");

    const leadPayload = {
      Last_Name: lastName || "Web Lead",
      First_Name: firstName || "",
      Email: email,
      Phone: phone || "",
      Mobile: phone || "",
      Lead_Source: "ApplyForLife.com - Email Capture",
      Lead_Sub_Source: leadSubSource,
      Lead_Status: "New",
      Agent_Name: "Seth Legatowicz",
      Product_Type: productInterest || "Not Sure, Need Advice",
      Description: description,
    };

    const resp = await fetch(`${ZOHO_API_URL}/Leads`, {
      method: "POST",
      headers: {
        Authorization: `Zoho-oauthtoken ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data: [leadPayload] }),
    });

    const result = await resp.json();

    if (!resp.ok) {
      console.error("Zoho email-capture error:", JSON.stringify(result));
      return NextResponse.json(
        { error: "CRM error", detail: JSON.stringify(result).slice(0, 300) },
        { status: 502 }
      );
    }

    const leadId = result?.data?.[0]?.details?.id || "";

    return NextResponse.json({
      success: true,
      leadId,
      message: "Got it! Check your inbox shortly.",
    });
  } catch (error: any) {
    console.error("Email capture error:", error);
    return NextResponse.json(
      { error: "Server error", detail: error?.message?.slice(0, 300) || "Unknown" },
      { status: 500 }
    );
  }
}
