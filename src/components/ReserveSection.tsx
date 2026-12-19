import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  SOFA_CATALOG,
  STUDIO_COLORS,
  INSTAGRAM_URL,
  LOOKBOOK_DRIVE_URL,
  formatPHP,
} from '../data/catalog';
import {
  ARCHITECTURAL_EASE,
  VIEWPORT_ONCE,
  maskedReveal,
} from '../lib/motion';

export interface ReservationDraft {
  pieceId: string;
  optionIndex: number;
  material: string;
  color: string;
}

interface ReserveSectionProps {
  draft: ReservationDraft;
  onChangeDraft: (next: ReservationDraft) => void;
}

export function ReserveSection({ draft, onChangeDraft }: ReserveSectionProps) {
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const selectedPiece = useMemo(
    () => SOFA_CATALOG.find((p) => p.id === draft.pieceId) ?? SOFA_CATALOG[0],
    [draft.pieceId],
  );

  const safeOptionIndex =
    draft.optionIndex < selectedPiece.priceOptions.length
      ? draft.optionIndex
      : 0;
  const selectedOption = selectedPiece.priceOptions[safeOptionIndex];

  const availableMaterials = useMemo(() => {
    const base = [...selectedPiece.materials];
    if (selectedPiece.materialNote) {
      if (!base.includes('Suede')) base.push('Suede');
      if (!base.includes('Bouclé')) base.push('Bouclé');
    }
    return base;
  }, [selectedPiece]);

  const activeMaterial = availableMaterials.includes(draft.material)
    ? draft.material
    : availableMaterials[0];

  const isUpgradeFabric = ['Velvet', 'Corduroy', 'Suede', 'Bouclé'].includes(
    activeMaterial,
  );

  const inquiryMessage = useMemo(() => {
    const lines = [
      `Hi Homebdy! I'd like to reserve a piece from the Lookbook:`,
      `• Piece: ${selectedPiece.name}`,
      `• Configuration: ${selectedOption.label} (${formatPHP(selectedOption.price)})`,
      `• Upholstery: ${activeMaterial}${isUpgradeFabric ? ' (upgrade fabric)' : ''}`,
      `• Color: ${draft.color}`,
    ];
    if (notes.trim()) {
      lines.push(`• Notes: ${notes.trim()}`);
    }
    lines.push(
      `Please let me know lead time and reservation details. Thank you!`,
    );
    return lines.join('\n');
  }, [
    selectedPiece,
    selectedOption,
    activeMaterial,
    isUpgradeFabric,
    draft.color,
    notes,
  ]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inquiryMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="reserve"
      className="bg-[#E8E6E1] text-[#111111] border-t grid-rule pt-20 md:pt-28 pb-10"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* Left 5 columns — NEXUS-homage headline + coordinates + live spec summary */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              {/* Massive stacked Anton headline + sweeping hand-drawn curved SVG arrow */}
              <div className="relative">
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={VIEWPORT_ONCE}
                  className="flex items-start justify-between gap-4"
                >
                  <h2
                    className="text-6xl sm:text-7xl xl:text-[5.5rem] uppercase leading-[0.88] tracking-[-0.01em] text-[#111111]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    <span className="block overflow-hidden pb-0.5">
                      <motion.span className="block" variants={maskedReveal} custom={0}>
                        LET&apos;S
                      </motion.span>
                    </span>
                    <span className="block overflow-hidden pb-0.5">
                      <motion.span className="block" variants={maskedReveal} custom={0.08}>
                        CREATE
                      </motion.span>
                    </span>
                    <span className="block overflow-hidden pb-0.5">
                      <motion.span
                        className="block text-[#D61F1F]"
                        variants={maskedReveal}
                        custom={0.16}
                      >
                        YOUR SPACE
                      </motion.span>
                    </span>
                  </h2>

                  {/* Hand-drawn sweeping curved SVG arrow that draws itself on scroll */}
                  <svg
                    viewBox="0 0 120 76"
                    fill="none"
                    aria-hidden="true"
                    className="hidden sm:block w-24 xl:w-28 h-auto text-[#111111] shrink-0 mt-3"
                  >
                    <motion.path
                      d="M6 16C26 8 42 54 68 50C88 47 98 34 112 34"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.85,
                        delay: 0.25,
                        ease: ARCHITECTURAL_EASE,
                      }}
                    />
                    <motion.path
                      d="M99 24L113 34L100 45"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      whileInView={{ pathLength: 1, opacity: 1 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{
                        duration: 0.35,
                        delay: 0.9,
                        ease: ARCHITECTURAL_EASE,
                      }}
                    />
                  </svg>
                </motion.div>
              </div>

              {/* Micro-copy + Manila coordinates + registration crosshair */}
              <div className="pt-5 border-t grid-rule space-y-4">
                <p
                  className="text-xs uppercase tracking-[0.12em] leading-relaxed text-[#55534E] max-w-[44ch]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  HAVE A ROOM IN MIND? CONFIGURE YOUR PIECE AND MESSAGE{' '}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#111111] underline underline-offset-4 hover:text-[#D61F1F] transition-colors"
                  >
                    @HOMEBDYMNL
                  </a>
                  .
                </p>

                <div
                  className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.16em] text-[#55534E] tabular-nums"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  <div className="flex items-center gap-4">
                    <span>14.5547° N</span>
                    <span aria-hidden="true" className="text-[#111111]/30">
                      /
                    </span>
                    <span>121.0244° E</span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="text-base leading-none text-[#111111] font-light select-none"
                  >
                    +
                  </span>
                </div>
              </div>
            </div>

            {/* Sharp bordered live specification summary box */}
            <div className="border grid-rule bg-[#DFDDD7]/60 p-5 space-y-4">
              <div className="flex items-baseline justify-between gap-4 pb-3.5 border-b grid-rule">
                <span
                  className="text-[11px] uppercase tracking-[0.16em] text-[#55534E]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  ESTIMATED BASE PRICE
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${selectedPiece.id}-${safeOptionIndex}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
                    className="text-2xl font-semibold text-[#111111] tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    {formatPHP(selectedOption.price)}
                  </motion.span>
                </AnimatePresence>
              </div>

              {isUpgradeFabric && (
                <p
                  className="text-[11px] uppercase tracking-[0.1em] text-[#D61F1F]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  * UPGRADE FABRIC: ADDITIONAL AMOUNT APPLIES FOR{' '}
                  {activeMaterial.toUpperCase()}
                </p>
              )}

              <pre
                className="text-xs leading-relaxed text-[#111111]/85 whitespace-pre-wrap break-words bg-[#E8E6E1] border grid-rule p-3.5"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {inquiryMessage}
              </pre>
            </div>
          </div>

          {/* Right 7 columns — Architectural Reservation Configurator */}
          <div className="lg:col-span-7 border grid-rule bg-[#E8E6E1] p-6 sm:p-8 space-y-7">
            <div className="flex items-center justify-between pb-4 border-b grid-rule">
              <span
                className="text-xs uppercase tracking-[0.16em] text-[#111111] font-semibold"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                05 / RESERVATION CONFIGURATOR
              </span>
              <span
                className="text-[11px] uppercase tracking-[0.14em] text-[#55534E]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                DROP 01 — MANILA
              </span>
            </div>

            {/* Piece selector */}
            <div className="space-y-3">
              <span
                className="block text-[11px] uppercase tracking-[0.16em] text-[#55534E]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                01. SELECT PIECE
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {SOFA_CATALOG.map((piece) => {
                  const active = piece.id === selectedPiece.id;
                  return (
                    <button
                      key={piece.id}
                      type="button"
                      onClick={() =>
                        onChangeDraft({
                          ...draft,
                          pieceId: piece.id,
                          optionIndex: 0,
                        })
                      }
                      className={`px-3.5 py-3 text-xs tracking-[0.08em] uppercase border transition-colors text-left truncate cursor-pointer ${
                        active
                          ? 'bg-[#111111] text-[#E8E6E1] border-[#111111] font-semibold'
                          : 'bg-transparent text-[#111111] grid-rule hover:border-[#111111]'
                      }`}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {piece.id === 'bubbles' ? 'BUBBLES' : piece.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size / Configuration selector — active in Signal Red */}
            <div className="space-y-3">
              <span
                className="block text-[11px] uppercase tracking-[0.16em] text-[#55534E]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                02. SIZE / CONFIGURATION
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedPiece.priceOptions.map((opt, idx) => {
                  const active = idx === safeOptionIndex;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() =>
                        onChangeDraft({ ...draft, optionIndex: idx })
                      }
                      className={`px-4 py-3 border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D61F1F] text-white border-[#D61F1F]'
                          : 'bg-transparent text-[#111111] grid-rule hover:border-[#111111]'
                      }`}
                    >
                      <span className="text-sm font-medium">{opt.label}</span>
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

            {/* Upholstery toggles */}
            <div className="space-y-3">
              <span
                className="block text-[11px] uppercase tracking-[0.16em] text-[#55534E]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                03. UPHOLSTERY MATERIAL
              </span>
              <div className="flex flex-wrap gap-2">
                {availableMaterials.map((mat) => {
                  const active = mat === activeMaterial;
                  return (
                    <button
                      key={mat}
                      type="button"
                      onClick={() =>
                        onChangeDraft({ ...draft, material: mat })
                      }
                      className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${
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
            </div>

            {/* 11 Color Swatches */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className="text-[11px] uppercase tracking-[0.16em] text-[#55534E]"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  04. STUDIO COLOR
                </span>
                <span
                  className="text-xs uppercase tracking-[0.1em] text-[#111111] font-medium"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {draft.color}
                </span>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {STUDIO_COLORS.map((c) => {
                  const active = c.name === draft.color;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      title={c.name}
                      aria-label={`Select color ${c.name}`}
                      onClick={() =>
                        onChangeDraft({ ...draft, color: c.name })
                      }
                      className={`w-8 h-8 border transition-transform cursor-pointer ${
                        active
                          ? 'scale-110 ring-2 ring-offset-2 ring-offset-[#E8E6E1] ring-[#D61F1F] border-[#111111]'
                          : 'border-[#111111]/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Optional Notes */}
            <div className="space-y-2.5">
              <label
                htmlFor="reserve-notes"
                className="block text-[11px] uppercase tracking-[0.16em] text-[#55534E]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                05. CUSTOM DIMENSIONS OR NOTES (OPTIONAL)
              </label>
              <input
                id="reserve-notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., BGC delivery, custom 240 cm width, or matching ottoman"
                className="w-full px-4 py-3 bg-[#DFDDD7]/40 border grid-rule text-sm text-[#111111] placeholder:text-[#55534E]/75 focus:border-[#111111] focus:outline-none"
              />
            </div>

            {/* Two sharp rectangular action buttons */}
            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#111111] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#1E1E1E] transition-colors cursor-pointer"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#D61F1F]" />
                    <span>BRIEF COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>COPY INQUIRY BRIEF</span>
                  </>
                )}
              </button>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#D61F1F] text-white text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#B11616] transition-colors"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                <span>MESSAGE @HOMEBDYMNL</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom NEXUS-style Footer */}
        <footer className="border-t grid-rule pt-8 mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-baseline gap-3">
            <span
              className="text-2xl uppercase tracking-[0.04em] text-[#111111]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              HOMEBDY®
            </span>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 sm:gap-8 text-[11px] uppercase tracking-[0.16em] text-[#111111]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D61F1F] transition-colors inline-flex items-center gap-1"
            >
              <span>INSTAGRAM</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={LOOKBOOK_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#D61F1F] transition-colors inline-flex items-center gap-1"
            >
              <span>LOOKBOOK PDF</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href="#collection"
              className="hover:text-[#D61F1F] transition-colors"
            >
              DROP 01
            </a>
            <a href="#top" className="hover:text-[#D61F1F] transition-colors">
              TOP
            </a>
          </nav>

          <p
            className="text-[11px] uppercase tracking-[0.14em] text-[#55534E]"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            © 2026 HOMEBDY MANILA. ALL RIGHTS RESERVED.
          </p>
        </footer>
      </div>
    </section>
  );
}
