'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

// Life Insurance 101 dropdown items (education hub)
const lifeInsurance101 = [
  { href: '/life-insurance/coverage-amounts', label: 'Coverage Amounts' },
  { href: '/life-insurance/how-much-do-i-need', label: 'Coverage Calculator' },
  { href: '/mortgage-protection-insurance', label: 'Mortgage Protection' },
  { href: '/no-exam-life-insurance', label: 'No Exam Life Insurance' },
  { href: '/insurance-planner', label: 'Insurance Needs Planner' },
  { href: '/term-life', label: 'Term Life' },
  { href: '/permanent-life', label: 'Permanent Life' },
  { href: '/faqs', label: 'Life Insurance FAQs' },
  { href: '/travel-insurance', label: 'Travel Insurance' },
];

// Disability / LTC / Annuities dropdown items (separate product pages)
const protectionIncome = [
  { href: '/disability', label: 'Disability Income' },
  { href: '/long-term-care', label: 'Long-Term Care' },
  { href: '/annuities', label: 'Annuities' },
];

const navLinks = [
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

// Office line (SJL Insurance Agency). Click-to-call on desktop and mobile.
const officeTel = '2142722769';
const officeDisplay = '214-272-2769';

function PhoneIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ChevronDown({ className = '' }: { className?: string }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobile101Open, setMobile101Open] = useState(false);
  const [mobileProtOpen, setMobileProtOpen] = useState(false);

  return (
    <header className="bg-navy text-white sticky top-0 z-50 shadow-lg">
      <div className="container-main flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo-umbrella-nav.png"
            alt="ApplyForLife umbrella logo"
            width={36}
            height={40}
            className="h-8 w-auto md:h-10"
            priority
          />
          <span className="text-xl md:text-2xl heading-serif tracking-tight">ApplyForLife</span>
          <span className="hidden sm:inline-block w-px h-6 bg-gold/50" />
          <span className="hidden sm:text-sm text-gold/80">SJL Insurance Agency</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {/* Life Insurance 101 dropdown */}
          <div className="relative group">
            <button
              type="button"
              aria-haspopup="true"
              className="text-sm text-white/80 hover:text-gold transition-colors inline-flex items-center gap-1"
            >
              Insurance Products
              <ChevronDown className="opacity-60 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute left-0 top-full pt-3 hidden group-hover:block group-focus-within:block min-w-[220px]">
              <div className="bg-white text-navy rounded-xl shadow-xl border border-navy/10 py-2">
                {lifeInsurance101.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2.5 text-sm text-charcoal/80 hover:bg-cream hover:text-navy transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Disability / LTC / Annuities dropdown */}
          <div className="relative group">
            <button
              type="button"
              aria-haspopup="true"
              className="text-sm text-white/80 hover:text-gold transition-colors inline-flex items-center gap-1"
            >
              Disability / LTC / Annuities
              <ChevronDown className="opacity-60 group-hover:rotate-180 transition-transform" />
            </button>
            <div className="absolute left-0 top-full pt-3 hidden group-hover:block group-focus-within:block min-w-[220px]">
              <div className="bg-white text-navy rounded-xl shadow-xl border border-navy/10 py-2">
                {protectionIncome.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2.5 text-sm text-charcoal/80 hover:bg-cream hover:text-navy transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {navLinks.slice(0, 3).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/80 hover:text-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={`tel:${officeTel}`}
            className="inline-flex items-center gap-1.5 text-sm text-white/80 hover:text-gold transition-colors whitespace-nowrap"
          >
            <PhoneIcon className="opacity-70" />
            {officeDisplay}
          </a>
          <a
            href="/get-a-quote?utm_source=site-header&utm_medium=site-link"
            className="btn btn-gold text-sm !py-2 !px-5"
          >
            GET FREE QUOTE
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden p-2 text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileOpen ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy-dark border-t border-white/10 animate-fade-in-up">
          <div className="container-main py-4 flex flex-col gap-3">
            {/* Life Insurance 101 expandable group */}
            <div>
              <button
                type="button"
                className="flex items-center justify-between w-full text-white/80 hover:text-gold transition-colors py-1"
                onClick={() => setMobile101Open(!mobile101Open)}
                aria-expanded={mobile101Open}
              >
                Life Insurance
                <ChevronDown
                  className={`opacity-60 transition-transform ${mobile101Open ? 'rotate-180' : ''}`}
                />
              </button>
              {mobile101Open && (
                <div className="pl-4 mt-1 ml-2 border-l border-white/10 flex flex-col gap-2 animate-fade-in-up">
                  {lifeInsurance101.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-white/70 hover:text-gold transition-colors py-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Disability / LTC / Annuities expandable group */}
            <div>
              <button
                type="button"
                className="flex items-center justify-between w-full text-white/80 hover:text-gold transition-colors py-1"
                onClick={() => setMobileProtOpen(!mobileProtOpen)}
                aria-expanded={mobileProtOpen}
              >
                Disability / LTC / Annuities
                <ChevronDown
                  className={`opacity-60 transition-transform ${mobileProtOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {mobileProtOpen && (
                <div className="pl-4 mt-1 ml-2 border-l border-white/10 flex flex-col gap-2 animate-fade-in-up">
                  {protectionIncome.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-white/70 hover:text-gold transition-colors py-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-gold transition-colors py-1"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="/get-a-quote?utm_source=site-header&utm_medium=site-link"
              className="btn btn-gold text-sm text-center mt-2"
              onClick={() => setMobileOpen(false)}
            >
              GET FREE QUOTE
            </a>
            <a
              href={`tel:${officeTel}`}
              className="inline-flex items-center justify-center gap-2 text-white/80 hover:text-gold transition-colors py-2 text-sm"
              onClick={() => setMobileOpen(false)}
            >
              <PhoneIcon className="opacity-70" />
              Call {officeDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
