import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { INSTAGRAM_URL } from '../data/catalog';
import { ARCHITECTURAL_EASE } from '../lib/motion';

const NAV_LINKS = [
  { label: 'DROP 01', href: '#drop01' },
  { label: 'ABOUT', href: '#about' },
  { label: 'PIECES', href: '#collection' },
  { label: 'MATERIALS', href: '#materials' },
  { label: 'RESERVE', href: '#reserve' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 bg-[#E8E6E1]/95 backdrop-blur-md border-b grid-rule">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 md:h-[72px] flex items-center justify-between gap-6">
        {/* Left: Wordmark + Stacked Micro-Meta */}
        <a
          href="#top"
          className="flex items-center gap-4 text-[#111111] group"
          aria-label="Homebdy Manila Home"
        >
          <span
            className="text-xl md:text-2xl leading-none tracking-[0.02em] uppercase"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            HOMEBDY
            <sup className="text-[10px] font-sans font-semibold align-super ml-0.5">
              ®
            </sup>
          </span>

          <span
            className="hidden sm:block h-7 w-px bg-[#111111]/20"
            aria-hidden="true"
          />

          <div className="hidden sm:flex flex-col leading-[1.2] uppercase tracking-[0.14em] text-[9px] text-[#55534E]">
            <span className="font-semibold text-[#111111]">
              FURNITURE STUDIO
            </span>
            <span>SOFA · TABLES · LAMPS · CHAIRS</span>
          </div>
        </a>

        {/* Center/Right: Vertical-Pipe Divided Micro-Nav + Swiss Line & Dot */}
        <div className="hidden md:flex items-center gap-6">
          <nav
            className="flex items-center gap-2.5 lg:gap-3"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link, idx) => (
              <div key={link.href} className="flex items-center gap-2.5 lg:gap-3">
                <a
                  href={link.href}
                  className="text-[10px] lg:text-[11px] font-medium uppercase tracking-[0.16em] text-[#111111] hover:text-[#D61F1F] transition-colors"
                >
                  {link.label}
                </a>
                {idx < NAV_LINKS.length - 1 && (
                  <span
                    className="text-[10px] text-[#111111]/30 select-none"
                    aria-hidden="true"
                  >
                    |
                  </span>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 pl-1" aria-hidden="true">
            <span className="w-10 h-px bg-[#111111]" />
            <span className="w-3 h-3 rounded-full bg-[#111111]" />
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 -mr-2 text-[#111111] cursor-pointer"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Razor-thin Signal Red scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] bg-[#D61F1F] origin-left w-full"
      />

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
            className="md:hidden overflow-hidden border-t grid-rule bg-[#E8E6E1]"
          >
            <div className="px-6 py-6 space-y-5">
              <div className="text-[10px] uppercase tracking-[0.16em] text-[#55534E]">
                FURNITURE STUDIO — SOFA · TABLES · LAMPS · CHAIRS
              </div>

              <nav
                className="flex flex-col divide-y divide-[#111111]/12 border-y grid-rule"
                aria-label="Mobile navigation"
              >
                {NAV_LINKS.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-3 flex items-center justify-between text-xs uppercase tracking-[0.18em] font-medium text-[#111111] hover:text-[#D61F1F] transition-colors"
                  >
                    <span>{link.label}</span>
                    <span
                      className="text-[10px] text-[#55534E] tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      0{idx + 1}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="flex items-center justify-between pt-1">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#55534E] hover:text-[#111111] transition-colors"
                >
                  <span>@homebdymnl</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#reserve"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-2 bg-[#D61F1F] text-white text-[11px] uppercase tracking-[0.14em] font-semibold"
                >
                  RESERVE
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
