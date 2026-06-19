import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { waLink } from '../utils/whatsapp';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppRedirect = () => {
    window.open(waLink("Hi Warren, I'd like to discuss starting a website project with you!"), "_blank");
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#07080A]/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Left: Wordmark */}
        <a href="#" className="flex flex-col group" id="navbar-logo-link">
          <span className="font-display font-bold text-lg md:text-xl text-white tracking-tight leading-none group-hover:text-accent transition-colors duration-300">
            Warren Ndegwa
          </span>
          <span className="font-mono text-[10px] md:text-xs text-accent tracking-widest mt-1">
            WEB DESIGNER · NAIROBI
          </span>
        </a>

        {/* Center: Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8" id="desktop-nav">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="font-sans text-sm text-muted hover:text-white transition-colors duration-300 font-medium"
              id={`nav-link-${link.name.toLowerCase()}`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right: CTA button */}
        <div className="hidden md:block">
          <button
            onClick={handleWhatsAppRedirect}
            className="bg-accent text-black font-display font-bold text-sm py-2.5 px-5 hover:bg-white hover:text-black transition-all duration-300 rounded-[2px]"
            id="navbar-cta-desktop"
          >
            Start a Project →
          </button>
        </div>

        {/* Mobile: Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex flex-col justify-center items-end w-8 h-8 space-y-1.5 focus:outline-none relative z-[60]"
            aria-label="Toggle Menu"
            id="mobile-menu-toggle"
          >
            <span
              className={`h-0.5 bg-accent rounded transition-all duration-300 ${
                isOpen ? 'w-8 rotate-45 translate-y-2' : 'w-7'
              }`}
            />
            <span
              className={`h-0.5 bg-accent rounded transition-all duration-300 ${
                isOpen ? 'w-0 opacity-0' : 'w-5'
              }`}
            />
            <span
              className={`h-0.5 bg-accent rounded transition-all duration-300 ${
                isOpen ? 'w-8 -rotate-45 -translate-y-2' : 'w-6'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile: Full-screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 w-full h-screen bg-black z-50 flex flex-col justify-between p-8 pt-32"
            id="mobile-nav-overlay"
          >
            <nav className="flex flex-col space-y-6 text-center">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="font-display font-bold text-3xl text-white hover:text-accent transition-colors duration-300"
                  id={`mobile-link-${link.name.toLowerCase()}`}
                >
                  {link.name}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.05 }}
              className="mt-auto pb-10"
            >
              <button
                onClick={handleWhatsAppRedirect}
                className="w-full bg-accent text-black font-display font-bold text-base py-4 px-6 hover:bg-white rounded-[2px] transition-colors duration-300"
                id="navbar-cta-mobile"
              >
                Chat on WhatsApp →
              </button>
              <div className="text-center mt-4 font-mono text-xs text-muted">
                Nairobi, Kenya
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
