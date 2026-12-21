import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import ReviewBadge from "@/components/ReviewBadge";
import InlineQuoteForm from "@/components/InlineQuoteForm";

export const metadata: Metadata = {
  alternates: { canonical: "/danielagency" },
  title: "Daniel Agency Clients | Welcome to ApplyForLife",
  description:
    "Daniel Insurance Agency is now powered by ApplyForLife. Same licensed agents, same 100+ carriers, better tools. Compare rates and get your free quote.",
};

// Health and lifestyle niches Daniel Agency has specialized in since 1985.
const specialties = [
  {
    title: "Pilots",
    desc: "Aviation ratings, hours logged, and carrier guidelines handled by agents who know the aviation market.",
  },
  {
    title: "Cigar and Cigarette Smokers",
    desc: "You do not have to be a non-smoker to get approved. Rates depend on carrier, and we know which ones compete.",
  },
  {
    title: "Doctors and Dentists",
    desc: "Life and disability income coverage for physicians, including own-occupation disability definitions.",
  },
  {
    title: "Type 2 Diabetes",
    desc: "A controlled A1C opens better doors than most people are told. We shop the carriers that underwrite it fairly.",
  },
  {
    title: "Heart Disease",
    desc: "Recent events, stents, and medication history all matter. We present your case to the right underwriters.",
  },
  {
    title: "Prostate Cancer History",
    desc: "Time since treatment and current PSA drive the offer. Many survivors qualify for standard rates.",
  },
  {
    title: "Sleep Apnea",
    desc: "Compliance with CPAP and your AHI score determine your class. We know who gives credit for treatment.",
  },
  {
    title: "Higher Build and Weight",
    desc: "Height and weight charts vary widely by carrier. What is a decline with one is preferred with another.",
  },
  {
    title: "Key Man and Buy-Sell",
    desc: "Business life insurance to protect a partner, a company, or a loan, with the paperwork done right.",
  },
];

const nextSteps = [
  {
    href: "/term-life",
    title: "Compare Term Life Rates",
    desc: "See real rates from 30+ carriers in about two minutes. No exam options available.",
  },
  {
    href: "/no-exam-life-insurance",
    title: "No Exam Coverage",
    desc: "Fully underwritten, no medical exam, decisions in days instead of weeks.",
  },
  {
    href: "/key-man-insurance",
    title: "Business and Key Person",
    desc: "Protect your company, your partners, and your buy-sell agreement.",
  },
  {
    href: "/disability",
    title: "Disability Income",
    desc: "Replace income if illness or injury keeps you out of work.",
  },
];

export default function DanielAgencyPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://www.applyforlife.com",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Daniel Agency Clients",
                  item: "https://www.applyforlife.com/danielagency",
                },
              ],
            },
            {
              "@type": "Organization",
              name: "Daniel Insurance Agency, LLC",
              foundingDate: "1985",
              founder: { "@type": "Person", name: "Alan Daniel" },
              telephone: "+1-215-801-8791",
              email: "alan@danielagency.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Holland",
                addressRegion: "PA",
                addressCountry: "US",
              },
              parentOrganization: {
                "@type": "Organization",
                name: "ApplyForLife",
                url: "https://www.applyforlife.com",
              },
            },
          ],
        }}
      />

      {/* Hero */}
      <section className="bg-navy text-white py-20 md:py-28">
        <div className="container-main text-center animate-fade-in-up">
          <p className="text-gold/80 text-sm font-semibold uppercase tracking-wider mb-4">
            Daniel Insurance Agency, LLC
          </p>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Welcome, Daniel Agency Clients.{" "}
            <span className="text-gold">Your Coverage Just Got a Bigger Toolbox.</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8">
            Alan Daniel has been protecting families since 1984, more than 42 years in the business.
            Daniel Insurance Agency is now powered by ApplyForLife. The same agents you know, the
            same 100+ carriers, and a faster way to shop the market for the lowest rate.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="#quote"
              className="btn btn-gold text-base"
            >
              Get My Free Quote
            </Link>
            <a
              href="tel:2158018791"
              className="btn border-2 border-white/40 text-white hover:bg-white/10 text-base"
            >
              Call 215-801-8791
            </a>
          </div>
          <div className="mt-8 flex flex-col items-center gap-3">
            <ReviewBadge light />
          </div>
          <p className="text-white/50 text-sm mt-3">
            No obligation. Nothing to sign. Your current policy stays exactly as it is.
          </p>
        </div>
      </section>

      {/* ───── INLINE QUOTE FORM (kill the extra click) ───── */}
      <section id="quote" className="bg-white py-20 md:py-24">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
            <div>
              <div className="inline-flex items-center gap-2 bg-cream rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-navy border border-gold/30 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                Get Your Free Quote
              </div>
              <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
                Check Your Rates in About Two Minutes
              </h2>
              <div className="gold-divider mb-6" />
              <p className="text-charcoal/80 text-lg leading-relaxed mb-4">
                The same agents you know, now backed by 100+ carriers and
                instant side-by-side comparison. A licensed agent shops the
                whole market and brings you the lowest rate. No markup, no
                obligation.
              </p>
              <ul className="space-y-3 mb-8 text-sm text-charcoal/80">
                <li className="flex items-start gap-3">
                  <span className="text-sage mt-0.5 shrink-0 font-bold">✓</span>
                  Compare 100+ carriers in about two minutes
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sage mt-0.5 shrink-0 font-bold">✓</span>
                  No-exam options available
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sage mt-0.5 shrink-0 font-bold">✓</span>
                  5.0 rating from 33 Google reviews
                </li>
              </ul>
              <ReviewBadge />
              <p className="text-charcoal/60 text-sm mt-4">
                Questions now? Call{" "}
                <a href="tel:2158018791" className="text-navy font-semibold hover:text-gold transition-colors">
                  215-801-8791
                </a>
              </p>
            </div>
            <div>
              <InlineQuoteForm
                product="life"
                heading="Get your exact rate"
                subheading="Two minutes, no obligation, and a licensed agent does the comparing for you."
                utmSource="danielagency"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What This Means For You */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-5xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            What This Means for You
          </h2>
          <div className="gold-divider mx-auto mb-12" />
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Your Policy Does Not Change",
                desc: "If you already have coverage with us, it stays in force. Same carrier, same policy number, same beneficiaries. There is nothing to re-apply for and no new medical exam.",
              },
              {
                title: "Same Agents, Same Team",
                desc: "Alan Daniel and the Daniel Insurance Agency team are still the people you call. They are now backed by the licensed agents at ApplyForLife and SJL Insurance Agency, who handle the quoting, underwriting, and policy service.",
              },
              {
                title: "More Carriers, Not Fewer",
                desc: "You still have access to more than 100 highly rated life insurance carriers, now with instant side-by-side rate comparison instead of waiting on callbacks.",
              },
              {
                title: "A Better Way to Shop",
                desc: "Check live rates in seconds, review a policy you bought years ago, or add coverage for your business, your income, or your retirement planning.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl p-6 border border-gold/20 bg-cream/40"
              >
                <h3 className="text-lg font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-charcoal/70 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Daniel Agency */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            About Daniel Insurance Agency
          </h2>
          <div className="gold-divider mb-8" />
          <div className="text-charcoal/80 space-y-6 leading-relaxed">
            <p>
              Alan Daniel has been a licensed insurance agent since 1984, more than 42 years in the
              business, and started his own agency in 1985. He has been in the top 1% of the nation&apos;s
              highest producing life insurance agents ever since. Over those years he built Daniel
              Insurance Agency, LLC into a resourceful network of independent agents licensed across
              the country, doing business with more than 100 highly rated life insurance carriers.
            </p>
            <p>
              Daniel Agency has always been independent, which means the agents work for you and not
              for one insurance company. That is still true today. What changed is the technology
              behind the service. ApplyForLife and SJL Insurance Agency now power the quoting,
              underwriting, and policy service, so your agent can compare the whole market in
              minutes instead of days.
            </p>
            <p>
              The old website is retired, but nothing else is. You can reach the same team at the
              same phone number, and you now have a modern site to compare rates, request coverage,
              and manage your planning.
            </p>
          </div>
        </div>
      </section>

      {/* Specialties */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main max-w-6xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            We Know the Hard Cases
          </h2>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-charcoal/70 max-w-3xl mx-auto text-center mb-12">
            For decades Daniel Agency has been the agency people call when a standard quote comes
            back declined or rated. That underwriting expertise comes with you.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialties.map((item) => (
              <div
                key={item.title}
                className="rounded-xl p-6 border border-gold/20 hover:border-gold/50 transition-colors"
              >
                <h3 className="text-base font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-charcoal/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where to Start */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main max-w-5xl">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4 text-center">
            Where to Start
          </h2>
          <div className="gold-divider mx-auto mb-12" />
          <div className="grid md:grid-cols-2 gap-6">
            {nextSteps.map((item) => (
              <Link
                key={item.href}
                href={`${item.href}?utm_source=danielagency&utm_medium=site-link`}
                className="group rounded-xl p-6 bg-white border border-navy/10 hover:border-gold transition-colors block"
              >
                <h3 className="text-lg font-semibold text-navy mb-2 group-hover:text-gold transition-colors">
                  {item.title}
                </h3>
                <p className="text-charcoal/70 text-sm leading-relaxed">{item.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="bg-navy text-white py-20 md:py-24">
        <div className="container-main max-w-4xl">
          <h2 className="heading-serif text-3xl md:text-4xl mb-4 text-center">
            Same People. Still Here for You.
          </h2>
          <div className="gold-divider mx-auto mb-12" />
          <div className="grid md:grid-cols-2 gap-8 text-center md:text-left">
            <div>
              <h3 className="text-gold text-sm font-semibold uppercase tracking-wider mb-3">
                Daniel Insurance Agency, LLC
              </h3>
              <p className="text-white/80 leading-relaxed">Holland, PA</p>
              <p className="mt-3 space-y-1">
                <a
                  href="tel:2158018791"
                  className="block text-white/80 hover:text-gold transition-colors"
                >
                  215-801-8791
                </a>
                <a
                  href="mailto:alan@danielagency.com"
                  className="block text-white/80 hover:text-gold transition-colors"
                >
                  alan@danielagency.com
                </a>
              </p>
            </div>
            <div>
              <h3 className="text-gold text-sm font-semibold uppercase tracking-wider mb-3">
                ApplyForLife
              </h3>
              <p className="text-white/80 leading-relaxed">
                Quoting, underwriting, and policy service
                <br />
                Licensed in 40+ states, serving clients coast to coast
              </p>
            </div>
          </div>
          <div className="text-center mt-12">
            <Link
              href="/get-a-quote?utm_source=danielagency&utm_medium=footer-cta"
              className="btn btn-gold text-base"
            >
              Get My Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white py-20 md:py-24 text-center">
        <div className="container-main">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            Let&apos;s Make Sure Your Coverage Still Fits.
          </h2>
          <p className="text-charcoal/70 max-w-2xl mx-auto mb-8">
            Most of the clients we review have not had their policy looked at in years. Life changes.
            So do rates. A quick review costs you nothing and could save you real money.
          </p>
          <Link
            href="/get-a-quote?utm_source=danielagency&utm_medium=closing-cta"
            className="btn btn-primary text-base"
          >
            Review My Coverage
          </Link>
          <p className="text-xs text-charcoal/50 mt-8">
            Daniel Insurance Agency, LLC, powered by ApplyForLife and SJL Insurance Agency.
          </p>
        </div>
      </section>
    </>
  );
}