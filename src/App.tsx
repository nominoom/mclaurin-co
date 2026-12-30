import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { type CategoryKey, PAGER_SLIDES, type Product } from './data/catalog';
import { Navbar } from './components/Navbar';
import { HeroPager } from './components/HeroPager';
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
    <div className="min-h-screen bg-[#0A0A0A] text-[#F7F7F5]">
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

        <CatalogSection
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
          onAddToCart={handleAddToCart}
        />

        <GuidanceSection />

        <SocialsSection />
      </main>

      {/* Clean Minimal Footer */}
      <footer className="bg-[#070707] py-20">
        <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <div className="font-display font-bold text-3xl tracking-tight text-white">
                mclaurin.
              </div>
              <p className="text-sm text-white/50 max-w-xs leading-relaxed">
                Weightlifting equipment, lifestyle essentials, training guidance, and lifting socials.
              </p>
              <a
                href="https://www.instagram.com/emcee.mclaurin/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-white/75 hover:text-white pt-1"
              >
                <span>@emcee.mclaurin</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="md:col-span-3 space-y-3">
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                Shop
              </div>
              <ul className="space-y-2.5">
                {PAGER_SLIDES.map((s) => (
                  <li key={s.id}>
                    <button
                      onClick={() => handleSelectCategory(s.id, true)}
                      className="text-sm text-white/65 hover:text-white transition-colors cursor-pointer"
                    >
                      {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-4">
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                Updates
              </div>
              <p className="text-sm text-white/50">
                Early access to restocks and lifting social announcements.
              </p>
              {subscribed ? (
                <div className="text-sm text-white">
                  Subscribed. We&apos;ll keep you posted.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.trim()) setSubscribed(true);
                  }}
                  className="flex border-b border-white/25 focus-within:border-white pb-2"
                >
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Email address"
                    className="flex-1 bg-transparent text-sm text-white placeholder:text-white/35 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="text-xs uppercase tracking-[0.16em] text-white/80 hover:text-white cursor-pointer pl-4"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/35">
            <span>© 2026 McLaurin Co.</span>
            <span>All rights reserved.</span>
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
