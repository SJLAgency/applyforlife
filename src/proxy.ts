import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Canonical host: www.applyforlife.com (matches sitemap.ts and robots.ts).
// 301-redirect the bare apex domain to www so Google never sees duplicate
// copies of the same page across two hosts (fixes "Duplicate without
// user-selected canonical" in Search Console).
export function proxy(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const isWww = host === "www.applyforlife.com";
  const isApex = host === "applyforlife.com";

  if (!isWww && (isApex || host.endsWith("applyforlife.com"))) {
    const url = new URL(request.url);
    url.host = "www.applyforlife.com";
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|carriers/).*)"],
};
