import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

const WEBHOOK_PATH = "/webhooks/ezlife-submission";
const HARDCODED_TUNNEL = "https://forgot-representations-windsor-chains.trycloudflare.com";
const WEBHOOK_SECRET = process.env.EZLIFE_WEBHOOK_SECRET || "ezlife-sjl-webhook-secret-2026";

function createSignature(body: string, secret: string): string {
  const hmac = crypto.createHmac("sha256", secret);
  hmac.update(body);
  return "sha256=" + hmac.digest("hex");
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Tag source for CRM
    body.source = "applyforlife.com";
    body.insured = body.insured || {};
    body.insured.leadSource = "Website";
    body.insured.leadSubSource = "ApplyForLife";

    // Build the webhook URL from env var with tunnel fallback
    const tunnelBase = process.env.EZLIFE_WEBHOOK_URL || HARDCODED_TUNNEL;
    const webhookUrl = `${tunnelBase.replace(/\/+$/, "")}${WEBHOOK_PATH}`;

    const bodyStr = JSON.stringify(body);
    const signature = createSignature(bodyStr, WEBHOOK_SECRET);

    const resp = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Hub-Signature-256": signature,
      },
      body: bodyStr,
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => "");
      throw new Error(`Webhook returned ${resp.status}: ${errText}`);
    }

    return NextResponse.json({
      success: true,
      message: "Application submitted successfully! Our licensed team will be in touch shortly.",
    });
  } catch (error) {
    console.error("EZLife error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "Failed to submit. Please try again or call 214-272-2769." },
      { status: 500 }
    );
  }
}
