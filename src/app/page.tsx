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
            Life &bull; Disability &bull; Long Term Care &bull; Annuities &mdash; Compare rates from 50+ top carriers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn btn-gold text-base shadow-xl hover:shadow-gold/20">
              Get My Free Quote
            </Link>
            <Link
              href="/term-life"
              className="btn border-2 border-white/40 text-white hover:bg-white/10 text-base"
            >
              Compare Term Life Rates
            </Link>
          </div>
          <p className="text-white/50 text-sm mt-4">No obligation. Takes 2 minutes.</p>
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

      {/* ── Trust Bar — Carrier Logos ── */}
      <CarrierCarousel />

      {/* ── Stats ── */}
      <section className="bg-navy text-white py-16">
        <div className="container-main">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "30", label: "Years Experience" },
              { number: "50+", label: "Top Carriers" },
              { number: "40+", label: "States Licensed" },
              { number: "Garland, TX", label: "Your Agent" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="heading-serif text-3xl md:text-5xl text-gold mb-2">
                  {stat.number}
                </div>
                <div className="text-white/70 text-sm uppercase tracking-wider">{stat.label}</div>
              </div>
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
                desc: "We shop 50+ carriers to find you the best rates. Real quotes, explained in plain English.",
              },
              {
                step: "3",
                title: "Apply & Save",
                desc: "Seth guides you through the application from start to finish. No jargon, no pressure.",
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
                text: "Seth made getting life insurance so easy. He found me a better rate than I could get anywhere else and explained everything step by step.",
                author: "— Michael R.",
              },
              {
                stars: 5,
                text: "I'd been putting this off for years. Seth took care of everything in one phone call. Saved $40/month compared to my work policy.",
                author: "— Linda T.",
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

      {/* ── Bottom CTA ── */}
      <section className="bg-navy text-white py-20 md:py-24">
        <div className="container-main text-center">
          <h2 className="heading-serif text-3xl md:text-4xl mb-8">
            Ready to protect what matters most?
          </h2>
          <Link href="/contact" className="btn btn-primary text-base">
            Get My Free Quote
          </Link>
        </div>
      </section>
    </>
  );
}