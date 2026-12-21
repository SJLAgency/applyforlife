import Link from "next/link";
import type { Metadata } from "next";
import BizLeadForm from "@/components/BizLeadForm";
import HowItWorksSteps from "@/components/HowItWorksSteps";

export const metadata: Metadata = {
  alternates: { canonical: "/business-life-insurance" },
  title: "Business Life Insurance | Key Man, Buy-Sell & Loan Collateral | ApplyForLife",
  description:
    "Business life insurance solutions, Key Person (Key Man), Buy-Sell Agreement funding, and Loan Collateral coverage. Compare rates from 30+ carriers. 30 years protecting businesses.",
  keywords:
    "key man life insurance, key person insurance, buy sell agreement life insurance, business loan collateral insurance, business life insurance, key employee insurance",
  openGraph: {
    title: "Business Life Insurance, Key Man, Buy-Sell & Loan Collateral | ApplyForLife",
    description:
      "Protect your business with the right life insurance. Key person coverage, buy-sell funding, and loan collateral, from 30+ top carriers. Get a free quote.",
    type: "website",
  },
};

const benefits = [
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12">
        <circle cx="32" cy="32" r="28" stroke="#C8A45C" strokeWidth="2" fill="#F7F4EF" />
        <path d="M22 34l6 6 14-14" stroke="#5B8C5A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Protection Against Financial Loss",
    desc: "Tax-free death benefit replaces the revenue and stability lost when a critical team member passes away unexpectedly.",
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12">
        <circle cx="32" cy="32" r="28" stroke="#C8A45C" strokeWidth="2" fill="#F7F4EF" />
        <path d="M20 32h24M32 20v24" stroke="#0F2B4A" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    title: "Replacing Lost Revenue",
    desc: "Funds to recruit, hire, and train a qualified replacement, without the pressure to sell or liquidate the business.",
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12">
        <circle cx="32" cy="32" r="28" stroke="#C8A45C" strokeWidth="2" fill="#F7F4EF" />
        <rect x="20" y="28" width="24" height="16" rx="2" stroke="#0F2B4A" strokeWidth="2" fill="#F7F4EF" />
        <path d="M26 28v-4a6 6 0 0112 0v4" stroke="#0F2B4A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    title: "Debt Repayment & Loan Security",
    desc: "Satisfies lender requirements for SBA loans, commercial mortgages, and lines of credit, keeping loans in good standing.",
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12">
        <circle cx="32" cy="32" r="28" stroke="#C8A45C" strokeWidth="2" fill="#F7F4EF" />
        <path d="M24 44V28l8-6 8 6v16" stroke="#0F2B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28 44V36h8v8" stroke="#0F2B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Business Continuity",
    desc: "Ensures your company survives the transition, keeping operations running, partners protected, and obligations met.",
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12">
        <circle cx="32" cy="32" r="28" stroke="#C8A45C" strokeWidth="2" fill="#F7F4EF" />
        <rect x="18" y="26" width="28" height="20" rx="3" stroke="#0F2B4A" strokeWidth="2" />
        <path d="M22 34h20M22 40h12" stroke="#0F2B4A" strokeWidth="2" strokeLinecap="round" />
        <path d="M28 18l4-2 4 2" stroke="#0F2B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Partnership Protection",
    desc: "Funds a buy-sell agreement so surviving partners can purchase a deceased owner's share without financial strain.",
  },
  {
    icon: (
      <svg viewBox="0 0 64 64" fill="none" className="w-12 h-12">
        <circle cx="32" cy="32" r="28" stroke="#C8A45C" strokeWidth="2" fill="#F7F4EF" />
        <path d="M20 44V24l12-8 12 8v20" stroke="#0F2B4A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="32" cy="34" r="4" stroke="#5B8C5A" strokeWidth="2" />
      </svg>
    ),
    title: "Lender Requirement",
    desc: "Many commercial lenders and SBA programs require a life insurance policy as collateral, we help you meet that requirement cost-effectively.",
  },
];

const rateData = [
  { age: 30, female250: "$100", male250: "$107", female500: "$140", male500: "$155" },
  { age: 40, female250: "$125", male250: "$127", female500: "$185", male500: "$195" },
  { age: 50, female250: "$223", male250: "$275", female500: "$263", male500: "$395" },
  { age: 60, female250: "$490", male250: "$663", female500: "$870", male500: "$1,225" },
];

const faqs = [
  {
    q: "What's the difference between Key Man, Buy-Sell, and Loan Collateral insurance?",
    a: "Key Man (Key Person) insurance protects your business from financial loss if a critical employee dies or becomes disabled. Buy-Sell insurance funds a partnership agreement so surviving owners can buy out a deceased partner's share. Loan Collateral insurance satisfies a lender's requirement to secure business debt. All three are typically term life policies owned and paid for by the business.",
  },
  {
    q: "Who pays the premiums on a key person policy?",
    a: "The business pays the premiums, owns the policy, and is the sole beneficiary. The premium is typically not tax-deductible, but the death benefit is received income tax-free.",
  },
  {
    q: "How much key person coverage does my business need?",
    a: "A common rule of thumb is 5-10× the key person's annual compensation. More precise methods include replacement cost (hiring and training), contribution to revenue (what percentage of revenue they drive), and the multiples-of-income approach. We'll walk you through the right calculation for your situation.",
  },
  {
    q: "Can I get coverage without a medical exam?",
    a: "Yes, many carriers offer no-exam policies up to $500K or more, depending on age and health. These policies cost slightly more but can be issued in days instead of weeks. For larger amounts ($1M+), a paramedical exam is typically required but we handle everything.",
  },
  {
    q: "Do I need key person insurance if I'm a sole proprietor?",
    a: "It depends. If your business relies on your personal expertise, licenses, or relationships, and would struggle to operate without you, key person coverage makes sense. It can also fund a succession plan or satisfy a lender's collateral requirement on your business loan.",
  },
  {
    q: "How long does it take to set up a business life insurance policy?",
    a: "A no-exam policy can be issued in as little as 2-3 business days. Policies with a paramedical exam typically take 2-4 weeks from application to approval. We'll guide you through every step.",
  },
];

const coverageCards = [
  {
    id: "key-man",
    icon: "🔑",
    title: "Key Person (Key Man) Insurance",
    subtitle: "Protect Your Most Valuable People",
    points: [
      "Replaces the financial loss of a critical employee, executive, or owner",
      "Tax-free death benefit paid directly to the business",
      "Funds recruitment, training, and stabilization after a loss",
      "Policies start as low as ~$100/year for younger key employees",
      "No-exam options available for fast issuance",
    ],
    cta: "Get Key Person Coverage",
    href: "/key-man-insurance?utm_source=business-life-insurance&utm_medium=site-link",
  },
  {
    id: "buy-sell",
    icon: "🤝",
    title: "Buy-Sell Agreement Funding",
    subtitle: "Protect Your Partnership",
    points: [
      "Ensures surviving partners can buy out a deceased owner's share",
      "Prevents the business from falling into outside hands",
      "Provides fair compensation to the deceased partner's family",
      "Cross-purchase and entity-purchase structures available",
      "A standard requirement in any well-drafted partnership agreement",
    ],
    cta: "Fund Your Buy-Sell",
    href: "/get-a-quote?utm_source=business-life-insurance&utm_medium=site-link",
  },
  {
    id: "loan-collateral",
    icon: "🏦",
    title: "Loan Collateral Insurance",
    subtitle: "Satisfy Your Lender's Requirements",
    points: [
      "Required by many commercial lenders and SBA programs",
      "Protects the lender (and your business) if a guarantor passes away",
      "Term coverage, the most cost-effective way to meet collateral requirements",
      "Policy amount typically matches or exceeds the loan value",
      "Can be assigned to the lender as collateral",
    ],
    cta: "Secure Your Loan",
    href: "/get-a-quote?utm_source=business-life-insurance&utm_medium=site-link",
  },
];

export default function BusinessLifeInsurancePage() {
  return (
    <>
      {/* ───── HERO ───── */}
      <section className="bg-navy text-white py-20 md:py-28 relative overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C8A45C' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />

        <div className="container-main text-center animate-fade-in-up relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 text-xs uppercase tracking-widest text-gold mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Business Life Insurance
          </div>
          <h1 className="heading-serif text-3xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto">
            Business Life Insurance Designed for What You&apos;re Building
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
            Compare coverage from 30+ top carriers in minutes. Our licensed team matches your business size, debt structure, and growth plan, nationwide, digital, and built for founders who move fast.
          </p>
          <p className="text-white/60 text-sm max-w-2xl mx-auto mb-10">
            Business-owned. Business-paid. Business-beneficiary. Compare rates in 2 minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/get-a-quote?utm_source=business-life-insurance&utm_medium=site-link" className="btn btn-primary text-base">
              Get a Free Quote
            </a>
            <a href="#how-it-works" className="btn btn-outline text-base !text-white !border-white/40 hover:!border-white">
              How It Works
            </a>
          </div>
          <div className="mt-8 flex items-center justify-center gap-6 text-white/50 text-xs">
            <span>30+ Years Experience</span>
            <span className="w-px h-4 bg-white/20" />
            <span>30+ Carriers</span>
            <span className="w-px h-4 bg-white/20" />
            <span>Licensed in 40+ States</span>
          </div>
        </div>
      </section>

      {/* ───── BENEFITS GRID ───── */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <div className="text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              Why Businesses Need Life Insurance Protection
            </h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {benefits.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-6 border border-gold/20 hover:shadow-lg hover:border-gold/40 transition-all"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-base font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-charcoal/70 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── WHAT IS BUSINESS LIFE INSURANCE ───── */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <div className="max-w-4xl mx-auto">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              What Is Business Life Insurance?
            </h2>
            <div className="gold-divider mb-8" />
            <p className="text-charcoal/80 text-lg leading-relaxed mb-6">
              Business life insurance is a life insurance policy <strong>owned and paid for by your business</strong>, 
              with the business as the sole beneficiary. Unlike personal life insurance (which protects your family),
              business life insurance protects your company&apos;s financial future.
            </p>
            <p className="text-charcoal/80 text-lg leading-relaxed mb-6">
              It comes in three primary forms, each serving a different purpose:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-start gap-3 text-charcoal/80">
                <span className="text-gold font-bold mt-0.5 shrink-0">✦</span>
                <span><strong>Key Person (Key Man) Insurance</strong> protects against the financial loss of a critical employee, executive, or owner.</span>
              </li>
              <li className="flex items-start gap-3 text-charcoal/80">
                <span className="text-gold font-bold mt-0.5 shrink-0">✦</span>
                <span><strong>Buy-Sell Agreement Funding</strong> ensures surviving business partners have the cash to buy out a deceased owner&apos;s share.</span>
              </li>
              <li className="flex items-start gap-3 text-charcoal/80">
                <span className="text-gold font-bold mt-0.5 shrink-0">✦</span>
                <span><strong>Loan Collateral Insurance</strong> satisfies lender requirements for SBA loans, commercial mortgages, and business lines of credit.</span>
              </li>
            </ul>
            <p className="text-charcoal/80 text-lg leading-relaxed">
              The death benefit is generally received <strong>income tax-free</strong>{" "}by the business,
               providing liquidity exactly when it&apos;s needed most.
            </p>
          </div>
        </div>
      </section>

      {/* ───── LEAD CAPTURE FORM ───── */}
      <section className="bg-navy text-white py-16 md:py-20">
        <div className="container-main">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="heading-serif text-3xl md:text-4xl mb-4">
                Get Your Free Business Protection Review
              </h2>
              <div className="w-16 h-0.5 bg-gold mx-auto mb-6" />
              <p className="text-white/70 text-sm">
                No obligation. No pressure. Compare rates from 30+ top carriers.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-lg">
              <h3 className="heading-serif text-2xl text-navy mb-2 text-center">Request Your Free Review</h3>
              <p className="text-charcoal/60 text-sm text-center mb-8">
                I&apos;ll personally review your situation and recommend the right solution. Most quotes returned within 24 hours.
              </p>
              <BizLeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* ───── THREE COVERAGE TYPES ───── */}
      <section className="bg-cream py-20 md:py-24" id="coverage-types">
        <div className="container-main">
          <div className="text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              Three Ways to Protect Your Business
            </h2>
            <div className="gold-divider mx-auto" />
          </div>

          <div className="space-y-10 max-w-5xl mx-auto">
            {coverageCards.map((card, idx) => (
              <div
                key={card.id}
                id={card.id}
                className="bg-white rounded-xl border border-gold/20 p-8 md:p-10 scroll-mt-24"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="text-5xl shrink-0">{card.icon}</div>
                  <div className="flex-1">
                    <p className="text-gold text-xs uppercase tracking-widest font-semibold mb-1">
                      Coverage Type {idx + 1}
                    </p>
                    <h3 className="heading-serif text-2xl md:text-3xl text-navy mb-1">{card.title}</h3>
                    <p className="text-charcoal/60 text-sm mb-6">{card.subtitle}</p>
                    <ul className="space-y-3 mb-8">
                      {card.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-charcoal/80 text-sm">
                          <span className="text-sage mt-0.5 shrink-0">✓</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={card.href || "/get-a-quote?utm_source=business-life-insurance&utm_medium=site-link"}
                      className="btn btn-primary text-sm"
                    >
                      {card.cta}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── SAMPLE RATES ───── */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main">
          <div className="text-center mb-12">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
              Sample Annual Rates for Key Person Insurance
            </h2>
            <div className="gold-divider mx-auto" />
            <p className="text-charcoal/60 text-sm mt-6 max-w-2xl mx-auto">
              10-year term life, non-tobacco, excellent health. Your exact rate depends on age, health, coverage amount, and term length.
            </p>
          </div>

          <div className="overflow-x-auto max-w-4xl mx-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy text-white">
                  <th className="px-4 py-3 text-sm font-semibold rounded-tl-lg">Age</th>
                  <th className="px-4 py-3 text-sm font-semibold" colSpan={2}>$250K Coverage</th>
                  <th className="px-4 py-3 text-sm font-semibold rounded-tr-lg" colSpan={2}>$500K Coverage</th>
                </tr>
                <tr className="bg-navy/90 text-white/70 text-xs">
                  <th className="px-4 py-2"></th>
                  <th className="px-4 py-2">Female</th>
                  <th className="px-4 py-2">Male</th>
                  <th className="px-4 py-2">Female</th>
                  <th className="px-4 py-2">Male</th>
                </tr>
              </thead>
              <tbody>
                {rateData.map((row) => (
                  <tr key={row.age} className="border-b border-gold/10 even:bg-cream/50">
                    <td className="px-4 py-3 font-semibold text-navy">{row.age}</td>
                    <td className="px-4 py-3 text-sage font-medium">{row.female250}</td>
                    <td className="px-4 py-3 text-charcoal/80">{row.male250}</td>
                    <td className="px-4 py-3 text-sage font-medium">{row.female500}</td>
                    <td className="px-4 py-3 text-charcoal/80">{row.male500}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-charcoal/50 text-xs text-center mt-4 max-w-3xl mx-auto">
            Rates shown are annual premiums. No-exam policies available at slightly higher rates. 
            Quotes for larger amounts ($1M-$10M+) and custom terms available on request.
          </p>

          <div className="text-center mt-10">
            <a href="/get-a-quote?utm_source=business-life-insurance&utm_medium=site-link" className="btn btn-primary text-base">
              Get Your Exact Rate
            </a>
          </div>
        </div>
      </section>

      {/* ───── WHO NEEDS IT ───── */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Who Needs Business Life Insurance?</h2>
              <div className="gold-divider mx-auto" />
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl p-8 border border-gold/20">
                <h3 className="heading-serif text-xl text-navy mb-4">Your Business Needs Key Person Coverage If&hellip;</h3>
                <ul className="space-y-3">
                  {[
                    "A single employee drives a significant portion of your revenue",
                    "Your company relies on specialized knowledge or relationships",
                    "A key executive's absence would threaten operations or credit",
                    "You have an SBA loan or commercial debt requiring collateral",
                    "You employ licensed professionals (doctors, contractors, attorneys)",
                    "Your business is small or mid-sized and depends on a few key individuals",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-charcoal/80 text-sm">
                      <span className="text-gold mt-0.5 shrink-0 font-bold">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-xl p-8 border border-gold/20">
                <h3 className="heading-serif text-xl text-navy mb-4">Your Business Needs Buy-Sell Funding If&hellip;</h3>
                <ul className="space-y-3">
                  {[
                    "You have one or more business partners",
                    "Your partnership agreement lacks a funded buy-sell provision",
                    "You want to keep the business in friendly hands if a partner dies",
                    "You want to ensure fair compensation for a deceased partner's family",
                    "You own shares worth significant value that would be hard to liquidate",
                    "You're planning for business succession or retirement transition",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-charcoal/80 text-sm">
                      <span className="text-gold mt-0.5 shrink-0 font-bold">&bull;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───── HOW IT WORKS ───── */}
      <section className="bg-white py-20 md:py-24" id="how-it-works">
        <div className="container-main">
          <div className="text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">How It Works</h2>
            <div className="gold-divider mx-auto" />
            <p className="text-charcoal/60 text-sm mt-6">Getting your business covered is simpler than you think.</p>
          </div>

          <HowItWorksSteps />
        </div>
      </section>

      {/* ───── WHY US ───── */}
      <section className="bg-navy text-white py-20 md:py-24">
        <div className="container-main">
          <div className="text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl mb-4">Why Choose ApplyForLife?</h2>
            <div className="w-16 h-0.5 bg-gold mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl heading-serif text-gold mb-2">30+</div>
              <p className="text-sm uppercase tracking-widest text-white/50 mb-3">Years Experience</p>
              <p className="text-white/70 text-sm leading-relaxed">
                Since 1994, we&apos;ve been helping businesses coast to coast find the right coverage at the right price.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl heading-serif text-gold mb-2">30+</div>
              <p className="text-sm uppercase tracking-widest text-white/50 mb-3">Top Carriers</p>
              <p className="text-white/70 text-sm leading-relaxed">
                As an independent agency, we represent every major insurer, not just one or two. You get real choice.
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl heading-serif text-gold mb-2">40+</div>
              <p className="text-sm uppercase tracking-widest text-white/50 mb-3">States Licensed</p>
              <p className="text-white/70 text-sm leading-relaxed">
                Based in Texas. Licensed coast to coast. We can help your business no matter where you operate.
              </p>
            </div>
          </div>

          <div className="mt-14 max-w-3xl mx-auto bg-white/5 rounded-xl p-8 border border-white/10">
            <p className="text-white/80 text-base leading-relaxed text-center italic">
              &ldquo;I&apos;ve spent 30+ years helping business owners protect what they&apos;ve built. 
              Whether you need key person coverage, a buy-sell funded with life insurance, 
              or loan collateral to satisfy a lender, I&apos;ll find you the best option 
              and walk you through every step.&rdquo;
            </p>
            <p className="text-gold text-sm mt-4 text-center">Powered by SJL Insurance Agency</p>
          </div>
        </div>
      </section>

      {/* ───── FAQ ───── */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main">
          <div className="text-center mb-14">
            <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">Frequently Asked Questions</h2>
            <div className="gold-divider mx-auto" />
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="bg-white rounded-xl border border-gold/20 p-5 group">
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
      <section className="bg-white py-20 md:py-24">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            Ready to Protect Your Business?
          </h2>
          <div className="gold-divider mx-auto mb-6" />
          <p className="text-charcoal/70 text-lg max-w-2xl mx-auto mb-8">
            No obligation. No pressure. Just straight answers and the best rates from 30+ carriers.
            Our licensed team will personally guide you through the process.
          </p>
          <a href="/get-a-quote?utm_source=business-life-insurance&utm_medium=site-link" className="btn btn-primary text-base mb-4">
            Get Your Free Business Quote
          </a>
          <p className="text-charcoal/50 text-sm">
            Questions? Call <a href="tel:2142722769" className="text-navy font-semibold hover:text-gold transition-colors">214-272-2769</a>
          </p>
        </div>
      </section>
    </>
  );
}
