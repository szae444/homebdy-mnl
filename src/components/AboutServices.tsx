import { ArrowRight } from 'lucide-react';

const UPHOLSTERY_SERVICES = [
  'Gamuza Microfiber',
  'Pebbled Leather',
  'Deep-Pile Velvet',
  'Wide-Wale Corduroy',
  'Suede & Bouclé',
  'Custom Sizing',
];

export function AboutServices() {
  return (
    <section id="about" className="bg-[#E8E6E1] border-b grid-rule">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">
        {/* Left Column (4 cols): 02 — ABOUT */}
        <div className="lg:col-span-4 px-6 md:px-10 py-12 lg:py-16 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            <div
              className="text-[11px] uppercase tracking-[0.18em] text-[#55534E]"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              02 — ABOUT
            </div>

            <h2
              className="text-4xl sm:text-5xl lg:text-[3.25rem] leading-[0.92] uppercase tracking-[-0.01em] text-[#111111]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              MORE THAN
              <br />
              SEATING
            </h2>

            <p className="text-sm leading-relaxed text-[#55534E] max-w-[38ch]">
              Homebdy Manila crafts sculptural sofas, tables, lamps, and chairs
              upholstered to order for contemporary Philippine residences and
              creative spaces.
            </p>

            <p className="text-sm leading-relaxed text-[#55534E] max-w-[38ch]">
              Rooted in architectural permanence—from Michel Ducaroy&apos;s
              iconic 1973 all-foam Togo silhouette to modular cloud systems—each
              piece is tailored to your room proportions and tactile palette.
            </p>
          </div>

          <div className="pt-2">
            <a
              href="#collection"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#111111] hover:text-[#D61F1F] transition-colors group"
            >
              <span>EXPLORE DROP 01</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Center Column (5 cols): Monochrome High-Contrast Architectural Photo */}
        <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l grid-rule px-6 md:px-10 py-12 lg:py-16 flex flex-col justify-between gap-4">
          <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] overflow-hidden bg-[#141414] border grid-rule">
            <img
              src="./images/barcelona-hero.jpg"
              alt="Barcelona architectural sofa with polished steel frame and hand-welted leather squares"
              className="w-full h-full object-cover grayscale contrast-125 hover:scale-[1.02] transition-transform duration-700"
            />
          </div>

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
        <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l grid-rule px-6 md:px-10 py-12 lg:py-16 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            <h3
              className="text-3xl sm:text-4xl leading-[0.94] uppercase tracking-[-0.01em] text-[#111111]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              UPHOLSTERY
              <br />
              &amp; CRAFT
            </h3>

            <ul className="divide-y divide-[#111111]/16 border-y grid-rule">
              {UPHOLSTERY_SERVICES.map((service, idx) => (
                <li
                  key={service}
                  className="py-3 flex items-center justify-between gap-3 text-xs uppercase tracking-[0.12em] font-medium text-[#111111]"
                >
                  <span>{service}</span>
                  <span
                    className="text-[10px] text-[#55534E] tabular-nums"
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    0{idx + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2">
            <a
              href="#materials"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-[#111111] hover:text-[#D61F1F] transition-colors group"
            >
              <span>MATERIAL STUDY</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
