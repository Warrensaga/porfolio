import React from 'react';

export default function Footer() {
  const links = [
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black border-t border-border pt-16 relative" id="footer">
      <div className="max-w-7xl mx-auto px-6 pb-16 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left: Wordmark + Tagline */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left" id="footer-left">
          <span className="font-display font-bold text-lg text-white">
            Warren Ndegwa
          </span>
          <span className="font-mono text-xs text-muted mt-1 uppercase tracking-wider">
            Web Designer · Nairobi, Kenya
          </span>
        </div>

        {/* Center: Inline Links */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-8" id="footer-center">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="font-sans text-sm text-muted hover:text-white transition-colors duration-300"
              id={`footer-link-${link.name.toLowerCase()}`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right: Copyright */}
        <div className="text-center md:text-right" id="footer-right">
          <span className="font-sans text-xs text-muted">
            © 2025 Warren Ndegwa. All rights reserved.
          </span>
        </div>

      </div>

      {/* Very bottom: 3px solid var(--accent) full-width amber line */}
      <div className="w-full h-[3px] bg-accent absolute bottom-0 left-0" id="footer-accent-line" />
    </footer>
  );
}
