import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Heart, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD_INR, useStore } from '../context/StoreContext';
import { formatInr, getProductById, PRODUCTS } from '../data/products';
import { EditorialProductTile } from '../components/EditorialProductTile';
import { Reveal } from '../components/Reveal';

export const CartPage: React.FC = () => {
  const {
    cart,
    cartCount,
    cartSubtotalInr,
    giftNote,
    setGiftNote,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();
  const navigate = useNavigate();

  const estimatedShipping =
    cart.length === 0
      ? 0
      : cartSubtotalInr >= FREE_SHIPPING_THRESHOLD_INR
        ? 0
        : 150;
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD_INR - cartSubtotalInr
  );
  const includedGst = Math.round(cartSubtotalInr - cartSubtotalInr / 1.05);

  const suggested = PRODUCTS.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#171513] pb-28 pt-32 text-[#E8DFD1] sm:pt-40">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="border-b border-[#E8DFD1]/10 pb-10">
            <p className="label-kicker text-[10px] text-[#C0A27E]">
              Your Selection
            </p>
            <h1 className="font-editorial mt-4 text-5xl font-light text-[#E8DFD1] sm:text-6xl">
              Shopping Bag{' '}
              <span className="text-3xl text-[#E8DFD1]/45 tabular-nums">
                ({cartCount})
              </span>
            </h1>
          </div>
        </Reveal>

        {cart.length === 0 ? (
          <div className="py-16">
            <div className="flex flex-col items-start border border-[#E8DFD1]/10 bg-[#1B1815] p-10 sm:p-14">
              <ShoppingBag
                className="h-7 w-7 text-[#C0A27E]/70"
                strokeWidth={1.15}
              />
              <h2 className="font-editorial mt-5 text-3xl font-light text-[#E8DFD1] sm:text-4xl">
                Your shopping bag is currently empty.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#E8DFD1]/60">
                Begin with a single-origin harvest roasted in cast iron, or
                explore our curated Ritual Trio.
              </p>
              <Link
                to="/shop"
                className="mt-8 inline-flex items-center gap-3 bg-[#E8DFD1] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
              >
                Explore the Collection
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </Link>
            </div>

            <div className="mt-20">
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Roaster’s Starting Points
              </p>
              <div className="mt-8 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
                {suggested.map((p) => (
                  <EditorialProductTile key={p.id} product={p} layout="portrait" />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid gap-14 lg:grid-cols-12">
            {/* Left: Bag Line Items */}
            <div className="lg:col-span-8">
              {/* Shipping threshold banner */}
              <div className="mb-8 border border-[#E8DFD1]/10 bg-[#1B1815] px-6 py-4">
                <p className="text-xs text-[#E8DFD1]/75">
                  {remainingForFreeShipping === 0 ? (
                    <span className="text-[#C0A27E]">
                      Complimentary insured pan-India courier is applied to your
                      bag.
                    </span>
                  ) : (
                    <>
                      Add{' '}
                      <span className="text-[#C0A27E] tabular-nums">
                        {formatInr(remainingForFreeShipping)}
                      </span>{' '}
                      more for complimentary insured courier delivery.
                    </>
                  )}
                </p>
                <div className="mt-3 h-[2px] w-full bg-[#E8DFD1]/10">
                  <div
                    className="h-full bg-[#C0A27E] transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        (cartSubtotalInr / FREE_SHIPPING_THRESHOLD_INR) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              <div className="divide-y divide-[#E8DFD1]/10 border-y border-[#E8DFD1]/10">
                {cart.map((item) => {
                  const fullProd = getProductById(item.productId);
                  const saved = fullProd ? isWishlisted(fullProd.id) : false;

                  return (
                    <div
                      key={item.key}
                      className="flex flex-col gap-6 py-7 sm:flex-row sm:items-center"
                    >
                      <Link
                        to={`/product/${item.slug}`}
                        className="sable-media-frame h-36 w-28 shrink-0"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between gap-4">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="label-kicker text-[9px] text-[#C0A27E]">
                              {item.origin}
                            </p>
                            <Link
                              to={`/product/${item.slug}`}
                              className="font-editorial mt-1 block text-2xl text-[#E8DFD1] transition-colors hover:text-[#C0A27E]"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-1 text-xs text-[#E8DFD1]/55">
                              {item.sizeLabel} · {item.grind}
                            </p>
                          </div>

                          <p className="font-editorial text-2xl tabular-nums text-[#E8DFD1]">
                            {formatInr(item.unitPriceInr * item.quantity)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="inline-flex items-center border border-[#E8DFD1]/16">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.key, item.quantity - 1)
                              }
                              aria-label={`Decrease quantity for ${item.name}`}
                              className="flex h-9 w-9 items-center justify-center text-[#E8DFD1]/70 transition-colors hover:bg-[#E8DFD1]/5 hover:text-[#E8DFD1]"
                            >
                              <Minus className="h-3.5 w-3.5" strokeWidth={1.4} />
                            </button>
                            <span className="w-10 text-center text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(item.key, item.quantity + 1)
                              }
                              aria-label={`Increase quantity for ${item.name}`}
                              className="flex h-9 w-9 items-center justify-center text-[#E8DFD1]/70 transition-colors hover:bg-[#E8DFD1]/5 hover:text-[#E8DFD1]"
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={1.4} />
                            </button>
                          </div>

                          <div className="flex items-center gap-6">
                            {fullProd && !saved && (
                              <button
                                type="button"
                                onClick={() => {
                                  toggleWishlist(fullProd);
                                  removeFromCart(item.key);
                                }}
                                className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#E8DFD1]/55 transition-colors hover:text-[#C0A27E]"
                              >
                                <Heart className="h-3.5 w-3.5" strokeWidth={1.3} />
                                Save for Later
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#E8DFD1]/45 transition-colors hover:text-[#E8DFD1]"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.3} />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Persisted Gift Enclosure Note */}
              <div className="mt-8">
                <label
                  htmlFor="cart-gift-note"
                  className="label-kicker block text-[10px] text-[#C0A27E]"
                >
                  Cotton-Stock Enclosure Note (Complimentary)
                </label>
                <textarea
                  id="cart-gift-note"
                  rows={2}
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  maxLength={180}
                  placeholder="Optional personal note printed on textured ivory card stock..."
                  className="mt-3 w-full border border-[#E8DFD1]/15 bg-[#1B1815] px-4 py-3 text-xs text-[#E8DFD1] placeholder:text-[#E8DFD1]/30 focus:border-[#C0A27E] focus:outline-none"
                />
              </div>
            </div>

            {/* Right: Order Summary */}
            <aside className="lg:col-span-4">
              <div className="border border-[#E8DFD1]/10 bg-[#1B1815] p-8 lg:sticky lg:top-28">
                <p className="label-kicker text-[10px] text-[#C0A27E]">
                  Order Summary
                </p>

                <dl className="mt-6 space-y-4 border-b border-[#E8DFD1]/10 pb-6 text-sm">
                  <div className="flex justify-between text-[#E8DFD1]/75">
                    <dt>Subtotal</dt>
                    <dd className="tabular-nums">{formatInr(cartSubtotalInr)}</dd>
                  </div>
                  <div className="flex justify-between text-[#E8DFD1]/75">
                    <dt>Standard Courier</dt>
                    <dd className="tabular-nums">
                      {estimatedShipping === 0 ? (
                        <span className="text-[#C0A27E]">Complimentary</span>
                      ) : (
                        formatInr(estimatedShipping)
                      )}
                    </dd>
                  </div>
                  <div className="flex justify-between text-xs text-[#E8DFD1]/45">
                    <dt>Included GST (5%)</dt>
                    <dd className="tabular-nums">{formatInr(includedGst)}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex items-baseline justify-between">
                  <span className="label-kicker text-[10px] text-[#E8DFD1]/60">
                    Estimated Total
                  </span>
                  <span className="font-editorial text-3xl tabular-nums text-[#E8DFD1]">
                    {formatInr(cartSubtotalInr + estimatedShipping)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="mt-8 flex w-full items-center justify-center gap-3 bg-[#E8DFD1] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>

                <Link
                  to="/shop"
                  className="mt-4 block text-center text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1]/55 transition-colors hover:text-[#C0A27E]"
                >
                  Continue Exploring
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
