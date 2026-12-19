import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SOFA_CATALOG, SofaPiece, formatPHP } from '../data/catalog';

interface HeroProps {
  onSelectPiece: (piece: SofaPiece) => void;
}

interface HeroFeature {
  id: string;
  indexLabel: string;
  shortName: string;
  visualSrc: string;
  isCutout: boolean;
  scaleClass: string;
}

const HERO_FEATURES: HeroFeature[] = [
  {
    id: 'togo',
    indexLabel: '01',
    shortName: 'TOGO',
    visualSrc: './images/togo-cutout.png',
    isCutout: true,
    scaleClass: 'max-h-[340px] sm:max-h-[410px] lg:max-h-[470px]',
  },
  {
    id: 'bubbles',
    indexLabel: '02',
    shortName: 'BUBBLES',
    visualSrc: './images/bubbles-cutout.png',
    isCutout: true,
    scaleClass: 'max-h-[330px] sm:max-h-[395px] lg:max-h-[450px]',
  },
  {
    id: 'bolai',
    indexLabel: '03',
    shortName: 'BOLAI',
    visualSrc: './images/bolai-hero.jpg',
    isCutout: false,
    scaleClass: 'w-[280px] sm:w-[360px] lg:w-[440px] aspect-[4/3]',
  },
  {
    id: 'camaleonda',
    indexLabel: '04',
    shortName: 'CAMALEONDA',
    visualSrc: './images/camaleonda-hero.jpg',
    isCutout: false,
    scaleClass: 'w-[280px] sm:w-[360px] lg:w-[440px] aspect-[4/3]',
  },
];

export function Hero({ onSelectPiece }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const featuredItems = HERO_FEATURES.map((feat) => ({
    ...feat,
    piece: SOFA_CATALOG.find((p) => p.id === feat.id)!,
  }));

  const activeItem = featuredItems[activeIndex];
  const activePiece = activeItem.piece;

  const cyclePiece = () => {
    setActiveIndex((prev) => (prev + 1) % featuredItems.length);
  };

  return (
    <section
      id="top"
      className="relative bg-[#E8E6E1] border-b grid-rule overflow-hidden"
    >
      {/* Subtle architectural Swiss vertical grid lines */}
      <div
        className="pointer-events-none absolute inset-0 max-w-[1440px] mx-auto px-6 md:px-12 hidden lg:grid grid-cols-12"
        aria-hidden="true"
      >
        <div className="col-span-4 border-r border-[#111111]/[0.06]" />
        <div className="col-span-5 border-r border-[#111111]/[0.06]" />
        <div className="col-span-3" />
      </div>

      {/* Monumental UNBØRDERED-inspired background wordmark */}
      <div
        className="pointer-events-none select-none absolute inset-x-0 top-2 sm:top-0 flex justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="text-[18vw] leading-none uppercase tracking-[-0.02em] text-[#111111]/[0.06] whitespace-nowrap"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          HOMEBDY
        </span>
      </div>

      {/* NEXUS Poster Hero Composition */}
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8 pb-12 relative overflow-hidden">
        {/* Top Row: Interactive 01 / 04 Index Switcher + Handwritten Note */}
        <div className="relative z-20 flex items-center justify-between gap-4 mb-6 lg:mb-10">
          <button
            type="button"
            onClick={cyclePiece}
            className="group inline-flex items-center gap-4 text-left cursor-pointer"
            title="Cycle featured silhouette"
          >
            <span
              className="text-xs sm:text-sm font-medium tracking-[0.14em] text-[#111111] tabular-nums group-hover:text-[#D61F1F] transition-colors"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {activeItem.indexLabel} / 04
            </span>
            <span className="w-16 h-px bg-[#111111]/40 group-hover:bg-[#D61F1F] group-hover:w-20 transition-all" />
            <span className="hidden sm:inline text-[10px] uppercase tracking-[0.18em] text-[#55534E]">
              {activeItem.shortName} · {activePiece.category}
            </span>
          </button>

          <div
            className="text-xl sm:text-2xl md:text-[1.75rem] text-[#111111] -rotate-12 select-none pr-1 sm:pr-4"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            Crafted in Manila
          </div>
        </div>

        {/* Main Stage: Left Headline + Right Signal Red Circle & Floating Sofa */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-0 min-h-[460px] lg:min-h-[540px]">
          {/* Left Foreground: Stacked Anton Headline, Sub-copy, Divider, CTAs */}
          <div className="lg:col-span-6 relative z-20 space-y-6">
            <h1
              className="text-6xl sm:text-7xl lg:text-[7.25rem] leading-[0.88] uppercase tracking-[-0.01em] text-[#111111]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="block">FORMS</span>
              <span className="block">IN MOTION</span>
            </h1>

            <p className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.14em] leading-relaxed text-[#55534E] max-w-[36ch]">
              WE CRAFT SCULPTURAL SOFAS &amp; OBJECTS FOR MANILA INTERIORS.
            </p>

            <div className="w-24 h-px bg-[#111111]/25" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#collection"
                className="inline-flex items-center gap-2.5 bg-[#D61F1F] hover:bg-[#B11616] text-white px-6 py-3 text-xs uppercase tracking-[0.14em] font-semibold transition-colors"
              >
                <span>EXPLORE LOOKBOOK</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <button
                type="button"
                onClick={() => onSelectPiece(activePiece)}
                className="inline-flex items-center gap-2 border border-[#111111]/30 hover:border-[#111111] hover:bg-[#111111] hover:text-[#E8E6E1] text-[#111111] px-5 py-3 text-xs uppercase tracking-[0.14em] font-medium transition-colors cursor-pointer"
              >
                <span>INSPECT PIECE</span>
              </button>
            </div>
          </div>

          {/* Center-Right Foreground: Signal Red Circle + Sweeping Arc + Floating Cutout */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[340px] sm:min-h-[430px] lg:min-h-[500px] lg:-ml-12">
            {/* Registration Crosshairs (+) */}
            <span
              className="pointer-events-none select-none absolute top-2 left-4 sm:left-10 text-sm text-[#111111]/40"
              style={{ fontFamily: 'var(--font-mono)' }}
              aria-hidden="true"
            >
              +
            </span>
            <span
              className="pointer-events-none select-none absolute top-6 right-4 sm:right-8 text-sm text-[#111111]/40"
              style={{ fontFamily: 'var(--font-mono)' }}
              aria-hidden="true"
            >
              +
            </span>
            <span
              className="pointer-events-none select-none absolute bottom-10 left-6 sm:left-12 text-sm text-[#111111]/40"
              style={{ fontFamily: 'var(--font-mono)' }}
              aria-hidden="true"
            >
              +
            </span>

            {/* Sweeping Concentric Graphic Arc */}
            <div
              className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[430px] sm:h-[430px] lg:w-[500px] lg:h-[500px] rounded-full border border-[#D61F1F]/35 translate-x-4 -translate-y-2"
              aria-hidden="true"
            />

            {/* Giant Signal Red Circle */}
            <div
              className="pointer-events-none absolute w-[260px] h-[260px] sm:w-[350px] sm:h-[350px] lg:w-[410px] lg:h-[410px] rounded-full bg-[#D61F1F]"
              aria-hidden="true"
            />

            {/* Floating Sculptural Sofa Cutout / Visual */}
            <div className="relative z-10 w-full flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.button
                  key={activeItem.id}
                  type="button"
                  onClick={() => onSelectPiece(activePiece)}
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                  className="group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111111]"
                  aria-label={`Inspect ${activePiece.name}`}
                >
                  {activeItem.isCutout ? (
                    <img
                      src={activeItem.visualSrc}
                      alt={`${activePiece.name} — ${activePiece.subtitle}`}
                      className={`${activeItem.scaleClass} w-auto object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.28)] group-hover:scale-[1.02] transition-transform duration-500`}
                    />
                  ) : (
                    <div
                      className={`${activeItem.scaleClass} overflow-hidden border border-[#111111]/20 bg-[#141414] drop-shadow-[0_28px_36px_rgba(0,0,0,0.28)]`}
                    >
                      <img
                        src={activeItem.visualSrc}
                        alt={`${activePiece.name} — ${activePiece.subtitle}`}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                  )}
                </motion.button>
              </AnimatePresence>
            </div>

            {/* Bottom-Right Stacked Micro-Meta */}
            <div className="absolute bottom-0 right-0 text-right uppercase tracking-[0.16em] text-[10px] leading-[1.45] text-[#55534E]">
              <div className="font-semibold text-[#111111]">MANILA STUDIO</div>
              <div>MADE TO ORDER</div>
              <div>SOFAS</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Edge Mini-Strip: 4 Clickable Silhouettes + Live PHP Starting Price */}
      <div className="border-t grid-rule bg-[#E8E6E1]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x divide-[#111111]/16">
          {featuredItems.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative px-5 md:px-7 py-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                  isActive
                    ? 'bg-[#111111] text-[#E8E6E1]'
                    : 'bg-transparent text-[#111111] hover:bg-[#DFDDD7]'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      isActive ? 'bg-[#D61F1F]' : 'bg-[#111111]/25'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[11px] uppercase tracking-[0.14em] font-semibold truncate ${
                      isActive ? 'text-[#E8E6E1]' : 'text-[#111111]'
                    }`}
                  >
                    {item.indexLabel} {item.shortName}
                  </span>
                </div>

                <span
                  className={`text-[11px] tabular-nums shrink-0 ${
                    isActive ? 'text-[#E8E6E1]/80' : 'text-[#55534E]'
                  }`}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {formatPHP(item.piece.startingPrice)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
