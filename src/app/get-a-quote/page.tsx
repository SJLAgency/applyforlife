"use client";

import QuoteTracking from "@/components/QuoteTracking";

export default function GetAQuotePage() {
  return (
    <>
      {/* UTM / referrer attribution capture */}
      <QuoteTracking />

      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6">
            Compare Rates from Top Insurers
          </h1>
          <p className="text-lg md:text-xl text-white/80">
            Free quotes. No obligation. Real advice.
          </p>
        </div>
      </section>

      {/* Quoter */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <div className="grid lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* CompuLife Website Quoter */}
            <div className="lg:col-span-2 bg-white rounded-xl p-3 sm:p-6 lg:p-8 shadow-sm border border-navy/5">
              <iframe 
                src="https://www.compulife.net/website/2825/quoter.html"
                style={{ width: '100%', minHeight: '750px', border: 'none', borderRadius: '8px' }}
                title="Life Insurance Quote Tool"
                loading="lazy"
                allow="clipboard-read; clipboard-write"
              />

              {/* SMS Consent */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <label className="flex items-start gap-3 cursor-pointer text-sm leading-relaxed text-charcoal/70">
                  <input type="checkbox" defaultChecked className="mt-0.5 w-4 h-4 shrink-0" />
                  <span>I consent to receive SMS messages from SJL Insurance Agency regarding my insurance quote at the phone number I provide. Message frequency varies (1-10 msgs/mo). Message &amp; data rates may apply. Reply HELP for help, STOP to opt out. <a href="/privacy" className="text-gold underline">Privacy Policy</a> | <a href="/terms" className="text-gold underline">Terms</a></span>
                </label>
              </div>

              <p className="text-center text-sm text-charcoal/50 mt-4">Your information is kept private and secure. By submitting, you agree to be contacted by ApplyForLife regarding your quote request.</p>
            </div>

            {/* Sidebar Info */}
            <div className="space-y-8">
              <div>
                <h3 className="heading-serif text-xl text-navy mb-4">
                  Why Get a Quote?
                </h3>
                <ul className="space-y-3 text-charcoal/70">
                  <li className="flex gap-2">
                    <span className="text-gold shrink-0">✓</span>
                    Compare rates from 30+ top carriers
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gold shrink-0">✓</span>
                    No obligation, free quotes
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gold shrink-0">✓</span>
                    Over 30 years of experience
                  </li>
                  <li className="flex gap-2">
                    <span className="text-gold shrink-0">✓</span>
                    Licensed in 40+ states
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-navy mb-3">
                  Start Your Application
                </h4>
                <p className="text-sm text-charcoal/70 mb-3">Already have a quote? Apply online:</p>
                <a href="/ezlifeapp" className="btn btn-gold text-sm text-center w-full">
                  ✏️ Start Application
                </a>
              </div>

              <div>
                <h4 className="font-semibold text-navy mb-3">
                  Trusted Carriers
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-charcoal/70">
                  <span>Prudential</span>
                  <span>MetLife</span>
                  <span>Mutual of Omaha</span>
                  <span>AIG</span>
                  <span>Banner Life</span>
                  <span>Protective</span>
                  <span>Pacific Life</span>
                  <span>Principal</span>
                </div>
              </div>

              <div className="bg-navy text-white rounded-xl p-6">
                <p className="heading-serif text-lg mb-2">
                  Not sure what you need?
                </p>
                <p className="text-white/70 text-sm leading-relaxed">
                  No problem. Our licensed agents will listen to your situation and recommend
                  the right coverage, no pressure, just honest advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
