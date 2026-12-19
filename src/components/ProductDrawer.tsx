import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import {
  SofaPiece,
  STUDIO_COLORS,
  INSTAGRAM_URL,
  formatPHP,
} from '../data/catalog';

interface ProductDrawerProps {
  piece: SofaPiece | null;
  onClose: () => void;
  onReserveConfig: (config: {
    pieceId: string;
    optionIndex: number;
    material: string;
    color: string;
  }) => void;
}

export function ProductDrawer({
  piece,
  onClose,
  onReserveConfig,
}: ProductDrawerProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [optionIdx, setOptionIdx] = useState(0);
  const [material, setMaterial] = useState('');
  const [color, setColor] = useState(STUDIO_COLORS[2].name);

  useEffect(() => {
    if (piece) {
      setPhotoIdx(0);
      setOptionIdx(0);
      setMaterial(piece.materials[0]);
      setColor(STUDIO_COLORS[2].name);
    }
  }, [piece]);

  useEffect(() => {
    if (!piece) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [piece, onClose]);

  return (
    <AnimatePresence>
      {piece && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#141414]/65 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={`${piece.name} specifications`}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-xl bg-[#E8E6E1] text-[#111111] border-l grid-rule shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 sm:px-7 py-5 border-b grid-rule flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span
                    className="text-[10px] uppercase tracking-[0.16em] text-[#D61F1F]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {piece.category}
                  </span>
                  <span className="text-[#111111]/25">/</span>
                  <span
                    className="text-[10px] uppercase tracking-[0.16em] text-[#55534E]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    SPEC SHEET
                  </span>
                </div>
                <h2
                  className="text-3xl uppercase leading-none tracking-[0.02em] text-[#111111] mt-1 truncate"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {piece.name}
                </h2>
                <p className="text-xs text-[#55534E] mt-1">{piece.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close specification sheet"
                className="w-9 h-9 border grid-rule flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-[#E8E6E1] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-7 py-6 space-y-7">
              {/* Gallery */}
              <div className="space-y-3">
                <div className="overflow-hidden bg-[#141414] aspect-[4/3]">
                  <img
                    src={piece.gallery[photoIdx]?.src ?? piece.heroImage}
                    alt={piece.gallery[photoIdx]?.caption ?? piece.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {piece.gallery.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setPhotoIdx(i)}
                        className={`w-16 h-12 overflow-hidden border shrink-0 transition-opacity cursor-pointer ${
                          i === photoIdx
                            ? 'border-[#D61F1F] opacity-100'
                            : 'border-[#111111]/15 opacity-55 hover:opacity-90'
                        }`}
                      >
                        <img
                          src={img.src}
                          alt={img.caption}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                  <span
                    className="text-[11px] uppercase tracking-[0.08em] text-[#55534E] text-right hidden sm:block"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {piece.gallery[photoIdx]?.caption}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed text-[#55534E]">
                {piece.description}
              </p>

              {/* Size / Pricing */}
              <div className="space-y-3">
                <span
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#55534E]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  SIZE / CONFIGURATION
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {piece.priceOptions.map((opt, idx) => {
                    const active = idx === optionIdx;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setOptionIdx(idx)}
                        className={`px-4 py-3 border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#111111] text-[#E8E6E1] border-[#111111]'
                            : 'bg-transparent text-[#111111] grid-rule hover:border-[#111111]'
                        }`}
                      >
                        <span className="text-xs font-medium">{opt.label}</span>
                        <span
                          className="text-xs tabular-nums"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {formatPHP(opt.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Upholstery */}
              <div className="space-y-3">
                <span
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#55534E]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  UPHOLSTERY
                </span>
                <div className="flex flex-wrap gap-2">
                  {piece.materials.map((mat) => {
                    const active = mat === material;
                    return (
                      <button
                        key={mat}
                        type="button"
                        onClick={() => setMaterial(mat)}
                        className={`px-3.5 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#111111] text-[#E8E6E1] border-[#111111] font-semibold'
                            : 'bg-transparent text-[#111111] grid-rule hover:border-[#111111]'
                        }`}
                        style={{ fontFamily: 'var(--font-mono)' }}
                      >
                        {mat}
                      </button>
                    );
                  })}
                </div>
                {piece.materialNote && (
                  <p className="text-xs text-[#D61F1F]">
                    {piece.materialNote}
                  </p>
                )}
              </div>

              {/* Color */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] uppercase tracking-[0.16em] text-[#55534E]"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    STUDIO COLOR
                  </span>
                  <span
                    className="text-xs uppercase tracking-[0.1em] text-[#111111] font-medium"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {color}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {STUDIO_COLORS.map((swatch) => {
                    const active = swatch.name === color;
                    return (
                      <button
                        key={swatch.name}
                        type="button"
                        title={swatch.name}
                        aria-label={`Select color ${swatch.name}`}
                        onClick={() => setColor(swatch.name)}
                        className={`w-7 h-7 border transition-transform cursor-pointer ${
                          active
                            ? 'scale-110 ring-2 ring-offset-2 ring-offset-[#E8E6E1] ring-[#D61F1F] border-[#111111]'
                            : 'border-[#111111]/20 hover:scale-105'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Dimensions & Craft */}
              <div className="pt-5 border-t grid-rule space-y-2.5">
                <span
                  className="block text-[11px] uppercase tracking-[0.16em] text-[#55534E]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  DIMENSIONS &amp; CRAFT
                </span>
                <ul className="space-y-1.5 text-xs text-[#111111]/85">
                  {piece.dimensions.map((d) => (
                    <li key={d} style={{ fontFamily: 'var(--font-mono)' }}>
                      {d}
                    </li>
                  ))}
                  {piece.specs?.map((s) => (
                    <li key={s} className="text-[#55534E]">
                      {s}
                    </li>
                  ))}
                </ul>
                {piece.disclaimer && (
                  <p className="text-[11px] text-[#55534E] pt-1">
                    {piece.disclaimer}
                  </p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 sm:px-7 py-5 border-t grid-rule bg-[#DFDDD7] flex items-center justify-between gap-4">
              <div>
                <span
                  className="block text-[10px] uppercase tracking-[0.14em] text-[#55534E]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {piece.priceOptions[optionIdx]?.label}
                </span>
                <span
                  className="text-xl font-semibold text-[#111111] tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {formatPHP(
                    piece.priceOptions[optionIdx]?.price ?? piece.startingPrice,
                  )}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 border border-[#111111] text-xs uppercase tracking-[0.14em] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors inline-flex items-center gap-1"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span>IG DM</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    onReserveConfig({
                      pieceId: piece.id,
                      optionIndex: optionIdx,
                      material: material || piece.materials[0],
                      color,
                    });
                    onClose();
                  }}
                  className="px-5 py-3 bg-[#D61F1F] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#B11616] transition-colors inline-flex items-center gap-2 cursor-pointer"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <span>BUILD BRIEF</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
