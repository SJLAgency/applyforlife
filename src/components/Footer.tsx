import Link from 'next/link';

const footerLinks = {
  Products: [
    { href: '/term-life', label: 'Term Life Insurance' },
    { href: '/permanent-life', label: 'Permanent Life Insurance' },
    { href: '/disability-ltc-annuities', label: 'Disability Insurance' },
    { href: '/disability-ltc-annuities', label: 'Long Term Care' },
    { href: '/disability-ltc-annuities', label: 'Annuities' },
  ],
  Company: [
    { href: '/about', label: 'About SJL Insurance Agency' },
    { href: '/about', label: 'How It Works' },
    { href: '/contact', label: 'Contact Us' },
  ],
  Resources: [
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Get a Quote' },
    { href: '/term-life', label: 'Compare Rates' },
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
              SJL Insurance Agency — Protecting families coast to coast for over 30 years.
              Licensed in 40+ states. Representing 40+ top carriers.
            </p>
            <div className="text-white/60 text-sm space-y-1">
              <p>Garland, TX</p>
              <p>214-272-2769 Office</p>
              <p>hello@applyforlife.com</p>
              <Link href="/contact" className="text-gold hover:text-gold/80 transition-colors">
                Get in touch
              </Link>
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