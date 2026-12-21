'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import CarrierCarousel from "@/components/CarrierCarousel";

const heroImages = [
  { src: "/images/website-family-image2.png", alt: "", objectPosition: "object-center" },
  { src: "/images/website-family-image3.jpg", alt: "", objectPosition: "object-[center_35%]" },
  { src: "/images/website-family-image5.jpg", alt: "", objectPosition: "object-[center_40%]" },
];

export default function HomePage() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  // Pick a random image once on page load
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * heroImages.length);
    setCurrent(randomIndex);
    setLoaded(true);
  }, []);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Rotating Background Images with smooth crossfade */}
        {heroImages.map((img, i) => (
          <div
            key={img.src}
            className="absolute inset-0 -z-10 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className={`object-cover ${img.objectPosition}`}
              priority={i === 0}
              sizes="100vw"
            />
            {/* Multi-layer gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-navy/60 via-navy/45 to-navy/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />
          </div>
        ))}

        <div className="container-main text-center animate-fade-in-up py-20 md:py-28">
          <h1 className="heading-serif text-white text-4xl md:text-5xl lg:text-6xl leading-tight mb-6 max-w-4xl mx-auto drop-shadow-2xl [text-shadow:0_4px_12px_rgba(0,0,0,0.5)]">
            Protecting Families Coast to Coast for 30 Years.
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-8 drop-shadow-md">
            Life &bull; Disability &bull; Long Term Care &bull; Annuities ,  Compare rates from 30+ top carriers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/get-a-quote?utm_source=home&utm_medium=site-link" className="btn btn-gold text-base shadow-xl hover:shadow-gold/20">
              Get My Free Quote
            </a>
            <Link
              href="/term-life"
              className="btn border-2 border-white/40 text-white hover:bg-white/10 text-base"
            >
              Compare Term Life Rates
            </Link>
          </div>
          <p className="text-white/50 text-sm mt-4">No obligation. Takes 2 minutes.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-sm">
            <span className="inline-flex items-center gap-1.5 text-gold font-semibold">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Term life from <span className="text-white">$9</span>/month
            </span>
            <span className="text-white/30 hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5 text-white/80">
              <svg className="w-4 h-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              Up to $10M ,  no exam required
            </span>
            <span className="text-white/30 hidden sm:inline">|</span>
            <a href="https://g.page/r/CZTVUODWJWv1EAE/review" target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-white/80 hover:text-gold transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              <span className="text-gold font-semibold">5.0</span> Google Reviews
            </a>
          </div>
          <p className="text-white/40 text-xs mt-5 max-w-lg mx-auto">
            Your rate locks in at today&apos;s age and health, it only goes up from here. <span className="text-gold/70">Don&apos;t wait.</span>
          </p>
        </div>

        {/* Dot indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-10">
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === current
                  ? "bg-gold scale-125"
                  : "bg-white/40 hover:bg-white/70"
              }`}
              aria-label={`View image ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ── Trust Bar, Carrier Logos ── */}
      <CarrierCarousel />

      {/* ── What We Offer, Product Tiles ── */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            What We Offer
          </h2>
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-charcoal/70 max-w-xl mx-auto mb-10">
            Compare rates from 30+ top carriers. Coverage designed to fit your life, with
            published rate tables by age, including{" "}
            <a href="/life-insurance-for-seniors" className="text-sage underline hover:text-gold transition-colors">
              senior coverage at 60, 65, 70 and 75
            </a>
            .
          </p>
          <div className="grid md:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {[
              { href: "/get-a-quote", icon: "🛡️", title: "Life Insurance", desc: "Term, whole, and universal life, compare rates in 2 minutes." },
              { href: "/term-life", icon: "📊", title: "Term Life", desc: "Affordable coverage for a set period. Starting at $9/month." },
              { href: "/business-life-insurance", icon: "🏢", title: "Business Life", desc: "Key person, buy-sell, and loan protection for your company." },
              { href: "/disability", icon: "💰", title: "More Solutions", desc: "Disability, LTC, and annuities, plan for the future." },
            ].map((item) => (
              <a
                key={item.title}
                href={item.href}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-navy/5 hover:shadow-md hover:border-gold/30 transition-all group"
              >
                <span className="text-3xl block mb-3">{item.icon}</span>
                <h3 className="text-lg font-semibold text-navy mb-2 group-hover:text-gold transition-colors">{item.title}</h3>
                <p className="text-sm text-charcoal/70">{item.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="bg-white py-20 md:py-24">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            How It Works
          </h2>
          <div className="gold-divider mx-auto mb-12" />

          <div className="grid md:grid-cols-3 gap-8 text-left max-w-5xl mx-auto">
            {[
              {
                step: "1",
                title: "Get Your Quote",
                desc: "Tell us about yourself. Age, coverage amount, health basics. Takes 2 minutes.",
              },
              {
                step: "2",
                title: "Compare Options",
                desc: "We shop 30+ carriers to find you the best rates. Real quotes, explained in plain English.",
              },
              {
                step: "3",
                title: "Apply & Save",
                desc: "Our licensed team guides you through the application from start to finish. No jargon, no pressure.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-full bg-sage/10 text-sage flex items-center justify-center text-2xl heading-serif mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-charcoal/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-cream py-20 md:py-24">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-4">
            What Our Clients Say
          </h2>
          <div className="gold-divider mx-auto mb-12" />

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                stars: 5,
                text: "The team made getting life insurance so easy. They found me a better rate than I could get anywhere else and explained everything step by step.",
                author: ", Michael R.",
              },
              {
                stars: 5,
                text: "I'd been putting this off for years. The team took care of everything in one phone call. Saved $40/month compared to my work policy.",
                author: ", Linda T.",
              },
            ].map((t) => (
              <div
                key={t.author}
                className="bg-white rounded-xl p-8 text-left shadow-sm border border-navy/5"
              >
                <div className="text-gold text-lg mb-3">{'⭐'.repeat(t.stars)}</div>
                <p className="text-charcoal/80 italic mb-4 leading-relaxed">"{t.text}"</p>
                <p className="text-navy font-semibold">{t.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Resources ── */}
      <section className="bg-white py-16 md:py-20">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl text-navy mb-2">
            Insurance Resources
          </h2>
          <div className="gold-divider mx-auto mb-4" />
          <p className="text-charcoal/70 max-w-xl mx-auto mb-10">
            Real advice from licensed professionals, not generic articles.
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto text-left">
            {[
              { href: "/blog/life-insurance-llc-buy-sell", title: "Life Insurance LLC for Buy-Sell", tag: "Business" },
              { href: "/blog/fixed-indexed-annuities-guide", title: "Fixed Indexed Annuities Explained", tag: "Retirement" },
              { href: "/blog/john-hancock-vitality-program-rewards", title: "John Hancock Vitality Rewards Program", tag: "Life Insurance" },
            ].map((post) => (
              <a
                key={post.href}
                href={post.href}
                className="bg-cream rounded-xl p-6 hover:shadow-md transition-all group border border-transparent hover:border-gold/20"
              >
                <span className="text-xs font-semibold text-gold uppercase tracking-wider">{post.tag}</span>
                <h3 className="text-base font-semibold text-navy mt-2 group-hover:text-gold transition-colors">{post.title}</h3>
              </a>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
            <a href="/blog" className="inline-block text-sm text-navy/60 hover:text-gold transition-colors font-medium">
              View All Articles →
            </a>
            <a href="/faqs" className="inline-block text-sm text-navy/60 hover:text-gold transition-colors font-medium">
              Life Insurance FAQs →
            </a>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="bg-navy text-white py-20 md:py-24">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-8">
            Ready to protect what matters most?
          </h2>
          <a href="/get-a-quote?utm_source=home&utm_medium=site-link" className="btn btn-primary text-base">
            Get My Free Quote
          </a>
        </div>
      </section>
    </>
  );
}