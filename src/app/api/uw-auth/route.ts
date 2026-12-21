import { NextRequest, NextResponse } from "next/server";
import {
  checkPassword,
  issueSession,
  isConfigured,
  UW_COOKIE,
  sessionCookieOptions,
} from "@/lib/uwAuth";

// Password gate for the internal underwriting tool.
// POST { password } -> sets the session cookie on success.
// DELETE           -> clears the cookie (logout).

export async function POST(request: NextRequest) {
  if (!isConfigured()) {
    return NextResponse.json(
      { error: "The tool password is not configured on the server." },
      { status: 503 }
    );
  }

  let candidate: unknown = "";
  try {
    const body = await request.json();
    candidate = body?.password;
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  if (!checkPassword(candidate)) {
    // Small delay to blunt trivial brute force.
    await new Promise((r) => setTimeout(r, 600));
    return NextResponse.json({ error: "Incorrect password." }, { status: 401 });
  }

  const res = NextResponse.json({ success: true });
  res.cookies.set(UW_COOKIE, issueSession(), sessionCookieOptions);
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ success: true });
  res.cookies.set(UW_COOKIE, "", { ...sessionCookieOptions, maxAge: 0 });
  return res;
}
