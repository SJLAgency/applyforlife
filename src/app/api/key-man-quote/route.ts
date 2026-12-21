import { NextRequest, NextResponse } from "next/server";

// Zoho credentials from Vercel environment variables
const ZOHO_CLIENT_ID = process.env.ZOHO_CLIENT_ID || "";
const ZOHO_CLIENT_SECRET = process.env.ZOHO_CLIENT_SECRET || "";
const ZOHO_REFRESH_TOKEN = process.env.ZOHO_REFRESH_TOKEN || "";
const ZOHO_ACCOUNTS_URL = "https://accounts.zoho.com";
const ZOHO_API_URL = "https://www.zohoapis.com/crm/v2";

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

async function zohoPost(module: string, payload: Record<string, unknown>, token: string) {
  const resp = await fetch(`${ZOHO_API_URL}/${module}`, {
    method: "POST",
    headers: {
      Authorization: `Zoho-oauthtoken ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: [payload] }),
  });
  const result = await resp.json();
  return { ok: resp.ok, status: resp.status, result };
}

async function zohoSearch(module: string, criteria: string, token: string) {
  const resp = await fetch(
    `${ZOHO_API_URL}/${module}/search?criteria=${encodeURIComponent(criteria)}`,
    { headers: { Authorization: `Zoho-oauthtoken ${token}` } }
  );
  if (resp.status === 204) return [];
  const result = await resp.json();
  return result?.data || [];
}

async function zohoUpdate(module: string, id: string, payload: Record<string, unknown>, token: string) {
  const resp = await fetch(`${ZOHO_API_URL}/${module}/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Zoho-oauthtoken ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: [payload] }),
  });
  const result = await resp.json();
  return { ok: resp.ok, status: resp.status, result };
}

// Complete any older open "Follow up" tasks for the same Contact so a lead
// never has two live activities when it moves to the next stage.
async function completeOldFollowupTasks(contactId: string, token: string) {
  try {
    const tasks = await zohoSearch("Tasks", `(Who_Id:equals:${contactId})`, token);
    for (const t of tasks) {
      const subject = t.Subject || "";
      if (!subject.includes("Follow up")) continue;
      if (t.Status === "Completed") continue;
      if (!t.id) continue;
      await zohoUpdate("Tasks", t.id, { Status: "Completed" }, token);
    }
  } catch (err) {
    console.error("Task consolidation failed (non-fatal):", err);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      company,
      age,
      gender,
      smoker,
      coverageAmount,
      termLength,
      state,
      message,
      smsConsent,
      utm_source,
      utm_medium,
      utm_campaign,
      gclid,
    } = body;

    if (!lastName || !email || !phone) {
      return NextResponse.json(
        { error: "Missing required fields (lastName, email, phone)" },
        { status: 400 }
      );
    }

    // ── Anti-spam (mirrors submit-quote route) ──
    const isMonitorTest = body && body._monitor_test === true;
    // 1) Honeypot: a real human never fills this hidden field.
    if (!isMonitorTest && typeof body.website === "string" && body.website.trim() !== "") {
      return NextResponse.json({ success: true, message: "Your request has been received." });
    }
    // 2) Min submit time: humans take >3s; bots submit instantly.
    const elapsedMs = Date.now() - (Number(body.pageLoadMs) || 0);
    if (!isMonitorTest && Number.isFinite(elapsedMs) && elapsedMs >= 0 && elapsedMs < 3000) {
      return NextResponse.json({ success: true, message: "Your request has been received." });
    }
    // NOTE: Turnstile intentionally omitted (same as biz-lead-capture). Honeypot
    // + timing provide sufficient anti-spam for this manual-follow-up form.

    const token = await getAccessToken();

    // Build the Description with the full quote request + SMS consent + UTM, so
    // the alert email shows Seth the actual quote requested for manual follow-up.
    const descParts: string[] = [];
    const quoteParts: string[] = [];
    if (age) quoteParts.push(`Age: ${age}`);
    if (gender) quoteParts.push(`Gender: ${gender}`);
    if (smoker) quoteParts.push(`Smoker: ${smoker}`);
    if (coverageAmount) quoteParts.push(`Coverage Amount: ${coverageAmount}`);
    if (termLength) quoteParts.push(`Term Length: ${termLength}`);
    if (state) quoteParts.push(`State: ${state}`);
    if (quoteParts.length > 0) descParts.push("Quote Request:\n" + quoteParts.join("\n"));
    if (message) descParts.push(message);
    const trackingParts: string[] = [];
    if (utm_source) trackingParts.push(`UTM Source: ${utm_source}`);
    if (utm_medium) trackingParts.push(`UTM Medium: ${utm_medium}`);
    if (utm_campaign) trackingParts.push(`UTM Campaign: ${utm_campaign}`);
    if (gclid) trackingParts.push(`GCLID: ${gclid}`);
    if (trackingParts.length > 0) descParts.push("Ad Tracking:\n" + trackingParts.join("\n"));
    descParts.push(`SMS CONSENT: ${smsConsent === true ? "yes" : "no"}`);
    if (company) descParts.push(`Company: ${company}`);
    const description = descParts.join("\n---\n");

    // 1) Find or create the CONTACT (not a Lead) — matches the Term4Sale/
    // CompuLife pattern. Dedup by email + first name so the same person never
    // gets a second Contact when they enter through another funnel (e.g. the
    // EZLife application), which previously produced duplicate Policies and
    // duplicate follow-up activities.
    const contactPayload = {
      First_Name: firstName || "",
      Last_Name: lastName,
      Full_Name: `${firstName || ""} ${lastName}`.trim(),
      Email: email,
      Phone: phone,
      Mobile: phone,
      Company: company || "",
      Lead_Source: "Website",
      Lead_Sub_Source: "Business Life Insurance",
      Type: "Prospect",
      Product_Type: "Key Person Insurance",
      Description: description,
    };

    let contactId = "";
    let contactCreated = false;
    try {
      const existing = await zohoSearch(
        "Contacts",
        `(Email:equals:${(email || "").toLowerCase()})`,
        token
      );
      const match = existing.find((c: any) => {
        const fn = (c.First_Name || "").toLowerCase();
        const submitted = (firstName || "").toLowerCase();
        return !submitted || fn === submitted || fn === "";
      });
      if (match && match.id) {
        contactId = match.id;
        // Refresh the existing contact with the latest submission data.
        await zohoUpdate("Contacts", contactId, contactPayload, token);
      }
    } catch (err) {
      console.error("Contact dedup search failed:", err);
    }

    if (!contactId) {
      const contactRes = await zohoPost("Contacts", contactPayload, token);
      if (!contactRes.ok) {
        console.error("Zoho Contact create error:", JSON.stringify(contactRes.result));
        return NextResponse.json(
          { error: "CRM error", detail: JSON.stringify(contactRes.result).slice(0, 500) },
          { status: 502 }
        );
      }
      contactId = contactRes.result?.data?.[0]?.details?.id || "";
      contactCreated = true;
    }

    // 2) Create the DEAL (Policy) linked to the Contact, Stage = Lead.
    let dealId = "";
    if (contactId) {
      const dealPayload = {
        Deal_Name: `${firstName || ""} ${lastName}`.trim(),
        Stage: "Lead",
        Contact_Name: { id: contactId },
        Product_Type: "Key Person Insurance",
      };
      const dealRes = await zohoPost("Deals", dealPayload, token);
      if (dealRes.ok) {
        dealId = dealRes.result?.data?.[0]?.details?.id || "";
      } else {
        console.error("Zoho Deal create error:", JSON.stringify(dealRes.result));
      }
    }

    // 3) Create a follow-up TASK linked to the Deal via What_Id AND the Contact
    // via Who_Id (shows under Activities in both modules). Non-fatal.
    try {
      const dueDate = new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0];
      const taskPayload = {
        Subject: `Follow up: Key Man Quote Request - ${firstName || ""} ${lastName}`.trim(),
        Due_Date: dueDate,
        Priority: "High",
        Status: "Not Started",
        What_Id: dealId || contactId,
        Who_Id: contactId,
        $se_module: dealId ? "Deals" : "Contacts",
        Description: [
          `Company: ${company || "N/A"}`,
          `Age: ${age || "N/A"}`,
          `Gender: ${gender || "N/A"}`,
          `Smoker: ${smoker || "N/A"}`,
          `Coverage: ${coverageAmount || "N/A"}`,
          `Term: ${termLength || "N/A"}`,
          `State: ${state || "N/A"}`,
          `Phone: ${phone}`,
          `Email: ${email}`,
          message ? `Message: ${message}` : "",
        ].filter(Boolean).join("\n"),
      };
      await zohoPost("Tasks", taskPayload, token);
      // One active follow-up per lead: complete any older open "Follow up" task.
      await completeOldFollowupTasks(contactId, token);
    } catch (taskErr) {
      console.error("Task creation failed (non-fatal):", taskErr);
    }

    return NextResponse.json({
      success: true,
      contactId,
      dealId,
      contactCreated,
      message: "Your request has been received.",
    });
  } catch (error: any) {
    console.error("Key man quote capture error:", error);
    return NextResponse.json(
      { error: "Server error", detail: error?.message?.slice(0, 500) || "Unknown" },
      { status: 500 }
    );
  }
}
