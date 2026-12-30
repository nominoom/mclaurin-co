import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { type CategoryKey, PAGER_SLIDES, type Product } from './data/catalog';
import { Navbar } from './components/Navbar';
import { HeroPager } from './components/HeroPager';
import { EditorialBento } from './components/EditorialBento';
import { CatalogSection } from './components/CatalogSection';
import { GuidanceSection } from './components/GuidanceSection';
import { SocialsSection } from './components/SocialsSection';
import { CartDrawer, type CartItem } from './components/CartDrawer';

export function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('equipment');
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSelectCategory = (cat: CategoryKey, scrollToShop = false) => {
    setActiveCategory(cat);
    if (scrollToShop) {
      const el = document.getElementById('shop');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleAddToCart = (product: Product, size: string) => {
    setCartItems((prev) => {
      const existing = prev.find(
        (i) => i.product.id === product.id && i.size === size
      );
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) =>
          i.product.id === productId && i.size === size
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemove = (productId: string, size: string) => {
    setCartItems((prev) =>
      prev.filter((i) => !(i.product.id === productId && i.size === size))
    );
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F3]">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={handleSelectCategory}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroPager
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* Running Monochrome Ticker */}
        <div className="border-b border-white/10 bg-white text-black py-3 overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-between gap-4 font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-semibold">
            <span>MCLAURIN CO. // SERIES 01</span>
            <span className="hidden md:inline">•</span>
            <span>EQUIPMENT · LIFESTYLE · ACCESSORIES · SHOP ALL</span>
            <span className="hidden md:inline">•</span>
            <span>GUIDANCE & LIFTING SOCIALS</span>
          </div>
        </div>

        <EditorialBento onSelectCategory={handleSelectCategory} />

        <CatalogSection
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          onAddToCart={handleAddToCart}
        />

        <GuidanceSection />

        <SocialsSection />
      </main>

      {/* Architectural Monochrome Footer */}
      <footer className="bg-[#050505] pt-20 pb-12">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            <div className="md:col-span-5 space-y-5">
              <div className="font-display font-bold text-5xl sm:text-6xl tracking-tight text-white">
                mclaurin<span className="text-white/35">.</span>
              </div>
              <p className="text-sm text-white/55 max-w-sm leading-relaxed">
                Weightlifting hardware, monochrome athletic lifestyle, training guidance, and community socials built by Emcee McLaurin.
              </p>
              <a
                href="https://www.instagram.com/emcee.mclaurin/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-white/80 hover:text-white"
              >
                <span>@emcee.mclaurin</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="md:col-span-3 space-y-3">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/40">
                Shop Pager
              </div>
              <ul className="space-y-2.5">
                {PAGER_SLIDES.map((s) => (
                  <li key={s.id}>
                    <button
                      onClick={() => handleSelectCategory(s.id, true)}
                      className="font-mono-tech text-xs uppercase tracking-[0.14em] text-white/70 hover:text-white transition-colors cursor-pointer"
                    >
                      {s.index} — {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/40">
                Drop Dispatch & Social Invites
              </div>
              <p className="text-xs text-white/55 leading-relaxed">
                Early access to small-batch equipment runs and Saturday lifting social locations.
              </p>
              {subscribed ? (
                <div className="px-4 py-3 border border-white/25 bg-white/[0.04] font-mono-tech text-xs uppercase tracking-[0.16em] text-white">
                  You&apos;re on the dispatch list.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.trim()) setSubscribed(true);
                  }}
                  className="flex"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="flex-1 px-3.5 py-2.5 bg-[#111111] border border-white/15 text-xs text-white focus:outline-none focus:border-white"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-white text-black font-mono-tech text-[11px] uppercase tracking-[0.18em] font-semibold hover:bg-white/90 transition-colors cursor-pointer"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40">
            <span>2026 · MCLAURIN CO.</span>
            <span>ALL RIGHTS RESERVED</span>
          </div>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemove}
        onClear={() => setCartItems([])}
      />
    </div>
  );
}

export default App;
