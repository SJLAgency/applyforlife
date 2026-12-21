import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/travel-insurance" },
  title: "Travel Insurance | International Travel Medical & Trip Protection | ApplyForLife",
  description:
    "Compare international travel insurance: travel medical coverage, emergency evacuation up to $1,000,000, trip cancellation, and coverage for visitors to the USA. Live pricing from IMG. Free help from a licensed broker.",
  keywords:
    "travel insurance, international travel insurance, travel medical insurance, trip cancellation insurance, travel insurance for visitors to usa, travel insurance for seniors, emergency medical evacuation insurance, student travel insurance",
  openGraph: {
    title: "Travel Insurance | International Travel Medical & Trip Protection | ApplyForLife",
    description:
      "Your health plan stops at the border. Compare travel medical and trip protection plans with limits up to $8,000,000. Live pricing, no markup.",
    type: "website",
  },
};

const IMG = "IMGAC=530834&app_method=0&svi=0";

type Plan = {
  name: string;
  tag: string;
  who: string;
  limits: string[];
  quote: string;
  second?: { label: string; href: string };
};

const plans: Plan[] = [
  {
    name: "Patriot America Plus",
    tag: "Visitors to the United States",
    who: "Travel medical insurance for non-U.S. residents visiting the United States, including family visiting from overseas.",
    limits: [
      "Maximum limits $10,000 to $1,000,000",
      "Coverage for acute onset of pre-existing conditions",
      "Renewable up to 24 months",
      "COVID-19 covered for travelers to the U.S.",
    ],
    quote: `https://www.imglobal.com/img-producer-insurance-plans/Patriot_Plus?${IMG}`,
  },
  {
    name: "Patriot Platinum",
    tag: "Highest travel medical limits",
    who: "First-class travel medical coverage for travelers who want the widest benefits available anywhere in the world.",
    limits: [
      "Maximum limits $2,000,000 to $8,000,000",
      "Emergency evacuation up to the policy maximum",
      "Telehealth and Travel Intelligence included",
      "Extensions up to 36 months",
    ],
    quote: `https://www.imglobal.com/img-producer-insurance-plans/Patriot_Platinum?imgac=530834&app_method=0&svi=0`,
  },
  {
    name: "Patriot Lite",
    tag: "Economical travel medical",
    who: "Straightforward travel medical coverage from five days up to two years for individuals, families, and groups.",
    limits: [
      "Maximum limits up to $1,000,000",
      "Deductibles from $0 to $2,500",
      "Emergency medical evacuation up to $1,000,000",
      "Extensions up to 24 months",
    ],
    quote: `https://www.imglobal.com/img-producer-insurance-plans/Patriot?${IMG}`,
  },
  {
    name: "iTravelInsured Travel SE",
    tag: "Most popular trip protection",
    who: "Trip cancellation and interruption protection paired with strong medical benefits for international trips up to 180 days.",
    limits: [
      "Medical expense coverage $250,000, primary",
      "Medical evacuation $500,000 per person",
      "Cancellation up to 100%, interruption up to 150% of trip cost",
      "Telehealth included, Cancel For Any Reason available",
    ],
    quote: `https://www.imglobal.com/img-producer-insurance-plans/itravelinsured_se?${IMG}`,
  },
  {
    name: "iTravelInsured Travel LX",
    tag: "Top trip protection tier",
    who: "The highest travel protection limits, built for remote and exotic destinations where evacuation is hardest to arrange.",
    limits: [
      "Medical expense coverage $500,000",
      "Medical evacuation $1,000,000 per person",
      "Cancellation up to 100%, interruption up to 150% of trip cost",
      "Telehealth included, Cancel For Any Reason available",
    ],
    quote: `https://www.imglobal.com/img-producer-insurance-plans/itravelinsured_lx?${IMG}`,
  },
  {
    name: "iTravelInsured Choice",
    tag: "Budget trip protection",
    who: "Well rounded coverage at an economical price for domestic and international vacations, weekend getaways, and cruises.",
    limits: [
      "Medical expense coverage $100,000",
      "Medical evacuation $500,000 per person",
      "Trip cancellation up to 100% of trip cost",
      "Telehealth included",
    ],
    quote: `https://www.imglobal.com/img-producer-insurance-plans/itravelinsured_choice?${IMG}`,
  },
  {
    name: "GlobeHopper Senior",
    tag: "Travelers age 65 and over",
    who: "Travel medical insurance designed specifically for older travelers, available as Single-Trip or Multi-Trip.",
    limits: [
      "Maximum limits $50,000 to $1,000,000",
      "Deductibles from $0 to $2,500",
      "Single-Trip extendable up to 12 months",
      "Two plan designs: Single-Trip and Multi-Trip",
    ],
    quote: `https://www.imglobal.com/img-producer-insurance-plans/GlobeHopper_Senior?${IMG}`,
    second: {
      label: "Multi-Trip Quote",
      href: `https://www.imglobal.com/img-producer-insurance-plans/GlobeHopper_Senior_MultiTrip?${IMG}`,
    },
  },
  {
    name: "Student Health Advantage",
    tag: "Students and scholars",
    who: "Long-term medical coverage for international students and scholars in a sponsored study abroad program, one month to five years.",
    limits: [
      "Maximum limit for student $500,000 (Platinum: $1,000,000)",
      "Deductible of $100",
      "100% coinsurance in PPO network or student health center in the U.S.",
      "Platinum adds mental health, organized sports, and pre-existing conditions",
    ],
    quote: `https://purchase.imglobal.com/quote/student_health_advantage?${IMG}`,
  },
  {
    name: "Global Medical Insurance",
    tag: "Long-term international health",
    who: "Annually renewable major medical coverage for people living or working abroad long term.",
    limits: [
      "Maximum limits $1,000,000 to $8,000,000",
      "Deductibles from $100 to $25,000",
      "Comprehensive worldwide inpatient and outpatient benefits",
      "Annually renewable for expats and global citizens",
    ],
    quote: `https://purchase.imglobal.com/quote/Global_Medical?${IMG}`,
  },
  {
    name: "Patriot Multi-Trip",
    tag: "Frequent travelers",
    who: "Annual multi-trip travel medical insurance for travelers who take several trips a year instead of one long one.",
    limits: [
      "Maximum limit $1,000,000",
      "Deductible of $250",
      "Trips of 30, 60, or 90 days per departure",
      "Unlimited number of trips per year",
    ],
    quote: `https://purchase.imglobal.com/quote/patriot_multitrip?${IMG}`,
  },
];

const benefits = [
  {
    title: "Emergency Medical Care",
    desc: "Doctor visits, hospitalization, surgery, prescriptions, and urgent care abroad, paid up to the plan maximum instead of out of your pocket.",
  },
  {
    title: "Emergency Evacuation",
    desc: "Air ambulance and transport to the nearest qualified hospital, plus repatriation. Limits reach $1,000,000, and the full policy maximum on Patriot Platinum.",
  },
  {
    title: "Trip Cancellation",
    desc: "Reimbursement for prepaid, non-refundable trip costs when illness, weather, or another covered reason forces you to cancel.",
  },
  {
    title: "Trip Interruption and Delay",
    desc: "Coverage up to 150% of trip cost if you have to come home early, plus reimbursement for the hotel and meal costs of long delays.",
  },
  {
    title: "Baggage and Belongings",
    desc: "Reimbursement when luggage, phones, cameras, or travel documents are lost, stolen, or damaged along the way.",
  },
  {
    title: "Visitors to the USA",
    desc: "Coverage for non-U.S. residents traveling to the United States, the plan families here buy for parents visiting from overseas.",
  },
];

const comparison = [
  { benefit: "Emergency medical", typical: "Up to $50,000", ours: "Up to $250,000, primary", best: true },
  { benefit: "Emergency medical transportation", typical: "Up to $500,000", ours: "Up to $500,000 per person", best: false },
  { benefit: "Trip cancellation", typical: "Up to $100,000", ours: "Up to 100% of trip cost", best: true },
  { benefit: "Trip interruption", typical: "Up to $150,000", ours: "Up to 150% of trip cost", best: false },
  { benefit: "Travel delay", typical: "$800", ours: "$2,000 ($125 per day)", best: true },
  { benefit: "Baggage loss or damage", typical: "$1,000", ours: "$1,500 ($250 per item)", best: true },
  { benefit: "Telehealth for non-emergency care", typical: "Not included", ours: "Included", best: true },
];

const faqs = [
  {
    q: "Do I need travel insurance if I already have health insurance?",
    a: "Probably yes. Medicare does not cover care received outside the United States in almost all cases, and most domestic health plans either exclude international claims or pay only a limited emergency benefit. Travel medical coverage fills that gap for accidents, illness, and emergency evacuation while you are away.",
  },
  {
    q: "When is the best time to buy travel insurance?",
    a: "Within 14 to 21 days of your first trip deposit. Buying in that window activates the pre-existing condition waiver on plans that offer it and locks in Cancel For Any Reason coverage. Cancel For Any Reason generally has to be purchased before the trip starts.",
  },
  {
    q: "Does travel insurance cover pre-existing conditions?",
    a: "Coverage for the acute onset of a pre-existing condition is built into most Patriot travel medical plans, and several plans offer a full pre-existing condition waiver when you buy within the required window. Acute onset means a sudden, unexpected flare-up needing immediate treatment, not routine or ongoing care.",
  },
  {
    q: "How much medical coverage do I need abroad?",
    a: "Enough to survive a serious event, not just a routine visit. As a reference point, a single air ambulance runs $20,000 to $200,000, and a few days in a foreign hospital can consume a $50,000 limit quickly. Most travelers should look at $250,000 and up, and higher if the destination has expensive or limited care.",
  },
  {
    q: "I am traveling to the United States. Can I get coverage?",
    a: "Yes. Patriot America and Patriot America Plus are designed for non-U.S. residents visiting the United States, with maximum limits from $10,000 to $1,000,000, coverage for acute onset of pre-existing conditions, and renewability up to 24 months.",
  },
  {
    q: "Do I need special coverage for a Schengen visa?",
    a: "Schengen countries require travel medical insurance with at least 30,000 euros of medical coverage, including emergency evacuation and repatriation, valid for the entire stay. Plans that meet the requirement are issued with the visa letter you need at the consulate.",
  },
  {
    q: "Is travel insurance worth it for a cruise?",
    a: "Cruises concentrate prepaid, non-refundable costs up front, and a medical emergency at sea is expensive because treatment and evacuation happen far from any network. Trip protection covers cancellation and interruption, and travel medical covers the onboard and ports-of-call medical side.",
  },
  {
    q: "Can I buy travel insurance after my trip has started?",
    a: "Travel medical coverage cannot be backdated, but many plans can start the day you call, so coverage can often begin immediately for the remainder of the trip. Trip cancellation coverage cannot be purchased once you are already traveling.",
  },
  {
    q: "How much does travel insurance cost?",
    a: "It depends on age, trip length, destination, and the maximum limit you choose. Travel medical plans are typically priced per day of coverage and are often a modest addition to the cost of the trip. Trip protection is priced as a percentage of your prepaid trip cost. The quote links on this page show live pricing for your actual dates and travelers.",
  },
  {
    q: "Where do I get help if something goes wrong abroad?",
    a: "Every plan includes 24/7 multilingual assistance staffed by nurses, doctors, and case managers who handle emergencies, evacuations, and provider referrals. You also have our office line at 214-272-2769 for claims questions and renewals.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function TravelInsurancePage() {
  return (
    <>
      <JsonLd data={faqSchema} />

      {/* HERO */}
      <section className="bg-navy text-white py-20 md:py-28 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8A45C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="container-main text-center animate-fade-in-up relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-gold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            International Travel &amp; Medical Insurance
          </div>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Your Health Plan Stops at the Border
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-6">
            Medicare will not cover you abroad, and most domestic plans will not either.
            International travel medical coverage does, from a routine clinic visit to a
            $200,000 air ambulance home.
          </p>
          <p className="text-white/60 text-sm max-w-2xl mx-auto mb-10">
            Medical limits up to $8,000,000. Evacuation up to $1,000,000. Live pricing, direct from the carrier, no markup.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://www.imglobal.com/img-insurance-plans?IMGAC=530834`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary text-base"
            >
              Compare Travel Plans
            </a>
            <a href="#plans" className="btn btn-outline text-base !text-white !border-white/40 hover:!border-white">
              See Plan Limits
            </a>
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              Two Jobs, Two Different Products
            </h2>
            <p className="text-charcoal/70">
              Travel insurance is really two kinds of coverage, and most travelers end up needing both.
              Travel medical pays for getting sick or hurt while you are away. Trip protection pays you
              back when the trip itself falls apart.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            <div className="bg-cream rounded-2xl p-8 border border-navy/10">
              <h3 className="heading-serif text-2xl text-navy mb-3">Travel Medical Insurance</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                Health coverage for the time you are abroad. It pays medical bills, emergency
                evacuation, and related services. This is what you actually need if you are leaving
                the country, whether you are a U.S. traveler going overseas, a visitor coming into the
                U.S., a student on a study abroad program, or a crew working at sea.
              </p>
            </div>
            <div className="bg-cream rounded-2xl p-8 border border-navy/10">
              <h3 className="heading-serif text-2xl text-navy mb-3">Trip Protection Insurance</h3>
              <p className="text-charcoal/70 text-sm leading-relaxed">
                Protection for the money you have already spent. It refunds prepaid trip costs when
                you cancel or interrupt for a covered reason, and it bundles in medical, baggage, and
                delay benefits. If you have paid real money for the trip, this is the coverage that
                keeps you from losing it.
              </p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="bg-white rounded-xl p-6 border border-navy/10 shadow-sm">
                <div className="w-8 h-1 bg-gold rounded-full mb-4" />
                <h3 className="text-navy font-semibold mb-2">{b.title}</h3>
                <p className="text-sm text-charcoal/70 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" className="py-16 md:py-24 bg-cream">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              Plans and Real Benefit Limits
            </h2>
            <p className="text-charcoal/70">
              Every link below goes straight to live pricing and the online application. No markup,
              no middleman fee. If you want help choosing, call us and we will walk the options with you.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plans.map((p) => (
              <div
                key={p.name}
                className="bg-white rounded-2xl p-7 border border-navy/10 shadow-sm flex flex-col"
              >
                <span className="text-[11px] uppercase tracking-widest text-gold font-semibold mb-2">
                  {p.tag}
                </span>
                <h3 className="heading-serif text-xl text-navy mb-2">{p.name}</h3>
                <p className="text-sm text-charcoal/70 leading-relaxed mb-4">{p.who}</p>
                <ul className="space-y-2 mb-6">
                  {p.limits.map((l) => (
                    <li key={l} className="flex gap-2 text-sm text-charcoal/80">
                      <span className="text-sage font-bold">&#10003;</span>
                      <span>{l}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto space-y-2">
                  <a
                    href={p.quote}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary w-full justify-center text-sm"
                  >
                    Get Live Pricing
                  </a>
                  {p.second && (
                    <a
                      href={p.second.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline w-full justify-center text-sm"
                    >
                      {p.second.label}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-main">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              How This Compares to the Airline Checkbox
            </h2>
            <p className="text-charcoal/70">
              Booking a flight usually offers one travel insurance product at checkout. It is the most
              common way people buy coverage, and it is usually the thinnest medical coverage in the
              market, because it is built for cancellation first and medical second. Published benefit
              limits, side by side:
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-navy/10 shadow-sm">
            <table className="w-full text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-5 py-4 text-left font-semibold">Benefit</th>
                  <th className="px-5 py-4 text-left font-semibold">
                    Typical checkout upgrade
                    <span className="block font-normal normal-case text-white/70 text-xs">
                      Allianz OneTrip Prime
                    </span>
                  </th>
                  <th className="px-5 py-4 text-left font-semibold">
                    IMG iTravelInsured Travel SE
                    <span className="block font-normal normal-case text-white/70 text-xs">
                      what we place
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {comparison.map((row, i) => (
                  <tr key={row.benefit} className={i % 2 ? "bg-cream/60" : ""}>
                    <td className="px-5 py-4 text-charcoal/80 border-b border-navy/5">{row.benefit}</td>
                    <td className="px-5 py-4 text-charcoal/60 border-b border-navy/5">{row.typical}</td>
                    <td
                      className={`px-5 py-4 border-b border-navy/5 font-semibold ${
                        row.best ? "text-sage" : "text-navy"
                      }`}
                    >
                      {row.ours}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-charcoal/50 mt-4 max-w-3xl">
            Benefit limits as published by each carrier on their own plan pages and comparison charts
            in 2026. Coverage varies by plan and by state, and sublimits apply. Read the policy
            documents before you buy, and ask us if you want them explained.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-cream">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy text-center mb-12">
            Travel Insurance Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <details
                key={f.q}
                className="bg-white rounded-xl border border-navy/10 p-6 group"
                open={false}
              >
                <summary className="cursor-pointer font-semibold text-navy list-none flex justify-between gap-4">
                  <span>{f.q}</span>
                  <span className="text-gold group-open:rotate-180 transition-transform">&#9660;</span>
                </summary>
                <p className="text-sm text-charcoal/70 leading-relaxed mt-4">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-navy text-white">
        <div className="container-main text-center max-w-3xl">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4">Going Somewhere This Year?</h2>
          <p className="text-white/70 mb-8">
            Send us your dates and destination and we will pull live pricing for the plans that fit
            your trip, then explain exactly what is and is not covered before you go.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact?utm_source=travel-insurance&utm_medium=site-cta" className="btn btn-gold">
              Ask a Travel Insurance Question
            </Link>
            <a href="tel:2142722769" className="btn btn-outline !text-white !border-white/40 hover:!border-white">
              Call 214-272-2769
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
