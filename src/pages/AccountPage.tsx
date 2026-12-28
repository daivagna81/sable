import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Package, RotateCcw, Trash2, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ALL_GRIND_OPTIONS, formatInr, getProductById } from '../data/products';
import { CustomerProfile, GrindOption } from '../types';
import { Reveal } from '../components/Reveal';

type AccountTab = 'wishlist' | 'orders' | 'profile';

export const AccountPage: React.FC = () => {
  const {
    wishlistIds,
    toggleWishlist,
    addToCart,
    orders,
    profile,
    updateProfile,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AccountTab>('wishlist');
  const [draft, setDraft] = useState<CustomerProfile>(profile);

  const wishlistedProducts = wishlistIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(draft);
  };

  return (
    <div className="min-h-screen bg-[#171513] pb-28 pt-32 text-[#E8DFD1] sm:pt-40">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="border-b border-[#E8DFD1]/10 pb-10">
            <p className="label-kicker text-[10px] text-[#C0A27E]">
              Client Dossier
            </p>
            <h1 className="font-editorial mt-4 text-5xl font-light text-[#E8DFD1] sm:text-6xl">
              {profile.fullName
                ? `Welcome, ${profile.fullName.split(' ')[0]}`
                : 'Account & Saved Rituals'}
            </h1>
          </div>
        </Reveal>

        {/* Tabs */}
        <div className="mt-9 flex flex-wrap gap-8 border-b border-[#E8DFD1]/10 pb-5">
          {[
            {
              id: 'wishlist' as const,
              label: `Saved Rituals (${wishlistedProducts.length})`,
              icon: Heart,
            },
            {
              id: 'orders' as const,
              label: `Order Archive (${orders.length})`,
              icon: Package,
            },
            {
              id: 'profile' as const,
              label: 'Profile & Grind Preferences',
              icon: User,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 pb-1 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? 'border-b border-[#C0A27E] text-[#C0A27E]'
                    : 'text-[#E8DFD1]/55 hover:text-[#E8DFD1]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={1.3} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: WISHLIST */}
        {activeTab === 'wishlist' && (
          <div className="mt-12">
            {wishlistedProducts.length === 0 ? (
              <div className="border border-[#E8DFD1]/10 bg-[#1B1815] p-12">
                <p className="font-editorial text-3xl font-light">
                  No saved offerings yet.
                </p>
                <p className="mt-2 max-w-md text-sm text-[#E8DFD1]/55">
                  Select the heart icon on any single-origin roast or stoneware
                  vessel to curate your personal tasting list.
                </p>
                <Link
                  to="/shop"
                  className="mt-7 inline-flex items-center gap-3 bg-[#E8DFD1] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
                >
                  Explore the Collection
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            ) : (
              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {wishlistedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col justify-between border border-[#E8DFD1]/10 bg-[#1B1815]/60 p-5"
                  >
                    <div>
                      <Link
                        to={`/product/${product.slug}`}
                        className="sable-media-frame block aspect-[3/4] w-full"
                      >
                        <img
                          src={product.image}
                          alt={product.imageAlt}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <p className="label-kicker mt-5 text-[9px] text-[#C0A27E]">
                        {product.origin}
                      </p>
                      <Link
                        to={`/product/${product.slug}`}
                        className="font-editorial mt-1 block text-2xl text-[#E8DFD1] hover:text-[#C0A27E]"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 text-xs text-[#E8DFD1]/55">
                        {product.tastingNotes.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E8DFD1]/10 pt-5">
                      <button
                        type="button"
                        onClick={() =>
                          addToCart(
                            product,
                            product.sizes[0].id,
                            product.supportsGrind
                              ? profile.defaultGrind
                              : 'Standard Edition',
                            1,
                            { openDrawer: true }
                          )
                        }
                        className="flex-1 bg-[#E8DFD1] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
                      >
                        Add · {formatInr(product.sizes[0].priceInr)}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product)}
                        aria-label={`Remove ${product.name} from saved items`}
                        className="flex h-9 w-9 items-center justify-center border border-[#E8DFD1]/15 text-[#E8DFD1]/55 hover:border-[#E8DFD1]/40 hover:text-[#E8DFD1]"
                      >
                        <Trash2 className="h-3.5 w-3.5" strokeWidth={1.3} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ORDERS */}
        {activeTab === 'orders' && (
          <div className="mt-12">
            {orders.length === 0 ? (
              <div className="border border-[#E8DFD1]/10 bg-[#1B1815] p-12">
                <p className="font-editorial text-3xl font-light">
                  No orders in your archive yet.
                </p>
                <p className="mt-2 max-w-md text-sm text-[#E8DFD1]/55">
                  Orders placed through the SABLE checkout flow appear here
                  automatically with full receipts and one-click reorder.
                </p>
                <Link
                  to="/shop"
                  className="mt-7 inline-flex items-center gap-3 bg-[#E8DFD1] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
                >
                  Browse Coffees
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                {orders.map((order) => (
                  <div
                    key={order.orderNumber}
                    className="border border-[#E8DFD1]/12 bg-[#1B1815] p-6 sm:p-8"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E8DFD1]/10 pb-5">
                      <div>
                        <p className="label-kicker text-[10px] text-[#C0A27E]">
                          {order.orderNumber} · {order.status}
                        </p>
                        <p className="mt-1.5 text-xs text-[#E8DFD1]/55">
                          Placed {order.placedAt} · {order.deliveryMethodLabel}
                        </p>
                      </div>
                      <div className="flex items-center gap-5">
                        <span className="font-editorial text-2xl tabular-nums text-[#E8DFD1]">
                          {formatInr(order.totalInr)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            order.items.forEach((item) => {
                              const prod = getProductById(item.productId);
                              if (prod) {
                                addToCart(
                                  prod,
                                  item.sizeId,
                                  item.grind,
                                  item.quantity,
                                  { openDrawer: true }
                                );
                              }
                            });
                          }}
                          className="inline-flex items-center gap-2 border border-[#C0A27E]/45 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#E8DFD1] transition-colors hover:border-[#C0A27E] hover:bg-[#C0A27E]/10"
                        >
                          <RotateCcw className="h-3 w-3" strokeWidth={1.3} />
                          Reorder
                        </button>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {order.items.map((item) => (
                        <div key={item.key} className="flex items-center gap-4">
                          <div className="sable-media-frame h-14 w-12 shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-editorial text-lg text-[#E8DFD1]">
                              {item.name} × {item.quantity}
                            </p>
                            <p className="text-[11px] text-[#E8DFD1]/50">
                              {item.sizeLabel} · {item.grind}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: PROFILE */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="mt-12 max-w-2xl border border-[#E8DFD1]/10 bg-[#1B1815] p-8 sm:p-10"
          >
            <p className="label-kicker text-[10px] text-[#C0A27E]">
              Saved Preferences (Stored Locally in Your Browser)
            </p>
            <p className="mt-2 text-xs text-[#E8DFD1]/55">
              These details automatically pre-fill your checkout address and set
              your default grind preference.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label
                  htmlFor="profile-name"
                  className="block text-xs text-[#E8DFD1]/65"
                >
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={draft.fullName}
                  onChange={(e) =>
                    setDraft({ ...draft, fullName: e.target.value })
                  }
                  placeholder="Your full name"
                  className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2 text-sm text-[#E8DFD1] focus:border-[#C0A27E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-email"
                  className="block text-xs text-[#E8DFD1]/65"
                >
                  Email
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={draft.email}
                  onChange={(e) =>
                    setDraft({ ...draft, email: e.target.value })
                  }
                  placeholder="you@example.in"
                  className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2 text-sm text-[#E8DFD1] focus:border-[#C0A27E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-phone"
                  className="block text-xs text-[#E8DFD1]/65"
                >
                  Phone
                </label>
                <input
                  id="profile-phone"
                  type="tel"
                  value={draft.phone}
                  onChange={(e) =>
                    setDraft({ ...draft, phone: e.target.value })
                  }
                  placeholder="+91 98450 00000"
                  className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2 text-sm text-[#E8DFD1] focus:border-[#C0A27E] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="profile-grind"
                  className="block text-xs text-[#E8DFD1]/65"
                >
                  Default Coffee Grind Preference
                </label>
                <select
                  id="profile-grind"
                  value={draft.defaultGrind}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      defaultGrind: e.target.value as GrindOption,
                    })
                  }
                  className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-[#1B1815] py-2 text-sm text-[#E8DFD1] focus:border-[#C0A27E] focus:outline-none"
                >
                  {ALL_GRIND_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="profile-line1"
                  className="block text-xs text-[#E8DFD1]/65"
                >
                  Street Address
                </label>
                <input
                  id="profile-line1"
                  type="text"
                  value={draft.address.line1}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      address: { ...draft.address, line1: e.target.value },
                    })
                  }
                  placeholder="House number, street"
                  className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2 text-sm text-[#E8DFD1] focus:border-[#C0A27E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-city"
                  className="block text-xs text-[#E8DFD1]/65"
                >
                  City
                </label>
                <input
                  id="profile-city"
                  type="text"
                  value={draft.address.city}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      address: { ...draft.address, city: e.target.value },
                    })
                  }
                  placeholder="Bengaluru"
                  className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2 text-sm text-[#E8DFD1] focus:border-[#C0A27E] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="profile-pin"
                  className="block text-xs text-[#E8DFD1]/65"
                >
                  PIN Code
                </label>
                <input
                  id="profile-pin"
                  type="text"
                  maxLength={6}
                  value={draft.address.pinCode}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      address: {
                        ...draft.address,
                        pinCode: e.target.value.replace(/\D/g, ''),
                      },
                    })
                  }
                  placeholder="560038"
                  className="mt-2 w-full border-b border-[#E8DFD1]/20 bg-transparent py-2 text-sm tabular-nums text-[#E8DFD1] focus:border-[#C0A27E] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-9 bg-[#E8DFD1] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
            >
              Save Preferences
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
