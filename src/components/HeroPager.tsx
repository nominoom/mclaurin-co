import { ArrowRight } from 'lucide-react';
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
      className="pt-28 pb-20 lg:pt-36 lg:pb-28 bg-[#0A0A0A] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Clean editorial typography & restrained pager */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/45">
                <span>{current.index}</span>
                <span className="w-6 h-px bg-white/25" />
                <span>{current.label}</span>
              </div>

              <h1 className="font-display font-semibold text-5xl sm:text-6xl xl:text-[4.25rem] leading-[1.02] tracking-[-0.03em] text-white">
                {current.headline}
              </h1>

              <p className="text-[15px] leading-relaxed text-white/55 max-w-md">
                {current.subline}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-6">
                <button
                  onClick={() => onSelectCategory(current.id, true)}
                  className="inline-flex items-center gap-3 px-7 py-3.5 bg-white text-black text-xs uppercase tracking-[0.16em] font-medium hover:bg-white/90 transition-colors cursor-pointer"
                >
                  <span>Shop {current.label}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#guidance"
                  className="text-xs uppercase tracking-[0.16em] text-white/60 hover:text-white transition-colors"
                >
                  Training Guidance
                </a>
              </div>
            </div>

            {/* Clean horizontal pager */}
            <div className="pt-8 border-t border-white/10">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {PAGER_SLIDES.map((slide) => {
                  const active = slide.id === current.id;
                  return (
                    <button
                      key={slide.id}
                      onClick={() => onSelectCategory(slide.id, false)}
                      className="text-left group cursor-pointer"
                    >
                      <div
                        className={`h-px mb-3 transition-colors ${
                          active
                            ? 'bg-white'
                            : 'bg-white/15 group-hover:bg-white/40'
                        }`}
                      />
                      <div
                        className={`font-mono-tech text-[10px] tracking-[0.16em] ${
                          active ? 'text-white/70' : 'text-white/30'
                        }`}
                      >
                        {slide.index}
                      </div>
                      <div
                        className={`mt-1 text-xs uppercase tracking-[0.12em] transition-colors ${
                          active
                            ? 'text-white font-medium'
                            : 'text-white/50 group-hover:text-white/80'
                        }`}
                      >
                        {slide.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Modern pop architectural contrast frame (Image 2 influence, kept clean) */}
          <div className="lg:col-span-7 relative flex items-center justify-center lg:justify-end">
            {/* Clean stark-white architectural backing plane */}
            <div
              className="hidden sm:block absolute left-6 right-10 top-1/2 -translate-y-1/2 h-[58%] bg-[#F7F7F5]"
              aria-hidden="true"
            />

            {/* Main photograph */}
            <div className="relative z-10 w-full sm:w-[78%] aspect-[4/4.8] max-h-[600px] bg-[#141414] overflow-hidden group">
              <img
                key={current.image}
                src={current.image}
                alt={current.imageAlt}
                className="w-full h-full object-cover img-mono"
              />
            </div>

            {/* Subtle vertical brand mark on far right */}
            <div className="hidden xl:flex pl-5 items-center self-stretch">
              <span className="writing-vertical font-mono-tech text-[10px] uppercase tracking-[0.26em] text-white/35">
                MCLAURIN CO. — {current.index}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
