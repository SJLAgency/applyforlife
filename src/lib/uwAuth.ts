import { createHmac, timingSafeEqual } from "crypto";

// Single-password gate for the internal underwriting tool.
//
// Design notes:
// - The password lives ONLY in the UW_TOOL_PASSWORD env var (Vercel), never in
//   the repo or the client bundle.
// - The session cookie is an HMAC whose signing key is DERIVED FROM THE
//   PASSWORD. That means changing the password instantly invalidates every
//   existing cookie, with no second secret to rotate.
// - If UW_TOOL_PASSWORD is not set we FAIL CLOSED: nobody can log in. That is
//   the correct default for carrier-confidential material.

export const UW_COOKIE = "uw_session";
const SESSION_DAYS = 30;

function password(): string {
  return process.env.UW_TOOL_PASSWORD || "";
}

export function isConfigured(): boolean {
  return password().length > 0;
}

function signingKey(): Buffer {
  // Derive a dedicated signing key so the raw password is never the HMAC key.
  return createHmac("sha256", password()).update("uw-tool-session-v1").digest();
}

function sign(payload: string): string {
  return createHmac("sha256", signingKey()).update(payload).digest("hex");
}

export function issueSession(): string {
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  return `${expires}.${sign(String(expires))}`;
}

export function verifySession(value: string | undefined): boolean {
  if (!isConfigured() || !value) return false;
  const dot = value.indexOf(".");
  if (dot < 1) return false;
  const expires = value.slice(0, dot);
  const mac = value.slice(dot + 1);
  if (!/^\d+$/.test(expires)) return false;
  if (Number(expires) < Date.now()) return false;

  const expected = sign(expires);
  if (mac.length !== expected.length) return false;
  try {
    return timingSafeEqual(Buffer.from(mac, "utf8"), Buffer.from(expected, "utf8"));
  } catch {
    return false;
  }
}

export function checkPassword(candidate: unknown): boolean {
  if (!isConfigured() || typeof candidate !== "string") return false;
  const a = Buffer.from(candidate, "utf8");
  const b = Buffer.from(password(), "utf8");
  if (a.length !== b.length) return false;
  try {
    return timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_DAYS * 24 * 60 * 60,
};
