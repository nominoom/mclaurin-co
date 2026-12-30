import { useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  type CategoryKey,
  PAGER_SLIDES,
  type Product,
  PRODUCTS,
} from '../data/catalog';

interface CatalogSectionProps {
  activeCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey, scrollToShop?: boolean) => void;
  onAddToCart: (product: Product, size: string) => void;
}

export function CatalogSection({
  activeCategory,
  onSelectCategory,
  onAddToCart,
}: CatalogSectionProps) {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredProducts =
    activeCategory === 'shop-all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const getSize = (product: Product) =>
    selectedSizes[product.id] ?? product.sizes[0];

  const handleAdd = (product: Product) => {
    const size = getSize(product);
    onAddToCart(product, size);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="shop"
      className="py-24 lg:py-32 bg-[#0A0A0A] border-b border-white/[0.08]"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Clean Header + Minimal Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-white/10">
          <div>
            <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/40 mb-3">
              Collection
            </div>
            <h2 className="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-white">
              {activeCategory === 'shop-all'
                ? 'All Products'
                : PAGER_SLIDES.find((s) => s.id === activeCategory)?.label}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            {PAGER_SLIDES.map((slide) => {
              const isActive = activeCategory === slide.id;
              return (
                <button
                  key={slide.id}
                  onClick={() => onSelectCategory(slide.id, false)}
                  className={`pb-1.5 text-xs uppercase tracking-[0.14em] border-b transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white border-white font-medium'
                      : 'text-white/45 border-transparent hover:text-white/80'
                  }`}
                >
                  {slide.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 3-column luxury product grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14 pt-14">
          {filteredProducts.map((product) => {
            const isAdded = justAddedId === product.id;

            return (
              <article key={product.id} className="group flex flex-col">
                <div
                  onClick={() => setQuickView(product)}
                  className="relative aspect-[4/5] bg-[#131313] overflow-hidden cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover img-mono"
                  />

                  {/* Subtle Quick Add bar on hover */}
                  <div className="absolute inset-x-4 bottom-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex gap-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAdd(product);
                      }}
                      className="flex-1 py-3 bg-white text-black text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-white/90 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added
                        </>
                      ) : (
                        'Quick Add'
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setQuickView(product);
                      }}
                      className="px-4 py-3 bg-[#0A0A0A]/90 text-white text-[11px] uppercase tracking-[0.16em] border border-white/20 hover:border-white transition-colors cursor-pointer"
                    >
                      Details
                    </button>
                  </div>
                </div>

                {/* Minimal Product Meta */}
                <div className="pt-4 flex items-baseline justify-between gap-4">
                  <div>
                    <h3
                      onClick={() => setQuickView(product)}
                      className="text-[15px] font-medium text-white hover:text-white/80 cursor-pointer"
                    >
                      {product.name}
                    </h3>
                    <div className="mt-1 text-xs text-white/45 capitalize">
                      {product.category}
                    </div>
                  </div>
                  <span className="text-sm text-white/90 font-medium shrink-0">
                    ${product.price}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Clean Quick View Modal */}
      {quickView && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setQuickView(null)}
        >
          <div
            className="bg-[#0F0F0F] border border-white/15 max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/4.5] md:aspect-auto bg-[#161616]">
              <img
                src={quickView.image}
                alt={quickView.name}
                className="w-full h-full object-cover img-mono"
              />
            </div>
            <div className="p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45">
                    {quickView.sku}
                  </span>
                  <button
                    onClick={() => setQuickView(null)}
                    className="p-1 text-white/55 hover:text-white cursor-pointer"
                    aria-label="Close"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <h3 className="mt-4 font-display font-semibold text-2xl text-white">
                  {quickView.name}
                </h3>
                <div className="mt-1 text-base text-white/80">
                  ${quickView.price} USD
                </div>
                <p className="mt-4 text-sm text-white/60 leading-relaxed">
                  {quickView.description}
                </p>

                <ul className="mt-6 pt-5 border-t border-white/10 space-y-2 text-xs text-white/75">
                  {quickView.specs.map((spec) => (
                    <li key={spec}>— {spec}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {quickView.sizes.map((size) => {
                    const active = getSize(quickView) === size;
                    return (
                      <button
                        key={size}
                        onClick={() =>
                          setSelectedSizes((prev) => ({
                            ...prev,
                            [quickView.id]: size,
                          }))
                        }
                        className={`px-3.5 py-1.5 text-xs border transition-colors cursor-pointer ${
                          active
                            ? 'bg-white text-black border-white font-medium'
                            : 'border-white/20 text-white/70 hover:border-white'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => {
                    handleAdd(quickView);
                    setQuickView(null);
                  }}
                  className="w-full py-3.5 bg-white text-black text-xs uppercase tracking-[0.16em] font-medium hover:bg-white/90 transition-colors cursor-pointer"
                >
                  Add to Bag — ${quickView.price}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
