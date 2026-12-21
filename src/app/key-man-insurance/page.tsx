import type { Metadata } from "next";
import Link from "next/link";
import HowItWorksSteps from "@/components/HowItWorksSteps";
import JsonLd from "@/components/JsonLd";
import ReviewBadge from "@/components/ReviewBadge";
import KeyManQuoteForm from "@/components/KeyManQuoteForm";

export const metadata: Metadata = {
  alternates: { canonical: "/key-man-insurance" },
  title: "Key Man Life Insurance (Key Person) | Protect Your Business | ApplyForLife",
  description:
    "Key man (key person) life insurance protects your business if a critical employee, executive, or owner dies. Compare rates from 30+ top carriers in minutes. Free, no-obligation review. Licensed in 40+ states.",
  keywords:
    "key man life insurance, key person insurance, key employee insurance, business life insurance for key employees, key man insurance rates, protect your business key person",
  openGraph: {
    title: "Key Man Life Insurance (Key Person) | ApplyForLife",
    description:
      "If your business depends on one person, key person insurance protects you. Tax-free death benefit paid to the business. Compare 30+ carriers. Get a free review.",
    type: "website",
  },
};

const whoNeedsIt = [
  {
    title: "Your #1 salesperson or rainmaker",
    desc: "One person drives a large share of revenue and has relationships clients follow.",
  },
  {
    title: "Your founder or owner",
    desc: "The business relies on your expertise, licenses, and personal relationships to operate and get credit.",
  },
  {
    title: "A licensed professional",
    desc: "Doctors, contractors, attorneys, and other licensed pros whose name and license anchor the firm.",
  },
  {
    title: "Your technical brain",
    desc: "The person who holds the product, system, or process knowledge nobody else can quickly replace.",
  },
  {
    title: "A loan guarantor",
    desc: "Lenders may require coverage on a guarantor to keep your SBA loan or credit line in good standing.",
  },
  {
    title: "Your succession partner",
    desc: "Coverage that funds a buy-sell or keeps the business alive through a transition.",
  },
];

const faqs = [
  {
    q: "What is key man life insurance?",
    a: "Key man (or key person) insurance is a life insurance policy owned and paid for by the business, with the business as the sole beneficiary. It pays a tax-free death benefit if a critical employee, executive, or owner dies, giving the company cash to recruit, hire, and train a replacement while keeping operations and obligations intact.",
  },
  {
    q: "How much key person coverage do I need?",
    a: "A common rule of thumb is 5-10x the key person's annual compensation. More precise methods include replacement cost (recruiting and training), contribution to revenue (the share of income the person drives), and multiples of their earnings. We'll help you run the right calculation for your situation.",
  },
  {
    q: "Who owns the policy and who pays the premiums?",
    a: "The business owns the policy, pays the premiums, and is the sole beneficiary. Premiums are generally not tax-deductible, but the death benefit is received income tax-free. You can choose term or permanent coverage depending on whether you need protection for a fixed period or want a lasting benefit.",
  },
  {
    q: "Can I get key man coverage without a medical exam?",
    a: "Yes. Many carriers offer no-exam policies up to roughly $500K, issued in days instead of weeks, at a slightly higher rate. For larger amounts ($1M+) a paramedical exam is typically required, and we handle all of that for you.",
  },
  {
    q: "Do I need key person insurance if I'm a sole proprietor?",
    a: "Often yes. If your business depends on your personal expertise, licenses, or client relationships and would struggle without you, key person coverage makes sense. It can also fund a succession plan or satisfy a lender's collateral requirement on a business loan.",
  },
  {
    q: "What's the difference between key man and buy-sell insurance?",
    a: "Key man insurance pays the business if a critical person dies. Buy-sell insurance funds an agreement between partners so surviving owners can buy out a deceased partner's share. Both are typically business-owned policies, but they solve different problems. This page is about key person protection specifically.",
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

export default function KeyManInsurancePage() {
  return (
    <>
      <JsonLd data={faqSchema} />

      {/* ───── HERO ───── */}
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
            Key Man (Key Person) Insurance
          </div>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            What Happens to Your Business If Your Key Person Is Gone Tomorrow?
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-6">
            We shop 30+ top carriers so your business gets the lowest rate
            on key person coverage. You do the deciding, we do the comparing.
            No markup, no obligation, no pressure.
          </p>
          <p className="text-white/60 text-sm max-w-2xl mx-auto mb-10">
            Business-owned. Business-paid. Business-beneficiary. Tax-free death benefit. Compare rates in 2 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <a href="#quote" className="btn btn-primary text-base">
                        Get A Free Key Person Quote
                      </a>
                      <a href="#how-it-works" className="btn btn-outline text-base !text-white !border-white/40 hover:!border-white">
                        How It Works
                      </a>
                    </div>
          <div className="mt-8 flex flex-col items-center gap-3">
            <ReviewBadge light />
            <div className="flex items-center justify-center gap-6 text-white/50 text-xs">
              <span>30+ Years Experience</span>
              <span className="w-px h-4 bg-white/20" />
              <span>30+ Carriers</span>
              <span className="w-px h-4 bg-white/20" />
              <span>Licensed in 40+ States</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───── INLINE QUOTE FORM (kill the extra click) ───── */}
      <section id="quote" className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
            <div>
              <div className="inline-flex items-center gap-2 bg-white rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-navy border border-gold/30 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                Get Your Exact Rate
              </div>
              <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
                See What Key Person Coverage Costs Your Business
              </h2>
              <div className="gold-divider mb-6" />
              <p className="text-charcoal/80 text-lg leading-relaxed mb-4">
                A licensed agent shops 30+ top carriers and brings you the
                lowest rate. No markup, no obligation, no pressure. One quick
                form and you&apos;ll have your options within a business day.
              </p>
              <ul className="space-y-3 mb-8 text-sm text-charcoal/80">
                <li className="flex items-start gap-3">
                  <span className="text-sage mt-0.5 shrink-0 font-bold">✓</span>
                  Compare 30+ carriers in minutes, not days
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sage mt-0.5 shrink-0 font-bold">✓</span>
                  No-exam options available up to ~$500K
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-sage mt-0.5 shrink-0 font-bold">✓</span>
                  5.0 rating from 33 Google reviews
                </li>
              </ul>
              <ReviewBadge />
              <p className="text-charcoal/60 text-sm mt-4">
                Questions now? Call{" "}
                <a href="tel:2142722769" className="text-navy font-semibold hover:text-gold transition-colors">
                  214-272-2769
                </a>
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 md:p-8 shadow-lg border border-navy/5">
              <h3 className="heading-serif text-2xl text-navy mb-2">
                Request Your Key Man Quote
              </h3>
              <p className="text-charcoal/60 text-sm mb-6">
                Licensed agent, straight answers. Most quotes within 1 business day.
              </p>
              <KeyManQuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* ───── THE PROBLEM ───── */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div>
              <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
                The Hard Truth: Some People Can&apos;t Be Replaced Overnight
              </h2>
              <div className="gold-divider mb-8" />
              <p className="text-charcoal/80 text-lg leading-relaxed mb-4">
                Most small and mid-sized businesses rely on a handful of people who carry
                the revenue, the relationships, and the expertise. When one of them dies or
                becomes disabled, the money doesn&apos;t stop flowing out even though it stops
                coming in:
              </p>
              <ul className="space-y-4 mb-6">
                {[
                  "Revenue drops the moment clients or deals tied to that person stall.",
                  "Payroll, rent, loan payments, and overhead continue unchanged.",
                  "Replacing that person takes months and often a meaningful recruiting and training budget.",
                  "Lenders can call a loan or cut a credit line if the guarantor is gone.",
                  "The scramble can force owners to sell or borrow at the worst possible time.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-charcoal/80 text-sm">
                    <span className="text-sage mt-0.5 shrink-0 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-charcoal/80 text-sm leading-relaxed">
                Key person insurance exists so a shock like this becomes a manageable
                problem instead of a business-ending one.
              </p>
            </div>
            <div className="bg-navy text-white rounded-xl p-8 md:p-10">
              <h3 className="heading-serif text-2xl mb-6">What It Does for You</h3>
              <ul className="space-y-4">
                {[
                  { t: "Pays the business, tax-free", d: "The death benefit goes to the company, not the family, so the business has cash when it needs it most." },
                  { t: "Buys time to replace your key person", d: "Funds the search, hiring, and training of a qualified replacement without fire-selling the company." },
                  { t: "Keeps lenders and creditors comfortable", d: "Reassures banks and suppliers that the business can meet its obligations." },
                  { t: "Stabilizes owners and partners", d: "Removes the panic that leads to bad decisions under pressure." },
                ].map((x) => (
                  <li key={x.t}>
                    <strong className="text-gold block mb-1 text-sm">{x.t}</strong>
                    <span className="text-white/70 text-sm leading-relaxed">{x.d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ───── WHO NEEDS IT ───── */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <div className="text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              Does Your Business Depend on Someone Like This?
            </h2>
            <div className="gold-divider mx-auto" />
            <p className="text-charcoal/60 text-sm mt-6 max-w-2xl mx-auto">
              If you nodded at any of these, key person coverage is worth a serious look.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {whoNeedsIt.map((item) => (
              <div
                key={item.title}
                className="bg-cream rounded-xl p-6 border border-gold/20 hover:shadow-lg hover:border-gold/40 transition-all"
              >
                <div className="w-10 h-1 bg-gold rounded mb-4" />
                <h3 className="text-base font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-charcoal/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── HOW IT WORKS ───── */}
      <section className="bg-white py-20 md:py-24" id="how-it-works">
        <div className="container-main">
          <div className="text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">How It Works</h2>
            <div className="gold-divider mx-auto" />
            <p className="text-charcoal/60 text-sm mt-6">
              Getting your business covered is simpler than you think.
            </p>
          </div>
          <HowItWorksSteps />
        </div>
      </section>

      {/* ───── RATES ───── */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              What Does Key Person Insurance Cost?
            </h2>
            <div className="gold-divider mx-auto" />
            <p className="text-charcoal/60 text-sm mt-6 max-w-2xl mx-auto">
              Far less than most owners expect. Policies commonly start in the low hundreds
              per year for younger key employees. Your exact rate depends on age, health,
              coverage amount, and term length.
            </p>
          </div>
          <div className="max-w-3xl mx-auto text-center">
            <div className="grid sm:grid-cols-3 gap-6">
              {[
                { amt: "$250K", note: "typical no-exam starting point" },
                { amt: "$500K", note: "strong coverage for most key roles" },
                { amt: "$1M+", note: "for owners and high-revenue producers" },
              ].map((c) => (
                <div key={c.amt} className="bg-white rounded-xl p-8 border border-gold/20">
                  <div className="heading-serif text-4xl text-navy mb-2">{c.amt}</div>
                  <p className="text-charcoal/60 text-sm">{c.note}</p>
                </div>
              ))}
            </div>
            <a
              href="/key-man-quote?utm_source=key-man-insurance&utm_medium=rates-cta"
              className="btn btn-primary text-base mt-10"
            >
              Get Your Exact Rate
            </a>
          </div>
        </div>
      </section>

      {/* ───── WHY US ───── */}
      <section className="bg-navy text-white py-20 md:py-24">
        <div className="container-main">
          <div className="text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl mb-4">Why ApplyForLife?</h2>
            <div className="w-16 h-0.5 bg-gold mx-auto" />
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl heading-serif text-gold mb-2">30+</div>
              <p className="text-sm uppercase tracking-widest text-white/50 mb-3">Years Experience</p>
              <p className="text-white/70 text-sm leading-relaxed">
                Since 1994, we&apos;ve helped businesses coast to coast protect the people they depend on.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl heading-serif text-gold mb-2">30+</div>
              <p className="text-sm uppercase tracking-widest text-white/50 mb-3">Top Carriers</p>
              <p className="text-white/70 text-sm leading-relaxed">
                As an independent agency we represent every major insurer, so you get real choice and real competition on price.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl heading-serif text-gold mb-2">40+</div>
              <p className="text-sm uppercase tracking-widest text-white/50 mb-3">States Licensed</p>
              <p className="text-white/70 text-sm leading-relaxed">
                Based in Texas. Licensed coast to coast. We can protect your business wherever you operate.
              </p>
            </div>
          </div>
          <div className="mt-14 max-w-3xl mx-auto bg-white/5 rounded-xl p-8 border border-white/10">
            <p className="text-white/80 text-base leading-relaxed text-center italic">
              &ldquo;I&apos;ve spent 30+ years helping business owners protect what they&apos;ve built.
              If your company depends on one or two people, key person coverage is one of the
              smartest investments you can make. Let me show you the numbers.&rdquo;
            </p>
            <p className="text-gold text-sm mt-4 text-center">Powered by SJL Insurance Agency</p>
          </div>
        </div>
      </section>

      {/* ───── FAQ ───── */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <div className="text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Key Person Insurance FAQs</h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="bg-cream rounded-xl border border-gold/20 p-5 group">
                <summary className="text-navy font-semibold text-sm cursor-pointer list-none flex items-center justify-between gap-4">
                  <span>{faq.q}</span>
                  <span className="text-gold shrink-0 transition-transform group-open:rotate-45 text-lg leading-none">+</span>
                </summary>
                <p className="mt-4 text-charcoal/70 text-sm leading-relaxed border-t border-gold/10 pt-4">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ───── FINAL CTA ───── */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            Don&apos;t Wait Until It&apos;s Too Late
          </h2>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto mb-8">
            One conversation is all it takes to see whether your business is exposed and what
            coverage would cost. No obligation, no pressure, straight answers.
          </p>
          <a href="/key-man-quote?utm_source=key-man-insurance&utm_medium=final-cta" className="btn btn-primary text-base mb-4">
            Get A Free Key Person Quote
          </a>
          <p className="text-charcoal/50 text-sm">
            Questions? Call{" "}
            <a href="tel:2142722769" className="text-navy font-semibold hover:text-gold transition-colors">
              214-272-2769
            </a>{" "}
            or email{" "}
            <a href="mailto:applyforlife@sjlagency.com" className="text-navy font-semibold hover:text-gold transition-colors">
              applyforlife@sjlagency.com
            </a>
          </p>
          <p className="text-charcoal/40 text-xs mt-4">
            Prefer to start elsewhere?{" "}
            <Link href="/business-life-insurance" className="text-navy underline hover:text-gold">
              See all business life insurance options
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
