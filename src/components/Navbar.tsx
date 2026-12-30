import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Layers,
  Menu,
  ShoppingBag,
  X,
} from 'lucide-react';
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
  const [portalsOpen, setPortalsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setPortalsOpen(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const handleNavCategory = (cat: CategoryKey) => {
    onSelectCategory(cat, true);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0A]/80 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 h-20 flex items-center justify-between gap-6">
        {/* Left: Brand mark + vertical divider + clean uppercase nav links (matching reference) */}
        <div className="flex items-center gap-7">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 shrink-0 group"
          >
            {/* Minimal monochrome geometric emblem */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="text-white"
              aria-hidden="true"
            >
              <path
                d="M3 18V6L9 12L15 6L21 12V18"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
            </svg>
            <span className="font-display font-bold text-sm tracking-[0.22em] uppercase text-white">
              MCLAURIN <span className="font-normal text-white/55">CO</span>
            </span>
          </a>

          {/* Vertical hairline divider */}
          <span className="hidden lg:block h-5 w-px bg-white/15" />

          {/* Clean uppercase navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {PAGER_SLIDES.map((slide) => {
              const isActive = activeCategory === slide.id;
              return (
                <button
                  key={slide.id}
                  onClick={() => handleNavCategory(slide.id)}
                  className={`relative py-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white font-medium'
                      : 'text-white/50 hover:text-white/90'
                  }`}
                >
                  {slide.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-white transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}

            <a
              href="#guidance"
              className="py-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/50 hover:text-white/90 transition-colors"
            >
              Guidance
            </a>

            <a
              href="#socials"
              className="py-2 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/50 hover:text-white/90 transition-colors"
            >
              Socials
            </a>
          </nav>
        </div>

        {/* Right: Minimal Bag icon + rounded Portals dropdown (matching reference) */}
        <div className="flex items-center gap-5">
          <button
            onClick={onOpenCart}
            className="relative p-1.5 text-white/75 hover:text-white transition-colors cursor-pointer"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="w-[18px] h-[18px] stroke-[1.6]" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-white text-black font-mono-tech text-[9px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Portals / Quick Access Dropdown */}
          <div className="relative hidden sm:block" ref={dropdownRef}>
            <button
              onClick={() => setPortalsOpen((v) => !v)}
              className="flex items-center gap-2.5 px-4 py-2 rounded-lg border border-white/15 bg-white/[0.03] hover:border-white/35 hover:bg-white/[0.06] transition-all font-mono-tech text-[11px] uppercase tracking-[0.18em] text-white/90 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-white/75" />
              <span>Portals</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-white/60 transition-transform ${
                  portalsOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {portalsOpen && (
              <div className="absolute right-0 mt-2.5 w-56 rounded-lg bg-[#111111] border border-white/15 py-2 shadow-2xl">
                <a
                  href="https://www.instagram.com/emcee.mclaurin/"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setPortalsOpen(false)}
                  className="flex items-center justify-between px-4 py-2.5 text-xs text-white/80 hover:text-white hover:bg-white/[0.05] transition-colors"
                >
                  <span>@emcee.mclaurin</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white/45" />
                </a>
                <a
                  href="#guidance"
                  onClick={() => setPortalsOpen(false)}
                  className="block px-4 py-2.5 text-xs text-white/80 hover:text-white hover:bg-white/[0.05] transition-colors"
                >
                  Coaching & Guidance
                </a>
                <a
                  href="#socials"
                  onClick={() => setPortalsOpen(false)}
                  className="block px-4 py-2.5 text-xs text-white/80 hover:text-white hover:bg-white/[0.05] transition-colors"
                >
                  Lifting Socials RSVP
                </a>
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-1.5 text-white/80 hover:text-white cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10 px-6 py-7 space-y-5">
          <div className="flex flex-col space-y-3.5">
            {PAGER_SLIDES.map((slide) => (
              <button
                key={slide.id}
                onClick={() => handleNavCategory(slide.id)}
                className={`text-left font-mono-tech text-xs uppercase tracking-[0.18em] cursor-pointer ${
                  activeCategory === slide.id
                    ? 'text-white font-medium'
                    : 'text-white/50'
                }`}
              >
                {slide.label}
              </button>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10 flex items-center gap-6 font-mono-tech text-xs uppercase tracking-[0.16em] text-white/60">
            <a href="#guidance" onClick={() => setMobileOpen(false)}>
              Guidance
            </a>
            <a href="#socials" onClick={() => setMobileOpen(false)}>
              Socials
            </a>
            <a
              href="https://www.instagram.com/emcee.mclaurin/"
              target="_blank"
              rel="noreferrer"
              className="ml-auto text-white/80"
            >
              Instagram ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
