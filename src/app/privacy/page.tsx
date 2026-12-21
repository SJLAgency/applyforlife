import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy | SJL Insurance Agency | ApplyForLife",
  description:
    "SJL Insurance Agency privacy policy, how we collect, use, and protect your personal information, including SMS/MMS data and live chat.",
};

export default function PrivacyPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Privacy Policy
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Last updated: September 16, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-4xl">
          <div className="prose prose-lg text-charcoal/80 space-y-6">
            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">1. Information We Collect</h2>
            <p>
              When you request a quote or communicate with SJL Insurance Agency (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), we may collect personal information including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Your name, email address, phone number, and mailing address</li>
              <li>Information related to your insurance needs (age, health, coverage preferences)</li>
              <li>Communications you send to us via phone, email, SMS, or web forms</li>
            </ul>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">2. How We Use Your Information</h2>
            <p>
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Provide you with insurance quotes and policy information</li>
              <li>Communicate with you about your insurance needs via phone, email, or SMS</li>
              <li>Schedule appointments and send reminders</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Comply with applicable legal and regulatory obligations</li>
            </ul>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">3. SMS/MMS &amp; Mobile Communications</h2>
            <p>
              By providing your mobile phone number and opting in to receive SMS/MMS messages from SJL Insurance Agency, you agree to receive text messages related to your insurance quote requests, policy inquiries, appointment reminders, and follow-up communications.
            </p>
            <p className="font-semibold">
              Message frequency varies based on your activity and inquiries. You may receive between 1-10 messages per month depending on the status of your request.
            </p>
            <p>
              <strong>Message and data rates may apply.</strong> Standard message and data rates from your mobile carrier may apply to SMS/MMS communications.
            </p>
            <p>
              You may opt out at any time by replying &ldquo;STOP&rdquo; to any text message you receive from us. After opting out, you will receive a confirmation message and no further SMS messages unless you re-opt in.
            </p>
            <p>
              For help, reply &ldquo;HELP&rdquo; to any text message or contact us directly at team@sjlagency.com.
            </p>
            <p className="font-semibold text-navy">
              <strong>Non-Sharing of Mobile Information:</strong> SJL Insurance Agency does not share, sell, rent, or otherwise disclose mobile phone numbers, SMS opt-in consent, or text messaging originator data to any third parties for their own marketing purposes. Mobile information and opt-in consent will not be shared with third parties or affiliates for their own marketing purposes. This does not apply to sharing with our service providers who help us deliver our services (e.g., Twilio for SMS delivery) who are contractually bound to protect your data.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">4. Live Chat and Website Analytics</h2>
            <p>
              Our websites use Zoho SalesIQ to provide live chat and to understand how visitors use our pages. When you open a chat or browse the site, we may collect:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Information you type into a chat, including your name, email address, phone number, and the content of your messages</li>
              <li>Technical and visit information such as IP address (used to estimate country or region), device type, browser, referring source, pages viewed, and time on page</li>
            </ul>
            <p>
              We use this information to answer your questions, follow up on your inquiry, improve our pages, and keep a record of your conversation with us. Chat transcripts and visitor records are stored in Zoho SalesIQ and may be linked to your contact record in our customer relationship management system. Zoho is contractually bound to protect this data and does not use it for its own marketing purposes.
            </p>
            <p>
              Using the chat is optional. If you prefer not to have chat data collected, contact us by phone, email, text, or a web form instead, and you can ask us to delete a chat transcript at any time using the contact details in section 8.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">5. How We Protect Your Information</h2>
            <p>
              We implement commercially reasonable security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or electronic storage is 100% secure.
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">6. Sharing of Information</h2>
            <p>
              We do not sell your personal information. We may share your information with:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Insurance carriers to provide you with quotes and policy information</li>
              <li>Service providers who help us operate our business (e.g., SMS delivery, email, analytics)</li>
              <li>As required by law or to protect our legal rights</li>
            </ul>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">7. Your Rights</h2>
            <p>
              You have the right to:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Request access to the personal information we hold about you</li>
              <li>Request correction or deletion of your personal information</li>
              <li>Opt out of SMS communications at any time by replying &ldquo;STOP&rdquo;</li>
              <li>Unsubscribe from email communications by clicking the unsubscribe link</li>
            </ul>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">8. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <p>
              <strong>SJL Insurance Agency, LLC</strong><br />
              <a href="mailto:team@sjlagency.com" className="text-sage hover:underline">team@sjlagency.com</a>
            </p>

            <h2 className="heading-serif text-2xl text-navy mt-8 mb-4">9. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated &ldquo;Last updated&rdquo; date.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
