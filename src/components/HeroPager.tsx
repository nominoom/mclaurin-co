import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { type CategoryKey, PAGER_SLIDES } from '../data/catalog';

interface HeroPagerProps {
  activeCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey, scrollToShop?: boolean) => void;
}

export function HeroPager({ activeCategory, onSelectCategory }: HeroPagerProps) {
  const current =
    PAGER_SLIDES.find((s) => s.id === activeCategory) ?? PAGER_SLIDES[0];

  return (
    <section
      id="top"
      className="relative pt-24 pb-16 lg:pt-28 lg:pb-24 bg-[#080808] bg-editorial-grid overflow-hidden border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Top micro-meta row (inspired by Image 2 top annotations) */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 bg-white" />
            <span>MCLAURIN CO. // {current.tag}</span>
          </div>
          <div className="hidden md:block">{current.metaLeft}</div>
          <div>{current.metaRight}</div>
        </div>

        {/* Main Asymmetric Modern Pop Layout (Image 2 geometry + Image 1 B&W palette) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-stretch pt-8 lg:pt-12">
          {/* Left Column: Oversized wordmark + vertical index numeral + pager */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/15 rounded-full font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/70 mb-6">
                <span>DROP {current.index}</span>
                <span className="text-white/30">•</span>
                <span>EST. BY @EMCEE.MCLAURIN</span>
              </div>

              <h1 className="font-display font-bold text-6xl sm:text-7xl xl:text-[5.5rem] leading-[0.9] tracking-[-0.04em] text-white">
                mclaurin<span className="text-white/35">.</span>
              </h1>

              <p className="mt-6 font-display text-2xl sm:text-3xl font-medium leading-tight tracking-tight text-white/95 max-w-md">
                {current.headline}
              </p>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-white/60 max-w-md">
                {current.subline}
              </p>

              {/* Highlight tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {current.highlights.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 bg-white/[0.04] border border-white/10 font-mono-tech text-[10px] uppercase tracking-[0.14em] text-white/75"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom-Left: Oversized vertical 001 counter + Interactive Category Pager */}
            <div className="flex items-end justify-between gap-6 pt-6 border-t border-white/10">
              {/* Oversized rotated numeral (signature element from Image 2) */}
              <div className="select-none leading-none">
                <span className="font-display font-bold text-6xl sm:text-7xl tracking-tighter text-white/90 writing-vertical-rl-flip block h-24 sm:h-28">
                  {current.index}
                </span>
              </div>

              {/* Interactive 4-Page Pager Controls */}
              <div className="flex-1 space-y-3">
                <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45">
                  <span>Category Pager</span>
                  <span>{current.index} / 004</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {PAGER_SLIDES.map((slide) => {
                    const active = slide.id === current.id;
                    return (
                      <button
                        key={slide.id}
                        onClick={() => onSelectCategory(slide.id, false)}
                        className={`group flex items-center justify-between px-3.5 py-2.5 border transition-all text-left cursor-pointer ${
                          active
                            ? 'bg-white text-black border-white'
                            : 'bg-[#111111] text-white/75 border-white/10 hover:border-white/40 hover:text-white'
                        }`}
                      >
                        <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] font-medium">
                          {slide.label}
                        </span>
                        <span
                          className={`font-mono-tech text-[10px] ${
                            active ? 'text-black/60' : 'text-white/35'
                          }`}
                        >
                          {slide.index}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Modern Pop Geometric Stage (Image 2 pop band in pure B&W) */}
          <div className="lg:col-span-7 relative min-h-[460px] sm:min-h-[560px] flex items-center justify-center">
            {/* Stark white pop-out architectural horizontal band (B&W reinterpretation of Image 2's red block) */}
            <div
              className="absolute left-0 right-6 sm:right-12 top-1/2 -translate-y-1/2 h-[54%] bg-[#F5F5F3] transition-all duration-500"
              aria-hidden="true"
            />

            {/* Vertical rotated caption on far right (Image 2 signature) */}
            <div className="hidden sm:flex absolute right-0 top-6 bottom-6 items-start justify-center pointer-events-none">
              <span className="writing-vertical font-mono-tech text-[10px] uppercase tracking-[0.26em] text-white/55">
                {current.verticalCaption}
              </span>
            </div>

            {/* Editorial Subject Frame */}
            <div className="relative z-10 w-[86%] sm:w-[76%] aspect-[4/5] max-h-[580px] bg-[#111111] border border-white/20 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden group">
              <img
                key={current.image}
                src={current.image}
                alt={current.imageAlt}
                className="w-full h-full object-cover img-mono"
              />

              {/* Subtle moody vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

              {/* Top-left floating mini card (like Image 2 exhibition card) */}
              <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md border border-white/15 px-3 py-2 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <div>
                  <div className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-white/50">
                    Active View
                  </div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-white">
                    {current.label} — {current.index}
                  </div>
                </div>
              </div>

              {/* Bottom bar inside image frame */}
              <div className="absolute bottom-0 inset-x-0 flex items-end justify-between p-4 sm:p-5">
                <div className="text-white">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/60">
                    McLaurin Co. Archive
                  </div>
                  <div className="font-display text-lg sm:text-xl font-semibold">
                    Explore {current.label}
                  </div>
                </div>

                {/* Square high-contrast arrow CTA button (Image 2 signature) */}
                <button
                  onClick={() => onSelectCategory(current.id, true)}
                  className="w-12 h-12 sm:w-14 sm:h-14 bg-white text-black hover:bg-black hover:text-white border border-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label={`Shop ${current.label}`}
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Secondary quick action badge bottom-left on the white pop band */}
            <a
              href="https://www.instagram.com/emcee.mclaurin/"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex absolute left-4 bottom-8 z-20 items-center gap-2 bg-black text-white px-4 py-2.5 border border-white/20 hover:bg-white hover:text-black transition-colors font-mono-tech text-[10px] uppercase tracking-[0.16em]"
            >
              <span>@emcee.mclaurin</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
