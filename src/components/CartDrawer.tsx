import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD_INR, useStore } from '../context/StoreContext';
import { formatInr } from '../data/products';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotalInr,
    giftNote,
    setGiftNote,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_INR - cartSubtotalInr
  );
  const shippingProgress = Math.min(
    100,
    Math.round((cartSubtotalInr / FREE_SHIPPING_THRESHOLD_INR) * 100)
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-[#0D0B0A]/75 backdrop-blur-[3px]"
            aria-hidden="true"
          />

          {/* Slide-over Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 right-0 top-0 z-50 flex w-full max-w-[460px] flex-col border-l border-[#E8DFD1]/10 bg-[#171513] text-[#E8DFD1]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E8DFD1]/10 px-7 py-6">
              <div>
                <p className="label-kicker text-[10px] text-[#C0A27E]">
                  Your Selection
                </p>
                <h2 className="font-editorial mt-1 text-2xl font-normal tracking-wide">
                  Shopping Bag{' '}
                  <span className="text-base text-[#E8DFD1]/50 tabular-nums">
                    ({cartCount})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center text-[#E8DFD1]/60 transition-colors hover:text-[#E8DFD1]"
              >
                <X className="h-5 w-5" strokeWidth={1.25} />
              </button>
            </div>

            {/* Complimentary Shipping Progress */}
            {cart.length > 0 && (
              <div className="border-b border-[#E8DFD1]/8 bg-[#1D1A17]/60 px-7 py-4">
                <p className="text-xs text-[#E8DFD1]/75">
                  {remainingForFreeShipping === 0 ? (
                    <span className="text-[#C0A27E]">
                      Complimentary insured courier unlocked for your order.
                    </span>
                  ) : (
                    <>
                      Add{' '}
                      <span className="text-[#C0A27E] tabular-nums">
                        {formatInr(remainingForFreeShipping)}
                      </span>{' '}
                      more for complimentary insured courier dispatch.
                    </>
                  )}
                </p>
                <div className="mt-2.5 h-[2px] w-full bg-[#E8DFD1]/10">
                  <motion.div
                    initial={false}
                    animate={{ width: `${shippingProgress}%` }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full bg-[#C0A27E]"
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-7 py-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <ShoppingBag
                    className="h-7 w-7 text-[#C0A27E]/60"
                    strokeWidth={1.1}
                  />
                  <p className="font-editorial mt-5 text-2xl text-[#E8DFD1]">
                    Your bag is currently quiet.
                  </p>
                  <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#E8DFD1]/55">
                    Explore small-batch single origins roasted weekly in
                    Bengaluru, or begin with The Ritual Trio.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/shop');
                    }}
                    className="mt-8 inline-flex items-center gap-3 border border-[#C0A27E]/45 px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#E8DFD1] transition-colors hover:border-[#C0A27E] hover:bg-[#C0A27E]/10"
                  >
                    Explore the Collection
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.3} />
                  </button>
                </div>
              ) : (
                <div className="space-y-7">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-5 border-b border-[#E8DFD1]/8 pb-6 last:border-b-0"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="sable-media-frame h-24 w-20 shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="font-editorial text-lg leading-tight text-[#E8DFD1] transition-colors hover:text-[#C0A27E]"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-1 text-[11px] text-[#E8DFD1]/55">
                              {item.sizeLabel} · {item.grind}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="p-1 text-[#E8DFD1]/35 transition-colors hover:text-[#E8DFD1]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.25} />
                          </button>
                        </div>

                        <div className="mt-4 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#E8DFD1]/15">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.key, item.quantity - 1)
                              }
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center text-[#E8DFD1]/70 transition-colors hover:bg-[#E8DFD1]/5 hover:text-[#E8DFD1]"
                            >
                              <Minus className="h-3 w-3" strokeWidth={1.4} />
                            </button>
                            <span className="w-8 text-center text-xs tabular-nums text-[#E8DFD1]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.key, item.quantity + 1)
                              }
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-7 w-7 items-center justify-center text-[#E8DFD1]/70 transition-colors hover:bg-[#E8DFD1]/5 hover:text-[#E8DFD1]"
                            >
                              <Plus className="h-3 w-3" strokeWidth={1.4} />
                            </button>
                          </div>
                          <p className="text-sm tabular-nums text-[#E8DFD1]">
                            {formatInr(item.unitPriceInr * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Optional Roastery Note */}
                  <div className="pt-2">
                    <label
                      htmlFor="drawer-gift-note"
                      className="label-kicker block text-[10px] text-[#E8DFD1]/50"
                    >
                      Handwritten Enclosure Note (Optional)
                    </label>
                    <input
                      id="drawer-gift-note"
                      type="text"
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Add a quiet message printed on cotton stock..."
                      maxLength={140}
                      className="mt-2 w-full border-b border-[#E8DFD1]/15 bg-transparent py-2 text-xs text-[#E8DFD1] placeholder:text-[#E8DFD1]/30 focus:border-[#C0A27E] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#E8DFD1]/10 bg-[#1A1714] px-7 py-6">
                <div className="flex items-baseline justify-between">
                  <span className="label-kicker text-[10px] text-[#E8DFD1]/60">
                    Estimated Subtotal
                  </span>
                  <span className="font-editorial text-2xl tabular-nums text-[#E8DFD1]">
                    {formatInr(cartSubtotalInr)}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-[#E8DFD1]/45">
                  Taxes included. Courier method selected at checkout.
                </p>

                <div className="mt-5 flex flex-col gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/checkout');
                    }}
                    className="flex w-full items-center justify-center gap-3 bg-[#E8DFD1] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </button>
                  <Link
                    to="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="w-full py-2 text-center text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1]/65 transition-colors hover:text-[#C0A27E]"
                  >
                    View Full Shopping Bag
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
