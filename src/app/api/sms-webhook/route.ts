/**
 * Twilio SMS Webhook Handler
 * Processes incoming SMS to handle STOP/HELP/UNSUBSCRIBE commands.
 * Deployed at: https://applyforlife.com/api/sms-webhook
 *
 * Set as the Messaging Service Inbound URL in Twilio Console:
 * Messaging Services → MG2bbfa2222e5850240ce82805f2791fb2 → Integration → Incoming Messages
 */
export async function POST(request: Request) {
  let body: string;
  let from: string;

  try {
    const formData = await request.formData();
    body = (formData.get("Body") as string || "").trim().toUpperCase();
    from = (formData.get("From") as string || "unknown");
  } catch {
    // Try URL-encoded fallback
    const text = await request.text();
    const params = new URLSearchParams(text);
    body = (params.get("Body") || "").trim().toUpperCase();
    from = params.get("From") || "unknown";
  }

  const STOP_KEYWORDS = ["STOP", "STOPALL", "UNSUBSCRIBE", "CANCEL", "END", "QUIT"];
  const HELP_KEYWORDS = ["HELP", "INFO"];

  const isStop = STOP_KEYWORDS.some(kw => body === kw || body.startsWith(kw + " "));
  const isHelp = HELP_KEYWORDS.some(kw => body === kw || body.startsWith(kw + " "));

  let twiml: string;

  if (isStop) {
    twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Message>You are now unsubscribed from SJL Insurance Agency SMS messages. You will receive no further messages. Reply HELP for help or START to resubscribe.</Message>
</Response>`;
  } else if (isHelp) {
    twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Message>SJL Insurance Agency SMS Alerts. For help, call 214-272-2769 or email applyforlife@sjlagency.com. Reply STOP to opt out. Msg &amp; data rates may apply. 1-10 msgs/mo. Carriers are not liable for delayed or undelivered messages.</Message>
</Response>`;
  } else {
    // For regular replies, just acknowledge silently (no auto-reply).
    // Seth can see incoming messages in the Twilio Console.
    twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response></Response>`;
  }

  return new Response(twiml, {
    status: 200,
    headers: {
      "Content-Type": "text/xml; charset=utf-8",
    },
  });
}
