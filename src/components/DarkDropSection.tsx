import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SOFA_CATALOG, type SofaPiece, formatPHP } from '../data/catalog';
import {
  ARCHITECTURAL_EASE,
  VIEWPORT_ONCE,
  staggerContainer,
  staggerItem,
} from '../lib/motion';

interface DarkDropSectionProps {
  onSelectPiece: (piece: SofaPiece) => void;
}

const LOOKBOOK_IDS = ['bolai', 'togo', 'camaleonda', 'teddy', 'whale'] as const;

const CARD_ANGLES = [18, 9, 0, -9, -18] as const;
const CARD_Z_OFFSETS = [-28, -10, 0, -10, -28] as const;

const BOTTOM_STRIPS = [
  { src: './images/whale-hero.jpg', alt: 'Whale curvilinear sofa study', label: '01 / WHALE' },
  { src: './images/camaleonda-hero.jpg', alt: 'Camaleonda modular cloud blocks', label: '02 / CAMALEONDA' },
  { src: './images/bubbles-hero.jpg', alt: 'Bubbles sculpted lounge study', label: '03 / BUBBLES' },
] as const;

export function DarkDropSection({ onSelectPiece }: DarkDropSectionProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: floatProgress } = useScroll({
    target: floatRef,
    offset: ['start end', 'end start'],
  });
  const cutoutY = useTransform(floatProgress, [0, 1], [34, -34]);
  const cutoutScale = useTransform(floatProgress, [0, 0.5, 1], [0.96, 1.03, 0.98]);

  const lookbookPieces: SofaPiece[] = LOOKBOOK_IDS.map((id) =>
    SOFA_CATALOG.find((piece) => piece.id === id)
  ).filter((piece): piece is SofaPiece => Boolean(piece));

  return (
    <section
      id="drop01"
      className="relative overflow-hidden bg-[#141414] text-white border-y grid-rule-dark"
    >
      {/* 4-Corner Camera Viewfinder Brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-5 left-5 sm:top-8 sm:left-8 h-5 w-5 sm:h-6 sm:w-6 border-t border-l border-white/35 z-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-5 right-5 sm:top-8 sm:right-8 h-5 w-5 sm:h-6 sm:w-6 border-t border-r border-white/35 z-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-5 sm:bottom-8 sm:left-8 h-5 w-5 sm:h-6 sm:w-6 border-b border-l border-white/35 z-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 right-5 sm:bottom-8 sm:right-8 h-5 w-5 sm:h-6 sm:w-6 border-b border-r border-white/35 z-20"
      />

      {/* Top-Right Micro-Copy */}
      <div className="absolute top-6 right-12 sm:top-9 sm:right-16 z-20 text-right font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">
        BUILT FOR LIVING / MADE IN MANILA
      </div>

      {/* Top-Left Frame Index */}
      <div className="absolute top-6 left-12 sm:top-9 sm:left-16 z-20 font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 hidden sm:flex items-center gap-2">
        <span className="inline-block h-1.5 w-1.5 bg-[#D61F1F]" />
        <span>ARCHIVE // DROP 01</span>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* ================================================================
            MOMENT 1: Monumental Centered Statement + Floating Cutout
        ================================================================ */}
        <div
          ref={floatRef}
          className="relative pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32"
        >
          {/* Pinned Left-Margin Micro-Copy */}
          <aside className="hidden xl:block absolute left-0 top-1/2 -translate-y-1/2 max-w-[185px] z-20">
            <div className="mb-3 h-px w-8 bg-[#D61F1F]" />
            <p className="font-mono text-[10px] leading-[1.65] uppercase tracking-[0.16em] text-white/45">
              DESIGNED FOR EVERYDAY LIVING. STRUCTURED FOAM, RAW TEXTURES, ZERO UNNECESSARY ORNAMENT.
            </p>
          </aside>

          {/* Monumental Stacked Headline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center text-center"
          >
            <h2
              style={{ fontFamily: 'var(--font-sans)' }}
              className="select-none uppercase font-bold tracking-[-0.04em] text-5xl sm:text-7xl lg:text-[6.25rem] leading-[0.88] text-white"
            >
              <span className="block">WE BUILD</span>
              <span className="block">FORMS FOR</span>
              <span className="block">EVERY ROOM.</span>
            </h2>

            {/* Floating Sculptural Cutout overlapping center of typography with scroll-driven parallax */}
            <motion.div
              style={{ y: cutoutY, scale: cutoutScale }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: ARCHITECTURAL_EASE }}
              className="relative z-10 -mt-12 sm:-mt-20 lg:-mt-28 flex flex-col items-center will-change-transform"
            >
              <img
                src="./images/togo-dove-cutout.png"
                alt="Togo Dove Gray Sculptural Lounge Chair"
                className="w-[320px] sm:w-[440px] lg:w-[520px] h-auto object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.85)] select-none pointer-events-none"
              />
              <div className="mt-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                <span>FIG. 01</span>
                <span className="h-px w-6 bg-white/25" />
                <span>TOGO ALL-FOAM SILHOUETTE</span>
              </div>
            </motion.div>

            {/* Mobile/Tablet fallback for the left-margin micro-copy */}
            <p className="xl:hidden mt-8 max-w-xs text-center font-mono text-[10px] leading-[1.65] uppercase tracking-[0.16em] text-white/45">
              DESIGNED FOR EVERYDAY LIVING. STRUCTURED FOAM, RAW TEXTURES, ZERO UNNECESSARY ORNAMENT.
            </p>
          </motion.div>
        </div>

        {/* Hairline Divider */}
        <div className="border-t grid-rule-dark" />

        {/* ================================================================
            MOMENT 2: Interactive 3D Perspective Fanned Gallery
        ================================================================ */}
        <div className="py-20 sm:py-28 lg:py-32">
          {/* 3D Perspective Stage */}
          <div
            className="relative mx-auto w-full"
            style={{ perspective: '1200px' }}
          >
            <div
              className="flex md:grid md:grid-cols-5 gap-3 sm:gap-4 lg:gap-5 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory md:snap-none"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {lookbookPieces.map((piece, idx) => {
                const isHovered = hoveredIdx === idx;
                const baseAngle = CARD_ANGLES[idx] ?? 0;
                const baseZ = CARD_Z_OFFSETS[idx] ?? 0;

                return (
                  <button
                    key={piece.id}
                    type="button"
                    onClick={() => onSelectPiece(piece)}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onFocus={() => setHoveredIdx(idx)}
                    onBlur={() => setHoveredIdx(null)}
                    aria-label={`Inspect ${piece.name} starting from ${formatPHP(piece.startingPrice)}`}
                    className="group relative flex-shrink-0 w-[68vw] sm:w-[42vw] md:w-auto snap-center text-left focus:outline-none cursor-pointer"
                    style={{
                      transform: isHovered
                        ? 'rotateY(0deg) translateZ(36px) scale(1.05)'
                        : `rotateY(${baseAngle}deg) translateZ(${baseZ}px) scale(1)`,
                      transformStyle: 'preserve-3d',
                      transition:
                        'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 420ms ease',
                      zIndex: isHovered ? 30 : 10 - Math.abs(2 - idx),
                    }}
                  >
                    <div
                      className={`relative aspect-[3/4] w-full overflow-hidden bg-[#1E1E1E] border transition-colors duration-300 ${
                        isHovered
                          ? 'border-white/55 shadow-[0_30px_60px_rgba(0,0,0,0.75)]'
                          : 'border-white/12 shadow-[0_18px_36px_rgba(0,0,0,0.45)]'
                      }`}
                    >
                      <img
                        src={piece.heroImage}
                        alt={piece.name}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />

                      {/* Subtle dark vignette for legibility */}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-[#141414]/15 to-transparent" />

                      {/* Top index & inspect icon */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.18em] text-white/75 bg-[#141414]/70 px-2 py-0.5 backdrop-blur-xs">
                          0{idx + 1}
                        </span>
                        <span className="flex h-6 w-6 items-center justify-center bg-[#141414]/70 text-white/80 transition-colors duration-200 group-hover:bg-[#D61F1F] group-hover:text-white">
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>

                      {/* Bottom metadata */}
                      <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/55">
                          {piece.category}
                        </p>
                        <div className="mt-1 flex items-baseline justify-between gap-2">
                          <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.02em] text-white truncate">
                            {piece.name}
                          </h3>
                          <span className="font-mono text-[11px] tabular-nums text-white/80 shrink-0">
                            {formatPHP(piece.startingPrice)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Split Row Below 3D Gallery */}
          <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row sm:items-end justify-between gap-8 border-t grid-rule-dark pt-8 sm:pt-10">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold uppercase leading-[0.95] tracking-[-0.02em] text-white/85">
                <span className="block">DROP 01:</span>
                <span className="block">SHOP THE</span>
                <span className="block">LOOKBOOK</span>
              </h3>
            </div>

            <div className="flex flex-col sm:items-end gap-3">
              <a
                href="#collection"
                className="inline-flex items-center justify-center bg-white text-[#141414] px-7 py-3 text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-[#D61F1F] hover:text-white transition-colors"
              >
                VIEW FULL COLLECTION
              </a>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45 sm:text-right">
                SEVEN SCULPTURAL SILHOUETTES — CHOOSE YOUR FORM.
              </p>
            </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="border-t grid-rule-dark" />

        {/* ================================================================
            MOMENT 3: Asymmetric Staggered Kinetic Typographic Manifesto
        ================================================================ */}
        <div className="pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="max-w-4xl mx-auto font-light text-2xl sm:text-4xl lg:text-[2.75rem] leading-[1.14] tracking-[-0.02em] text-white"
          >
            <motion.p variants={staggerItem} className="pl-8 sm:pl-20 lg:pl-28">
              <span>we turn sculptural</span>
              <img
                src="./images/bolai-duo.jpg"
                alt="Bolai sculptural duo"
                className="inline-block w-10 h-10 sm:w-12 sm:h-12 object-cover align-middle mx-3 border border-white/15"
              />
            </motion.p>
            <motion.p variants={staggerItem} className="pl-2 sm:pl-6">
              silhouettes into
            </motion.p>
            <motion.p variants={staggerItem} className="pl-6 sm:pl-16 lg:pl-20">
              architectural statements
            </motion.p>
            <motion.p variants={staggerItem} className="pl-0 sm:pl-4">
              that never repeat the
            </motion.p>
            <motion.p variants={staggerItem} className="pl-4 sm:pl-12 lg:pl-16">
              <span>same room twice. </span>
              <span className="text-white/45">every</span>
            </motion.p>
            <motion.p variants={staggerItem} className="pl-10 sm:pl-24 lg:pl-32">
              <span className="text-white/45">piece starts with a raw</span>
            </motion.p>
            <motion.p variants={staggerItem} className="pl-2 sm:pl-8">
              <span className="text-white/45">concept before the </span>
              <span>fabric and</span>
            </motion.p>
            <motion.p variants={staggerItem} className="pl-6 sm:pl-14 lg:pl-20">
              form crafted to stand far apart
            </motion.p>
            <motion.p variants={staggerItem} className="pl-12 sm:pl-28 lg:pl-36">
              from generic furniture.
            </motion.p>
          </motion.div>

          {/* Bottom Centered Micro-Specs */}
          <div className="mt-16 sm:mt-20 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
              SCULPTURAL SEATING / MADE TO ORDER / CUSTOM UPHOLSTERY / MANILA STUDIO
            </p>
          </div>

          {/* 3 Quiet Thumbnail Strips at Bottom Edge */}
          <div className="mt-8 sm:mt-10 mx-auto max-w-md grid grid-cols-3 gap-3 sm:gap-4">
            {BOTTOM_STRIPS.map((strip) => (
              <div
                key={strip.src}
                className="group relative overflow-hidden border border-white/12 bg-[#1E1E1E]"
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={strip.src}
                    alt={strip.alt}
                    className="h-full w-full object-cover opacity-75 grayscale-[25%] transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-105"
                  />
                </div>
                <div className="px-2 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-white/40 truncate">
                  {strip.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default DarkDropSection;
