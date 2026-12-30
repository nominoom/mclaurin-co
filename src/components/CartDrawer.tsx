import { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { type Product } from '../data/catalog';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemove: (productId: string, size: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const freeShippingThreshold = 150;
  const remaining = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckout = () => {
    setCheckedOut(true);
    window.setTimeout(() => {
      onClear();
    }, 400);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md bg-[#0B0B0B] border-l border-white/15 h-full flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-4 h-4 text-white" />
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-white">
              Your Bag ({items.reduce((s, i) => s + i.quantity, 0)})
            </span>
          </div>
          <button
            onClick={() => {
              setCheckedOut(false);
              onClose();
            }}
            className="p-1.5 border border-white/15 text-white/70 hover:text-white cursor-pointer"
            aria-label="Close bag"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Shipping meter */}
        <div className="px-6 py-3 bg-[#111111] border-b border-white/10">
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-white/70">
            {remaining === 0
              ? 'Complimentary Express Shipping Unlocked'
              : `Add $${remaining} more for free express shipping`}
          </div>
          <div className="mt-2 h-1 bg-white/10 overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-300"
              style={{
                width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%`,
              }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {checkedOut ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-14 h-14 bg-white text-black flex items-center justify-center">
                <Check className="w-7 h-7" />
              </div>
              <h3 className="font-display font-bold text-2xl text-white">
                Order Reserved
              </h3>
              <p className="text-sm text-white/60 max-w-xs">
                Concept checkout confirmed. Your McLaurin Co. archive pieces are queued for dispatch.
              </p>
              <button
                onClick={() => {
                  setCheckedOut(false);
                  onClose();
                }}
                className="px-6 py-3 bg-white text-black font-mono-tech text-xs uppercase tracking-[0.18em] font-semibold cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 text-white/50">
              <ShoppingBag className="w-8 h-8 opacity-40" />
              <div className="font-mono-tech text-xs uppercase tracking-[0.18em]">
                Your bag is empty
              </div>
              <p className="text-xs max-w-xs">
                Explore Equipment, Lifestyle, and Accessories to build your kit.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.product.id}-${item.size}`}
                className="flex gap-4 pb-5 border-b border-white/10"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-24 object-cover img-mono border border-white/10 shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-mono-tech text-[10px] text-white/45">
                        {item.product.sku} · SIZE {item.size}
                      </div>
                      <h4 className="font-display font-semibold text-sm text-white mt-0.5">
                        {item.product.name}
                      </h4>
                    </div>
                    <button
                      onClick={() => onRemove(item.product.id, item.size)}
                      className="text-white/40 hover:text-white cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <div className="inline-flex items-center border border-white/15">
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                        className="p-1.5 text-white/70 hover:text-white cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 font-mono-tech text-xs text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                        className="p-1.5 text-white/70 hover:text-white cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-mono-tech text-sm text-white">
                      ${item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {!checkedOut && items.length > 0 && (
          <div className="p-6 border-t border-white/10 space-y-4 bg-[#080808]">
            <div className="flex items-center justify-between font-mono-tech text-xs uppercase tracking-[0.16em]">
              <span className="text-white/60">Subtotal</span>
              <span className="text-base font-semibold text-white">
                ${subtotal} USD
              </span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full py-3.5 bg-white text-black font-mono-tech text-xs uppercase tracking-[0.2em] font-semibold hover:bg-white/90 transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
