import { ArrowUpRight } from 'lucide-react';
import { type CategoryKey, PAGER_SLIDES } from '../data/catalog';

interface EditorialBentoProps {
  onSelectCategory: (cat: CategoryKey, scrollToShop?: boolean) => void;
}

export function EditorialBento({ onSelectCategory }: EditorialBentoProps) {
  return (
    <section className="py-20 lg:py-28 bg-[#080808] border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/45 mb-3">
              001 // Four Pillars of McLaurin Co.
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
              Built for the platform.
            </h2>
          </div>
          <p className="text-sm text-white/55 max-w-md leading-relaxed">
            A monochrome discipline across hardware, heavyweight apparel, and tactile lifting accessories — click any editorial plate to jump straight into its collection.
          </p>
        </div>

        {/* 2x2 Rounded Moody Editorial Grid (Direct homage to Image 1) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {PAGER_SLIDES.map((slide) => (
            <button
              key={slide.id}
              onClick={() => onSelectCategory(slide.id, true)}
              className="group relative text-left rounded-2xl overflow-hidden bg-[#121212] border border-white/10 hover:border-white/35 transition-all aspect-[4/4.3] sm:aspect-[16/12] cursor-pointer"
            >
              <img
                src={slide.image}
                alt={slide.imageAlt}
                className="absolute inset-0 w-full h-full object-cover img-mono opacity-80 group-hover:opacity-95"
              />
              {/* Moody gradient overlay matching Image 1 */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30" />

              {/* Content overlay */}
              <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between">
                {/* Top row */}
                <div className="flex items-start justify-between">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/70 bg-black/50 backdrop-blur-sm border border-white/15 px-3 py-1 rounded-full">
                    {slide.index} · {slide.tag}
                  </span>
                  <span className="w-10 h-10 rounded-full border border-white/25 bg-black/40 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Middle / Bottom editorial copy */}
                <div>
                  <h3 className="font-display font-bold text-3xl sm:text-4xl uppercase tracking-tight text-white">
                    {slide.label}
                  </h3>
                  <ul className="mt-3 space-y-1">
                    {slide.highlights.map((h) => (
                      <li
                        key={h}
                        className="font-mono-tech text-[11px] tracking-[0.08em] text-white/75 flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-white/60" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 pt-4 border-t border-white/15 text-xs sm:text-sm text-white/65 max-w-md">
                    {slide.subline}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
