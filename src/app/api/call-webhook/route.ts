/**
 * Twilio Call Webhook Handler (Answering Machine Detection + live transfer)
 * Deployed at: https://www.applyforlife.com/api/call-webhook
 *
 * Called by Twilio AFTER answering machine detection completes on an outbound
 * lead call (created by lead_pipeline.py with machine_detection). Twilio
 * fetches the TwiML URL with a GET by default (AMD results arrive as query
 * params), and POSTs when the call's Method is POST. This route handles BOTH.
 * Branches on AnsweredBy:
 *   - human  -> plays a short intro, then <Dial>s Seth's mobile (214-208-9377)
 *   - machine_start / machine_end_beep / fax / unknown -> plays the voicemail
 *     drop message so the lead hears a personal message instead of silence
 *
 * The lead's first name and optional partner name are passed as query params
 * (?name=John&partner=Alan%20Daniel) by the pipeline when it creates the call.
 * No em/en dashes anywhere (Seth's hard rule).
 */
function buildTwiML(url: URL): string {
  const name = (url.searchParams.get("name") || "").trim();
  const partner = (url.searchParams.get("partner") || "").trim();
  const answeredBy = (url.searchParams.get("AnsweredBy") || "").trim();

  const first = name || "there";
  const office = "214-272-2769";
  const textNum = "214-761-6434";

  // Escape XML special chars (names come from lead forms)
  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
     .replace(/"/g, "&quot;").replace(/'/g, "&apos;");
  const safeFirst = esc(first);
  const safePartner = partner ? esc(partner) : "";

  if (answeredBy === "human") {
    // Live caller: brief intro, then bridge to Seth's mobile (15s). If he does
    // not answer, play a warm "unavailable but will call back" message instead
    // of transferring to the office line (Seth's call, Dec 14 2026: a second
    // transfer risks frustrating the lead; the calendar link is already in the
    // welcome SMS, and the missed-call alert texts Seth the lead's info).
    return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Matthew-Neural">Hi ${safeFirst}, this is Seth with SJL Insurance. One moment while I connect you.</Say>
  <Dial callerId="+12147616434" timeout="15">+12142089377</Dial>
  <Say voice="Polly.Matthew-Neural">Hi ${safeFirst}, Seth is unavailable right now, but he will call you back. You can also pick a time that works for you from the calendar link sent to your phone. Thanks!</Say>
</Response>`;
  }

  // Voicemail (or fax/unknown/missing): drop the recorded message.
  const vm = safePartner
    ? `Hi ${safeFirst}, this is the messaging system for Seth Legatowicz with SJL Insurance. ${safePartner} and I received your life insurance quote request. I'd love to help you get the lowest rate for the best policy to meet your needs. Give me a call back at ${office}, or text me at ${textNum}. I'll also text you a link to pick a time that works best for you. Thanks!`
    : `Hi ${safeFirst}, this is the messaging system for Seth Legatowicz with SJL Insurance. I just received your life insurance quote request and I'd love to help you get the lowest rate for the best policy to meet your needs. Give me a call back at ${office}, or text me at ${textNum}. I'll also text you a link to pick a time that works best for you. Thanks!`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="Polly.Matthew-Neural">${vm}</Say>
</Response>`;
}

function twimlResponse(twiml: string): Response {
  return new Response(twiml, {
    status: 200,
    headers: { "Content-Type": "text/xml; charset=utf-8" },
  });
}

// Twilio's default TwiML fetch is GET; AMD results arrive as query params.
export async function GET(request: Request) {
  return twimlResponse(buildTwiML(new URL(request.url)));
}

// POST is used when the call's Method is POST; AMD results arrive in the body.
export async function POST(request: Request) {
  const url = new URL(request.url);
  let answeredBy = "";
  try {
    const formData = await request.formData();
    answeredBy = (formData.get("AnsweredBy") as string || "").trim();
  } catch {
    const text = await request.text();
    answeredBy = new URLSearchParams(text).get("AnsweredBy") || "";
  }
  if (answeredBy) {
    url.searchParams.set("AnsweredBy", answeredBy);
  }
  return twimlResponse(buildTwiML(url));
}
