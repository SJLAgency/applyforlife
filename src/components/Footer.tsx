import Link from 'next/link';

const footerLinks = {
  Products: [
    { href: '/term-life', label: 'Term Life Insurance' },
    { href: '/business-life-insurance', label: 'Business Life Insurance' },
    { href: '/key-man-insurance', label: 'Key Person Insurance' },
    { href: '/permanent-life', label: 'Permanent Life Insurance' },
    { href: '/disability', label: 'Disability Insurance' },
    { href: '/long-term-care', label: 'Long Term Care' },
    { href: '/annuities', label: 'Annuities' },
    { href: '/travel-insurance', label: 'Travel Insurance' },
  ],
  Company: [
    { href: '/about', label: 'About ApplyForLife' },
    { href: '/about', label: 'How It Works' },
    { href: '/contact', label: 'Contact Us' },
  ],
  Resources: [
    { href: '/blog', label: 'Blog' },
    { href: '/get-a-quote', label: 'Get a Quote' },
    { href: '/term-life', label: 'Compare Rates' },
    { href: '/life-insurance/coverage-amounts', label: 'Coverage Amounts' },
    { href: '/life-insurance/how-much-do-i-need', label: 'Coverage Calculator' },
    { href: '/life-insurance/texas', label: 'Life Insurance by State' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-navy-dark text-white">
      <div className="container-main py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-xl heading-serif mb-4">ApplyForLife</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Powered by SJL Insurance Agency, Protecting families coast to coast for over 30 years.
              Licensed in 40+ states. Representing 30+ top carriers.
            </p>
            <div className="text-white/60 text-sm space-y-1">
              <a href="tel:2142722769" className="block text-white/60 hover:text-white transition-colors">214-272-2769</a>
              <a href="mailto:applyforlife@sjlagency.com" className="block text-white/60 hover:text-white transition-colors">applyforlife@sjlagency.com</a>
              <a href="/get-a-quote?utm_source=site-footer&utm_medium=site-link" className="text-gold hover:text-gold/80 transition-colors">
                Get a Quote
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                     href={link.href}
                     className="text-white/60 hover:text-white transition-colors text-sm"
                   >
                     {link.label}
                   </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social Icons */}
        <div className="mt-12 pt-8 border-t border-white/10 flex justify-center gap-5 pb-4">
          <a href="https://www.facebook.com/applyforlifeinsurance" target="_blank" rel="noopener" className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold text-white/50 hover:text-white flex items-center justify-center transition-all" aria-label="Facebook">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="https://x.com/sjlagency" target="_blank" rel="noopener" className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold text-white/50 hover:text-white flex items-center justify-center transition-all" aria-label="X / Twitter">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
          <a href="https://linkedin.com/company/sjl-insurance-agency" target="_blank" rel="noopener" className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold text-white/50 hover:text-white flex items-center justify-center transition-all" aria-label="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-white/40 text-xs">
          <p>&copy; {new Date().getFullYear()} SJL Insurance Agency. All rights reserved.</p>
          <p>
            This site is for informational purposes only. Products may not be available in all states.
            Licensed in 40+ states.
          </p>
        </div>
      </div>
    </footer>
  );
}