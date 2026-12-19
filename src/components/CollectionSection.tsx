import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  SOFA_CATALOG,
  SofaPiece,
  MATERIAL_SWATCHES,
  STUDIO_COLORS,
  formatPHP,
} from '../data/catalog';
import {
  ARCHITECTURAL_EASE,
  VIEWPORT_ONCE,
  staggerContainer,
  staggerItem,
} from '../lib/motion';

interface CollectionSectionProps {
  onSelectPiece: (piece: SofaPiece) => void;
  onPickMaterial: (materialName: string) => void;
  onPickColor: (colorName: string) => void;
}

type FilterCategory = 'All' | 'Modular' | 'Lounge' | 'Architectural';
const FILTERS: FilterCategory[] = ['All', 'Modular', 'Lounge', 'Architectural'];

export function CollectionSection({
  onSelectPiece,
  onPickMaterial,
  onPickColor,
}: CollectionSectionProps) {
  const [filter, setFilter] = useState<FilterCategory>('All');

  const items =
    filter === 'All'
      ? SOFA_CATALOG
      : SOFA_CATALOG.filter((piece) => piece.category === filter);

  return (
    <section
      id="collection"
      className="bg-[#E8E6E1] text-[#111111] border-t border-b grid-rule py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        {/* 03 SELECTED PIECES — NEXUS-inspired architectural header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b grid-rule mb-12">
          <div className="flex items-baseline gap-4">
            <span
              className="text-xs sm:text-sm tracking-[0.12em] text-[#55534E] tabular-nums"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              03
            </span>
            <h2
              className="text-4xl sm:text-5xl md:text-[3.5rem] uppercase leading-[0.95] tracking-[0.01em] text-[#111111]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              SELECTED PIECES
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-6"
            role="tablist"
            aria-label="Filter collection"
          >
            {FILTERS.map((cat) => {
              const active = filter === cat;
              const label =
                cat === 'All'
                  ? `ALL (${SOFA_CATALOG.length})`
                  : cat.toUpperCase();
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`relative pb-2 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    active
                      ? 'text-[#111111] font-semibold'
                      : 'text-[#55534E] hover:text-[#111111]'
                  }`}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {label}
                  {active && (
                    <motion.span
                      layoutId="collectionFilterUnderline"
                      transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#D61F1F]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Architectural Grid of all 7 sofas */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {items.map((piece, idx) => {
              const catalogIdx =
                SOFA_CATALOG.findIndex((p) => p.id === piece.id) + 1;
              const indexLabel = String(catalogIdx).padStart(3, '0');

              return (
                <motion.article
                  key={piece.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.04,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className="group"
                >
                <button
                  type="button"
                  onClick={() => onSelectPiece(piece)}
                  className="w-full text-left block cursor-pointer"
                >
                  {/* Sharp 0px photo frame */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#141414]">
                    <img
                      src={piece.heroImage}
                      alt={`${piece.name} — ${piece.subtitle}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <span
                      className="absolute top-3 left-3 px-2 py-0.5 bg-[#141414]/80 text-[#E8E6E1] text-[10px] uppercase tracking-[0.14em]"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {piece.category}
                    </span>
                  </div>

                  {/* Card footer directly on warm paper */}
                  <div className="pt-4 pb-5 border-b grid-rule flex items-start justify-between gap-4">
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className="text-[11px] text-[#55534E] tabular-nums shrink-0"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {indexLabel}
                        </span>
                        <h3
                          className="text-xl sm:text-2xl uppercase tracking-[0.02em] leading-none text-[#111111] group-hover:text-[#D61F1F] transition-colors truncate"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {piece.name}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5 text-xs text-[#55534E]">
                        <span className="truncate">{piece.subtitle}</span>
                        <span aria-hidden="true" className="text-[#111111]/30">
                          /
                        </span>
                        <span
                          className="text-[#111111] font-medium tabular-nums shrink-0"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          From {formatPHP(piece.startingPrice)}
                        </span>
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-8 h-8 rounded-full border border-[#111111]/35 flex items-center justify-center shrink-0 mt-0.5 text-[#111111] group-hover:bg-[#D61F1F] group-hover:border-[#D61F1F] group-hover:text-white transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* 04 UPHOLSTERY & PALETTE — Material Study inside same paper section */}
        <div id="materials" className="border-t grid-rule pt-16 mt-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b grid-rule mb-10">
            <div className="flex items-baseline gap-4">
              <span
                className="text-xs sm:text-sm tracking-[0.12em] text-[#55534E] tabular-nums"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                04
              </span>
              <h2
                className="text-4xl sm:text-5xl md:text-[3.5rem] uppercase leading-[0.95] tracking-[0.01em] text-[#111111]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                UPHOLSTERY &amp; PALETTE
              </h2>
            </div>

            <div className="flex flex-col sm:items-end gap-1 max-w-md">
              <span
                className="text-[10px] uppercase tracking-[0.16em] text-[#D61F1F]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                LOOKBOOK SPECIFICATION NOTE
              </span>
              <p className="text-xs sm:text-sm text-[#55534E] sm:text-right">
                Additional amount applies for Velvet, Suede, Bouclé, and
                Corduroy. Select any swatch to pre-fill your reservation brief.
              </p>
            </div>
          </div>

          {/* 4 Sharp Macro Swatch Tiles */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12"
          >
            {MATERIAL_SWATCHES.map((swatch, idx) => {
              const isUpgrade = swatch.tier === 'Upgrade';
              return (
                <motion.button
                  key={swatch.id}
                  variants={staggerItem}
                  type="button"
                  onClick={() => onPickMaterial(swatch.name)}
                  className="group text-left border grid-rule bg-[#DFDDD7]/45 hover:bg-[#DFDDD7] transition-colors flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                    <img
                      src={swatch.image}
                      alt={`${swatch.name} upholstery macro texture`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                    <span
                      className={`absolute top-3 right-3 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] ${
                        isUpgrade
                          ? 'bg-[#D61F1F] text-white'
                          : 'bg-[#141414]/85 text-[#E8E6E1]'
                      }`}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {swatch.tier}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3
                          className="text-xl uppercase tracking-[0.02em] text-[#111111] group-hover:text-[#D61F1F] transition-colors"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {swatch.name}
                        </h3>
                        <span
                          className="text-[10px] text-[#55534E] tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          M-0{idx + 1}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-[#111111]">
                        {swatch.character}
                      </p>
                      <p className="text-xs text-[#55534E] leading-relaxed">
                        {swatch.detail}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t grid-rule flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[#111111] group-hover:text-[#D61F1F] transition-colors">
                      <span style={{ fontFamily: 'var(--font-mono)' }}>
                        APPLY SWATCH
                      </span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>

          {/* 11-Color Studio Palette Strip */}
          <div className="border grid-rule bg-[#DFDDD7]/40">
            <div className="px-4 py-3 border-b grid-rule flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-[11px] uppercase tracking-[0.16em] text-[#111111] font-medium"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                STUDIO PALETTE — 11 CURATED SHADES
              </span>
              <span
                className="text-[11px] uppercase tracking-[0.12em] text-[#55534E]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                CLICK ANY SHADE TO APPLY TO BRIEF
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 divide-y sm:divide-y-0 sm:divide-x divide-[#111111]/16">
              {STUDIO_COLORS.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => onPickColor(color.name)}
                  aria-label={`Apply studio color ${color.name}`}
                  className="group p-3 text-left hover:bg-[#E8E6E1] transition-colors flex flex-col gap-2.5 cursor-pointer"
                >
                  <div
                    className="w-full aspect-square border border-[#111111]/15 transition-transform duration-300 group-hover:scale-[1.04]"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="space-y-0.5 min-w-0">
                    <span className="block text-[11px] font-medium text-[#111111] group-hover:text-[#D61F1F] transition-colors truncate">
                      {color.name}
                    </span>
                    <span
                      className="block text-[10px] text-[#55534E] uppercase tabular-nums"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {color.hex}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
