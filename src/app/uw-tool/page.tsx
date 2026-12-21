import type { Metadata } from "next";
import { cookies } from "next/headers";
import { UW_COOKIE, isConfigured, verifySession } from "@/lib/uwAuth";
import UwBuildTool from "@/components/UwBuildTool";
import UwGate from "@/components/UwGate";

// INTERNAL ONLY. Not linked in the nav, deliberately absent from sitemap.ts, and
// set to noindex so it never shows up in search. The data behind it is carrier
// material (build charts, impairment tables) that must not be public.
export const metadata: Metadata = {
  title: "Underwriting Tool",
  robots: { index: false, follow: false, nocache: true },
};

// Must be dynamic: the cookie decides what renders, so this page can never be
// prerendered into static HTML containing carrier data.
export const dynamic = "force-dynamic";

export default async function UwToolPage() {
  const store = await cookies();
  const authed = verifySession(store.get(UW_COOKIE)?.value);

  return (
    <section className="bg-cream py-12 md:py-16 min-h-[70vh]">
      <div className="container-main">
        {!authed ? (
          isConfigured() ? (
            <UwGate />
          ) : (
            <div className="max-w-md mx-auto bg-white rounded-xl border border-red-200 p-6">
              <h1 className="heading-serif text-xl text-navy mb-2">Tool password not set</h1>
              <p className="text-sm text-charcoal/70">
                This page is locked because <code>UW_TOOL_PASSWORD</code> is not configured on the
                server. It fails closed on purpose so carrier material is never exposed.
              </p>
            </div>
          )
        ) : (
          <div className="max-w-5xl mx-auto">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-wider text-charcoal/40 mb-1">
                Internal use only
              </p>
              <h1 className="heading-serif text-3xl text-navy">Pre-flight underwriting check</h1>
            </div>
            <UwBuildTool />
          </div>
        )}
      </div>
    </section>
  );
}
