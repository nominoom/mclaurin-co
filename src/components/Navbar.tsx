import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { type CategoryKey, PAGER_SLIDES } from '../data/catalog';

interface NavbarProps {
  activeCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey, scrollToShop?: boolean) => void;
  cartCount: number;
  onOpenCart: () => void;
}

export function Navbar({
  activeCategory,
  onSelectCategory,
  cartCount,
  onOpenCart,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavCategory = (cat: CategoryKey) => {
    onSelectCategory(cat, true);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#080808]/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: +1 coordinate + wordmark (Image 2 editorial cue) */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-4 group"
        >
          <span className="font-mono-tech text-[11px] tracking-[0.2em] text-white/60 group-hover:text-white transition-colors">
            +1
          </span>
          <span className="h-3.5 w-px bg-white/20" />
          <span className="font-display font-bold text-lg tracking-tight text-white">
            mclaurin<span className="text-white/50">.</span>
          </span>
        </a>

        {/* Center: Client-requested Header Pager (Equipment / Lifestyle / Accessories / Shop All) */}
        <nav
          aria-label="Primary category pager"
          className="hidden lg:flex items-center gap-1 bg-white/[0.04] border border-white/10 rounded-full p-1"
        >
          {PAGER_SLIDES.map((slide) => {
            const isActive = activeCategory === slide.id;
            return (
              <button
                key={slide.id}
                onClick={() => handleNavCategory(slide.id)}
                className={`px-4 py-1.5 rounded-full font-mono-tech text-[11px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-black font-semibold'
                    : 'text-white/70 hover:text-white hover:bg-white/[0.06]'
                }`}
              >
                <span className="opacity-50 mr-1.5">{slide.index}</span>
                {slide.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Guidance, Socials, Bag, Menu */}
        <div className="flex items-center gap-5">
          <div className="hidden md:flex items-center gap-5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/65">
            <a href="#guidance" className="hover:text-white transition-colors">
              Guidance
            </a>
            <a href="#socials" className="hover:text-white transition-colors">
              Socials
            </a>
          </div>

          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-2 px-3.5 py-1.5 border border-white/20 hover:border-white bg-white/[0.03] hover:bg-white hover:text-black transition-all font-mono-tech text-[11px] uppercase tracking-[0.14em] cursor-pointer"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Bag</span>
            <span className="font-semibold">({cartCount})</span>
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 text-white/80 hover:text-white border border-white/15 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-b border-white/10 px-6 py-6 space-y-5">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
            Collections / Pager
          </div>
          <div className="grid grid-cols-2 gap-2">
            {PAGER_SLIDES.map((slide) => {
              const isActive = activeCategory === slide.id;
              return (
                <button
                  key={slide.id}
                  onClick={() => handleNavCategory(slide.id)}
                  className={`flex items-center justify-between px-3.5 py-3 border text-left font-mono-tech text-[11px] uppercase tracking-[0.14em] cursor-pointer ${
                    isActive
                      ? 'bg-white text-black border-white font-semibold'
                      : 'border-white/15 text-white/80 hover:border-white/40'
                  }`}
                >
                  <span>{slide.label}</span>
                  <span className="opacity-50">{slide.index}</span>
                </button>
              );
            })}
          </div>
          <div className="pt-3 border-t border-white/10 flex items-center gap-6 font-mono-tech text-xs uppercase tracking-[0.16em] text-white/75">
            <a
              href="#guidance"
              onClick={() => setMobileOpen(false)}
              className="hover:text-white"
            >
              Guidance
            </a>
            <a
              href="#socials"
              onClick={() => setMobileOpen(false)}
              className="hover:text-white"
            >
              Lifting Socials
            </a>
            <a
              href="https://www.instagram.com/emcee.mclaurin/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white ml-auto"
            >
              @emcee.mclaurin ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
