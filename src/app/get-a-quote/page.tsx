"use client";

export default function GetAQuotePage() {
  return (
    <>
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
            {/* Embedded Quoter */}
            <div className="lg:col-span-2 bg-white rounded-xl p-8 shadow-sm border border-navy/5">
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    '<insureio-embedded-quoter w-id="1048" instance-id="0"></insureio-embedded-quoter>',
                }}
              />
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
                    No obligation — free quotes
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
                  No problem. Seth will listen to your situation and recommend
                  the right coverage &mdash; no pressure, just honest advice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
