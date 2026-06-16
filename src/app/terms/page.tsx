import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | SJL Insurance Agency | ApplyForLife",
  description:
    "SJL Insurance Agency terms and conditions governing the use of our website, services, and SMS communications.",
};

export default function TermsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Terms &amp; Conditions
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Last updated: June 9, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-4xl">
          <div className="prose prose-lg text-charcoal/80 space-y-6">
            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing or using the ApplyForLife website (the &ldquo;Site&rdquo;) operated by SJL Insurance Agency and Seth Legatowicz (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), you agree to be bound by these Terms &amp; Conditions. If you do not agree, please do not use the Site.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">2. Services</h2>
            <p>
              SJL Insurance Agency provides insurance quote comparison, consultation, and policy procurement services. We represent multiple insurance carriers but do not guarantee any specific quote, rate, or policy approval. All coverage is subject to carrier underwriting and approval.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">3. SMS/MMS Communications</h2>
            <p>
              By providing your mobile phone number and opting in, you consent to receive SMS/MMS messages from SJL Insurance Agency regarding your insurance quote requests, policy inquiries, and appointment scheduling.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Message frequency:</strong> Message frequency varies. You may receive between 1&ndash;10 messages per month depending on your activity.</li>
              <li><strong>Message and data rates may apply.</strong> Standard carrier charges may apply to SMS communications.</li>
              <li><strong>Opt-out:</strong> Reply &ldquo;STOP&rdquo; at any time to unsubscribe. You will receive a confirmation message and no further SMS messages unless you re-opt in.</li>
              <li><strong>Help:</strong> Reply &ldquo;HELP&rdquo; for assistance, or contact us at seth@sjlagency.com.</li>
              <li><strong>Supported carriers:</strong> SMS is supported by major US carriers including AT&amp;T, Verizon, T-Mobile, and U.S. Cellular.</li>
                            <li><strong>Carrier disclaimer:</strong> Carriers are not liable for delayed or undelivered messages.</li>
                            <li><strong>Program name:</strong> SJL Insurance Agency SMS Alerts (ApplyForLife).</li>',
            </ul>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">4. Privacy</h2>
            <p>
              Your privacy is important to us. Please review our <Link href="/privacy" className="text-sage hover:underline">Privacy Policy</Link> for information about how we collect, use, and protect your personal information.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">5. No Unlawful Use</h2>
            <p>
              You agree not to use the Site or our services for any unlawful purpose or in violation of any applicable local, state, national, or international law.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">6. Disclaimer</h2>
            <p>
              The information provided on this Site is for general informational purposes only and does not constitute professional advice. Insurance policies are contracts between you and the insurance carrier. SJL Insurance Agency acts as an intermediary and is not the insurer.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">7. Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, SJL Insurance Agency shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Site or our services.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">8. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms &amp; Conditions at any time. Changes will be posted on this page with an updated &ldquo;Last updated&rdquo; date. Continued use of the Site after changes constitutes acceptance of the new terms.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">9. Governing Law</h2>
            <p>
              These Terms &amp; Conditions are governed by the laws of the State of Texas, without regard to its conflict of law provisions.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">10. Contact</h2>
            <p>
              For questions about these Terms &amp; Conditions, please contact us:
            </p>
            <p>
              <strong>SJL Insurance Agency</strong><br />
              Seth Legatowicz<br />
              <a href="mailto:seth@sjlagency.com" className="text-sage hover:underline">seth@sjlagency.com</a><br />
              Garland, TX
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
