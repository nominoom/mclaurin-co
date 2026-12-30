import { useState } from 'react';
import { Check, Plus, X } from 'lucide-react';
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
      className="py-20 lg:py-28 bg-[#0B0B0B] border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
        {/* Header + Synced Pager Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/45 mb-3">
              002 // Storefront Archive
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-white">
              {activeCategory === 'shop-all'
                ? 'Shop All Goods'
                : PAGER_SLIDES.find((s) => s.id === activeCategory)?.label}
            </h2>
          </div>

          {/* Filter Pager */}
          <div className="flex flex-wrap gap-2">
            {PAGER_SLIDES.map((slide) => {
              const isActive = activeCategory === slide.id;
              const count =
                slide.id === 'shop-all'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === slide.id).length;

              return (
                <button
                  key={slide.id}
                  onClick={() => onSelectCategory(slide.id, false)}
                  className={`px-4 py-2.5 border font-mono-tech text-[11px] uppercase tracking-[0.15em] transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-black border-white font-semibold'
                      : 'bg-transparent text-white/70 border-white/15 hover:border-white/45 hover:text-white'
                  }`}
                >
                  {slide.label}{' '}
                  <span className={isActive ? 'text-black/55' : 'text-white/35'}>
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-10">
          {filteredProducts.map((product) => {
            const currentSize = getSize(product);
            const isAdded = justAddedId === product.id;

            return (
              <article
                key={product.id}
                className="group bg-[#111111] border border-white/10 hover:border-white/30 transition-all flex flex-col"
              >
                {/* Image */}
                <div
                  onClick={() => setQuickView(product)}
                  className="relative aspect-[4/4.6] overflow-hidden bg-[#161616] cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover img-mono"
                  />
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="bg-black/80 backdrop-blur-sm border border-white/15 px-2.5 py-1 font-mono-tech text-[10px] tracking-[0.16em] text-white/80">
                      {product.sku}
                    </span>
                    {product.tag && (
                      <span className="bg-white text-black px-2.5 py-1 font-mono-tech text-[10px] font-semibold tracking-[0.16em]">
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-black/85 backdrop-blur-md border-t border-white/15 flex items-center justify-between">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/75">
                      Inspect Specs
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white">
                      Quick View +
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display font-semibold text-lg text-white leading-snug">
                        {product.name}
                      </h3>
                      <span className="font-mono-tech text-sm font-medium text-white shrink-0">
                        ${product.price}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-white/55 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Size selector + Add button */}
                  <div className="space-y-3 pt-4 border-t border-white/10">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {product.sizes.map((size) => {
                        const active = currentSize === size;
                        return (
                          <button
                            key={size}
                            onClick={() =>
                              setSelectedSizes((prev) => ({
                                ...prev,
                                [product.id]: size,
                              }))
                            }
                            className={`px-2.5 py-1 font-mono-tech text-[10px] border transition-colors cursor-pointer ${
                              active
                                ? 'bg-white text-black border-white font-semibold'
                                : 'border-white/15 text-white/65 hover:border-white/40 hover:text-white'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>

                    <button
                      onClick={() => handleAdd(product)}
                      className={`w-full py-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                        isAdded
                          ? 'bg-white text-black border-white font-semibold'
                          : 'bg-transparent text-white border-white/25 hover:bg-white hover:text-black hover:border-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          Added to Bag
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          Add to Bag — ${product.price}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Quick View Modal */}
      {quickView && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setQuickView(null)}
        >
          <div
            className="bg-[#0F0F0F] border border-white/20 max-w-3xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/4.5] md:aspect-auto bg-[#161616]">
              <img
                src={quickView.image}
                alt={quickView.name}
                className="w-full h-full object-cover img-mono"
              />
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/50">
                    {quickView.sku} · {quickView.category}
                  </span>
                  <button
                    onClick={() => setQuickView(null)}
                    className="p-1.5 text-white/60 hover:text-white border border-white/15 cursor-pointer"
                    aria-label="Close quick view"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="mt-4 font-display font-bold text-2xl text-white">
                  {quickView.name}
                </h3>
                <div className="mt-1 font-mono-tech text-lg text-white/90">
                  ${quickView.price} USD
                </div>
                <p className="mt-4 text-sm text-white/65 leading-relaxed">
                  {quickView.description}
                </p>

                <div className="mt-5 pt-4 border-t border-white/10 space-y-2">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/45">
                    Technical Specs
                  </div>
                  {quickView.specs.map((spec) => (
                    <div
                      key={spec}
                      className="text-xs text-white/80 flex items-center gap-2"
                    >
                      <span className="w-1 h-1 bg-white" />
                      {spec}
                    </div>
                  ))}
                </div>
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
                        className={`px-3 py-1.5 font-mono-tech text-xs border cursor-pointer ${
                          active
                            ? 'bg-white text-black border-white font-semibold'
                            : 'border-white/20 text-white/75 hover:border-white'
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
                  className="w-full py-3.5 bg-white text-black font-mono-tech text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white/90 transition-colors cursor-pointer"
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
