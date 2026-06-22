'use client';

import Link from 'next/link';
import { useState } from 'react';

const navLinks = [
  { href: '/term-life', label: 'Term Life' },
  { href: '/business-life-insurance', label: 'Business Life' },
  { href: '/permanent-life', label: 'Permanent Life' },
  { href: '/disability-ltc-annuities', label: 'Disability / LTC / Annuities' },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-navy text-white sticky top-0 z-50 shadow-lg">
      <div className="container-main flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl md:text-2xl heading-serif tracking-tight">ApplyForLife</span>
          <span className="hidden sm:inline-block w-px h-6 bg-gold/50" />
          <span className="hidden sm:text-sm text-gold/80">SJL Insurance Agency</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.slice(0, 5).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/80 hover:text-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="/get-a-quote"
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
              href="/get-a-quote"
                            className="btn btn-gold text-sm text-center mt-2"
                            onClick={() => setMobileOpen(false)}
                          >
                            GET FREE QUOTE
            </a>
          </div>
        </div>
      )}
    </header>
  );
}