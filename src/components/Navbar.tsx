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
    <header className="fixed top-0 inset-x-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
        {/* Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display font-bold text-xl tracking-[-0.03em] text-white"
        >
          mclaurin.
        </a>

        {/* Primary Category Pager: Equipment / Lifestyle / Accessories / Shop All */}
        <nav
          aria-label="Primary category navigation"
          className="hidden lg:flex items-center gap-9"
        >
          {PAGER_SLIDES.map((slide) => {
            const isActive = activeCategory === slide.id;
            return (
              <button
                key={slide.id}
                onClick={() => handleNavCategory(slide.id)}
                className={`relative py-1 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white font-medium'
                    : 'text-white/55 hover:text-white'
                }`}
              >
                {slide.label}
                <span
                  className={`absolute left-0 right-0 -bottom-1 h-px bg-white transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right: Guidance, Socials, Bag */}
        <div className="flex items-center gap-7">
          <div className="hidden md:flex items-center gap-7 text-xs uppercase tracking-[0.14em] text-white/55">
            <a href="#guidance" className="hover:text-white transition-colors">
              Guidance
            </a>
            <a href="#socials" className="hover:text-white transition-colors">
              Socials
            </a>
          </div>

          <button
            onClick={onOpenCart}
            className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-white/85 hover:text-white transition-colors cursor-pointer"
            aria-label="Open shopping bag"
          >
            <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
            <span>Bag ({cartCount})</span>
          </button>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-1.5 text-white/80 hover:text-white cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Minimal Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0A0A0A] border-b border-white/10 px-6 py-8 space-y-6">
          <div className="flex flex-col space-y-4">
            {PAGER_SLIDES.map((slide) => (
              <button
                key={slide.id}
                onClick={() => handleNavCategory(slide.id)}
                className={`text-left text-sm uppercase tracking-[0.16em] cursor-pointer ${
                  activeCategory === slide.id
                    ? 'text-white font-medium'
                    : 'text-white/55'
                }`}
              >
                {slide.label}
              </button>
            ))}
          </div>
          <div className="pt-5 border-t border-white/10 flex items-center gap-6 text-xs uppercase tracking-[0.16em] text-white/60">
            <a href="#guidance" onClick={() => setMobileOpen(false)}>
              Guidance
            </a>
            <a href="#socials" onClick={() => setMobileOpen(false)}>
              Socials
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
