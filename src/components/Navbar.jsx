import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { CREATOR, NAV_LINKS } from '../data/portfolioData';

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (sectionId) => {
    setMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
          scrolled
            ? 'bg-[#111210]/95 border-b border-[#F2F0EA]/10'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-[1360px] mx-auto px-6 sm:px-10 lg:px-14 h-20 flex items-center justify-between"
        >
          {/* Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('hero')}
            className="text-left group focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879]"
          >
            <span className="font-display text-sm tracking-[0.22em] font-medium text-[#F2F0EA] group-hover:text-[#C6A879] transition-colors duration-300">
              {CREATOR.name}
            </span>
          </button>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative py-1 text-xs uppercase tracking-[0.18em] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879] ${
                      isActive ? 'text-[#F2F0EA]' : 'text-[#A5A59D] hover:text-[#F2F0EA]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-line"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute left-0 right-0 -bottom-0.5 h-px bg-[#C6A879]"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="hidden md:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#C6A879] hover:text-[#F2F0EA] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#F2F0EA] border border-[#F2F0EA]/15 hover:border-[#C6A879] transition-colors"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#111210] md:hidden flex flex-col justify-between px-6 pt-28 pb-10"
          >
            <div className="flex flex-col border-t border-[#F2F0EA]/10">
              {NAV_LINKS.map((link, idx) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleLinkClick(link.id)}
                  className="flex items-baseline justify-between py-5 border-b border-[#F2F0EA]/10 text-left group"
                >
                  <span className="font-display text-2xl font-light tracking-tight text-[#F2F0EA] group-hover:text-[#C6A879] transition-colors">
                    {link.label}
                  </span>
                  <span className="text-[11px] tracking-[0.2em] text-[#A5A59D]">
                    0{idx + 1}
                  </span>
                </motion.button>
              ))}
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                onClick={() => handleLinkClick('contact')}
                className="flex items-baseline justify-between py-5 border-b border-[#F2F0EA]/10 text-left group"
              >
                <span className="font-display text-2xl font-light tracking-tight text-[#C6A879]">
                  Let&apos;s Talk
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#C6A879]" />
              </motion.button>
            </div>

            <div className="space-y-2 text-xs text-[#A5A59D]">
              <p className="uppercase tracking-[0.2em] text-[#C6A879]">{CREATOR.label}</p>
              <p className="font-serif italic text-sm text-[#F2F0EA]/80">
                &ldquo;{CREATOR.tagline}&rdquo;
              </p>
              <p className="pt-2 tracking-wide">WhatsApp: {CREATOR.whatsappDisplay}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
