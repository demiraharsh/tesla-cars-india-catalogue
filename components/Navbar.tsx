'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '/#india-lineup', label: 'Model Y' },
  { href: '/#global-models', label: 'Upcoming' },
  { href: '/#compare', label: 'Compare' },
  { href: '/#charging', label: 'Charging' },
  { href: '/blog', label: 'Blog' },
  { href: '/#faq', label: 'FAQ' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0E12]/80 backdrop-blur-xl border-white/[0.1] shadow-[0_12px_32px_rgba(0,0,0,0.45)]'
          : 'bg-[#0B0E12]/95 backdrop-blur-md border-[#2E3135]'
      }`}
    >
      {/* Animated red scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#C00015] via-[#E82127] to-[#FF6A6F] shadow-[0_0_12px_rgba(232,33,39,0.85)] z-50"
      />

      <div
        className={`max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between gap-8 transition-all duration-300 ${
          scrolled ? 'h-14' : 'h-[72px]'
        }`}
      >
        {/* Zone 1: Single-line Wordmark */}
        <Link
          href="/"
          className="font-display font-bold tracking-[0.14em] text-white text-base md:text-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E82127] rounded transition-opacity hover:opacity-90"
        >
          TESLA INDIA
        </Link>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#A9ABB1] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#E82127] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left"
              />
            </Link>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/#india-lineup"
            className="btn-shine hidden sm:inline-flex items-center justify-center px-4 py-2 rounded bg-[#C00015] hover:bg-[#E82127] text-white text-sm font-medium whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E82127] hover:shadow-[0_0_24px_rgba(232,33,39,0.45)]"
          >
            Explore Catalogue
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-[#1D2024] border border-[#2E3135] text-white hover:bg-[#272A2E] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-[#191C20]/95 backdrop-blur-xl border-t border-[#2E3135]"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-2 text-sm font-medium text-[#E1E2E8] hover:text-[#E82127] border-b border-white/[0.04] last:border-b-0 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-2 text-sm font-medium text-[#E1E2E8] hover:text-[#E82127] transition-colors"
              >
                Contact
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
