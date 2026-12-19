import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import {
  VIEWPORT_ONCE,
  fadeUp,
  maskedReveal,
  staggerContainer,
  staggerItem,
} from '../lib/motion';

const UPHOLSTERY_SERVICES = [
  'Gamuza Microfiber',
  'Pebbled Leather',
  'Deep-Pile Velvet',
  'Wide-Wale Corduroy',
  'Suede & Bouclé',
  'Custom Sizing',
];

export function AboutServices() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-[#E8E6E1] border-b grid-rule"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column (4 cols): 02 — ABOUT */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="lg:col-span-4 px-6 md:px-10 py-12 lg:py-16 flex flex-col justify-between gap-8"
        >
          <div className="space-y-5">
            <motion.div
              variants={fadeUp}
              custom={0}
              className="text-[11px] uppercase tracking-[0.18em] text-[#55534E]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              02 — ABOUT
            </motion.div>

            <h2
              className="text-4xl sm:text-5xl lg:text-[3.25rem] leading-[0.92] uppercase tracking-[-0.01em] text-[#111111]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="block overflow-hidden">
                <motion.span className="block" variants={maskedReveal} custom={0.06}>
                  MORE THAN
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span className="block" variants={maskedReveal} custom={0.14}>
                  SEATING
                </motion.span>
              </span>
            </h2>

            <motion.p
              variants={fadeUp}
              custom={0.22}
              className="text-sm leading-relaxed text-[#55534E] max-w-[38ch]"
            >
              Homebdy Manila crafts sculptural sofas, tables, lamps, and chairs
              upholstered to order for contemporary Philippine residences and
              creative spaces.
            </motion.p>

            <motion.p
              variants={fadeUp}
              custom={0.28}
              className="text-sm leading-relaxed text-[#55534E] max-w-[38ch]"
            >
              Rooted in architectural permanence—from Michel Ducaroy&apos;s
              iconic 1973 all-foam Togo silhouette to modular cloud systems—each
              piece is tailored to your room proportions and tactile palette.
            </motion.p>
          </div>

          <motion.div variants={fadeUp} custom={0.34} className="pt-2">
            <a
              href="#drop01"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#111111] hover:text-[#D61F1F] transition-colors group"
            >
              <span>EXPLORE DROP 01</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>

        {/* Center Column (5 cols): Monochrome High-Contrast Architectural Photo with Parallax */}
        <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l grid-rule px-6 md:px-10 py-12 lg:py-16 flex flex-col justify-between gap-4">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            custom={0.1}
            className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] overflow-hidden bg-[#141414] border grid-rule"
          >
            <motion.img
              style={{ y: photoY }}
              src="./images/barcelona-hero.jpg"
              alt="Barcelona architectural sofa with polished steel frame and hand-welted leather squares"
              className="w-full h-full object-cover scale-110 grayscale contrast-125 hover:scale-[1.13] transition-transform duration-700 will-change-transform"
            />
          </motion.div>

          <div className="flex items-center justify-between gap-4 pt-1 text-[10px] uppercase tracking-[0.16em] text-[#55534E]">
            <span>Barcelona · Polished Steel &amp; Welted Squares</span>
            <span
              className="tabular-nums shrink-0"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              FIG. 02
            </span>
          </div>
        </div>

        {/* Right Column (3 cols): UPHOLSTERY & CRAFT */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="lg:col-span-3 border-t lg:border-t-0 lg:border-l grid-rule px-6 md:px-10 py-12 lg:py-16 flex flex-col justify-between gap-8"
        >
          <div className="space-y-6">
            <h3
              className="text-3xl sm:text-4xl leading-[0.94] uppercase tracking-[-0.01em] text-[#111111]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="block overflow-hidden">
                <motion.span className="block" variants={maskedReveal} custom={0.08}>
                  UPHOLSTERY
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span className="block" variants={maskedReveal} custom={0.16}>
                  &amp; CRAFT
                </motion.span>
              </span>
            </h3>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              className="divide-y divide-[#111111]/16 border-y grid-rule"
            >
              {UPHOLSTERY_SERVICES.map((service, idx) => (
                <motion.li
                  key={service}
                  variants={staggerItem}
                  className="py-3 flex items-center justify-between gap-3 text-xs uppercase tracking-[0.12em] font-medium text-[#111111] hover:pl-1.5 hover:text-[#D61F1F] transition-all"
                >
                  <span>{service}</span>
                  <span
                    className="text-[10px] text-[#55534E] tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    0{idx + 1}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <motion.div variants={fadeUp} custom={0.32} className="pt-2">
            <a
              href="#materials"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#111111] hover:text-[#D61F1F] transition-colors group"
            >
              <span>MATERIAL STUDY</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
