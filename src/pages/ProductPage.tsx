import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Check, Heart, Minus, Plus } from 'lucide-react';
import {
  formatInr,
  getProductBySlug,
  GROUND_GRIND_OPTIONS,
  PRODUCTS,
} from '../data/products';
import { useStore } from '../context/StoreContext';
import { GrindOption } from '../types';
import { RoastScale } from '../components/RoastScale';
import { EditorialProductTile } from '../components/EditorialProductTile';
import { Reveal } from '../components/Reveal';

export const ProductPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, isWishlisted, toggleWishlist } = useStore();

  const [selectedSizeId, setSelectedSizeId] = useState<string>('');
  const [beanFormat, setBeanFormat] = useState<'whole' | 'ground'>('whole');
  const [selectedGroundGrind, setSelectedGroundGrind] = useState<GrindOption>(
    'Pour Over / V60 (Medium)'
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIdx, setActiveImageIdx] = useState<0 | 1>(0);
  const [activeBrewIdx, setActiveBrewIdx] = useState<number>(0);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedSizeId(product.sizes[0].id);
    setBeanFormat('whole');
    setSelectedGroundGrind(
      product.roastRank >= 4 ? 'Espresso (Fine)' : 'Pour Over / V60 (Medium)'
    );
    setQuantity(1);
    setActiveImageIdx(0);
    setActiveBrewIdx(0);
    setAddedFeedback(false);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center bg-[#171513] px-6 pt-28 text-center text-[#E8DFD1]">
        <p className="label-kicker text-[10px] text-[#C0A27E]">Not Found</p>
        <h1 className="font-editorial mt-4 text-5xl font-light">
          This lot is no longer in archive.
        </h1>
        <Link
          to="/shop"
          className="mt-8 border border-[#C0A27E]/50 px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1] transition-colors hover:border-[#C0A27E] hover:bg-[#C0A27E]/10"
        >
          Return to Collection
        </Link>
      </div>
    );
  }

  const activeSize =
    product.sizes.find((s) => s.id === selectedSizeId) ?? product.sizes[0];
  const resolvedGrind: GrindOption | 'Standard Edition' = product.supportsGrind
    ? beanFormat === 'whole'
      ? 'Whole Bean'
      : selectedGroundGrind
    : 'Standard Edition';

  const wishlisted = isWishlisted(product.id);
  const images = [
    { src: product.image, alt: product.imageAlt, label: 'Studio Specimen' },
    ...(product.secondaryDetailImage
      ? [
          {
            src: product.secondaryDetailImage,
            alt: `${product.name} craft and origin atmosphere`,
            label: 'Roastery & Craft',
          },
        ]
      : []),
  ];

  const relatedProducts = product.relatedSlugs
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const activeRecipe = product.brewRecipes[activeBrewIdx] ?? product.brewRecipes[0];

  const handleAdd = () => {
    addToCart(product, activeSize.id, resolvedGrind, quantity, {
      openDrawer: true,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <div className="bg-[#171513] pb-28 pt-24 text-[#E8DFD1] sm:pt-28">
      {/* Breadcrumb Bar */}
      <div className="mx-auto max-w-[1440px] px-6 py-5 sm:px-10 lg:px-14">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1]/50">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#C0A27E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.3} />
            Collection
          </Link>
          <span>{product.lotCode}</span>
        </div>
      </div>

      {/* Main Split Editorial Showcase (Photography occupies ~58% viewport on desktop) */}
      <section className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Commanding Product Photography */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-24">
              <div className="sable-media-frame relative aspect-[3/4] w-full max-h-[82vh]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={images[activeImageIdx]?.src}
                    src={images[activeImageIdx]?.src}
                    alt={images[activeImageIdx]?.alt}
                    initial={{ opacity: 0.4, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {images.length > 1 && (
                <div className="mt-4 flex items-center gap-6">
                  {images.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIdx(i as 0 | 1)}
                      className={`flex items-center gap-3 pb-1 text-[10px] uppercase tracking-[0.22em] transition-colors ${
                        activeImageIdx === i
                          ? 'border-b border-[#C0A27E] text-[#C0A27E]'
                          : 'text-[#E8DFD1]/45 hover:text-[#E8DFD1]'
                      }`}
                    >
                      <span>0{i + 1}</span>
                      <span>{img.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Luxury Editorial Product Dossier & Selector */}
          <div className="lg:col-span-5 lg:py-4">
            <div className="flex items-center justify-between gap-4">
              <span className="label-kicker text-[10px] text-[#C0A27E]">
                {product.categoryLabel} · {product.harvestSeason}
              </span>
              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label={
                  wishlisted ? 'Remove from saved rituals' : 'Save to rituals'
                }
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#E8DFD1]/65 transition-colors hover:text-[#C0A27E]"
              >
                <Heart
                  className={`h-4 w-4 ${
                    wishlisted ? 'fill-[#C0A27E] text-[#C0A27E]' : ''
                  }`}
                  strokeWidth={1.3}
                />
                {wishlisted ? 'Saved' : 'Save'}
              </button>
            </div>

            <h1 className="font-editorial mt-4 text-5xl font-light leading-[1.03] text-[#E8DFD1] sm:text-6xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm text-[#E8DFD1]/60">{product.subtitle}</p>

            {/* Live Dynamic Price */}
            <div className="mt-7 flex items-baseline justify-between border-y border-[#E8DFD1]/10 py-5">
              <div>
                <p className="font-editorial text-4xl tabular-nums text-[#E8DFD1]">
                  {formatInr(activeSize.priceInr * quantity)}
                </p>
                <p className="mt-1 text-[11px] text-[#E8DFD1]/45">
                  Inclusive of all taxes · {activeSize.weightLabel}
                </p>
              </div>
              <RoastScale
                roastLevel={product.roastLevel}
                roastRank={product.roastRank}
              />
            </div>

            {/* Tasting Notes */}
            <div className="mt-6">
              <p className="label-kicker text-[10px] text-[#E8DFD1]/45">
                {product.isCoffee ? 'Tasting Notes' : 'Material Highlights'}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1.5">
                {product.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="font-editorial text-2xl italic text-[#C0A27E]"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <p className="mt-6 text-sm leading-[1.85] text-[#E8DFD1]/75">
              {product.description}
            </p>
            <p className="mt-3 text-xs italic leading-relaxed text-[#E8DFD1]/50">
              {product.editorialNote}
            </p>

            {/* VARIANT SELECTORS */}
            <div className="mt-9 space-y-7 border-t border-[#E8DFD1]/10 pt-8">
              {/* 1. Bag Size / Edition Selector */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="label-kicker text-[10px] text-[#E8DFD1]/55">
                    {product.isCoffee ? 'Select Bag Size' : 'Select Edition'}
                  </span>
                  {activeSize.servingsHint && (
                    <span className="text-[11px] text-[#E8DFD1]/45">
                      {activeSize.servingsHint}
                    </span>
                  )}
                </div>
                <div
                  className={`mt-3 grid gap-2.5 ${
                    product.sizes.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
                  }`}
                >
                  {product.sizes.map((size) => {
                    const active = size.id === activeSize.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setSelectedSizeId(size.id)}
                        className={`flex flex-col items-start border px-4 py-3 text-left transition-colors ${
                          active
                            ? 'border-[#C0A27E] bg-[#C0A27E]/12 text-[#E8DFD1]'
                            : 'border-[#E8DFD1]/14 text-[#E8DFD1]/65 hover:border-[#E8DFD1]/35'
                        }`}
                      >
                        <span className="text-xs font-medium tracking-wide">
                          {size.label}
                        </span>
                        <span className="mt-1 text-[11px] tabular-nums text-[#C0A27E]">
                          {formatInr(size.priceInr)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Whole Bean vs Ground + Grind Size */}
              {product.supportsGrind && (
                <div>
                  <span className="label-kicker block text-[10px] text-[#E8DFD1]/55">
                    Preparation &amp; Grind
                  </span>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setBeanFormat('whole')}
                      className={`border px-4 py-3 text-xs tracking-wide transition-colors ${
                        beanFormat === 'whole'
                          ? 'border-[#C0A27E] bg-[#C0A27E]/12 text-[#E8DFD1]'
                          : 'border-[#E8DFD1]/14 text-[#E8DFD1]/65 hover:border-[#E8DFD1]/35'
                      }`}
                    >
                      Whole Bean
                    </button>
                    <button
                      type="button"
                      onClick={() => setBeanFormat('ground')}
                      className={`border px-4 py-3 text-xs tracking-wide transition-colors ${
                        beanFormat === 'ground'
                          ? 'border-[#C0A27E] bg-[#C0A27E]/12 text-[#E8DFD1]'
                          : 'border-[#E8DFD1]/14 text-[#E8DFD1]/65 hover:border-[#E8DFD1]/35'
                      }`}
                    >
                      Precision Ground
                    </button>
                  </div>

                  <AnimatePresence>
                    {beanFormat === 'ground' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 text-[11px] text-[#E8DFD1]/50">
                          Ground to order minutes before dispatch on calibrated
                          flat steel burrs:
                        </p>
                        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                          {GROUND_GRIND_OPTIONS.map((grind) => {
                            const active = selectedGroundGrind === grind;
                            return (
                              <button
                                key={grind}
                                type="button"
                                onClick={() => setSelectedGroundGrind(grind)}
                                className={`border px-3.5 py-2.5 text-left text-xs transition-colors ${
                                  active
                                    ? 'border-[#C0A27E] bg-[#C0A27E]/12 text-[#E8DFD1]'
                                    : 'border-[#E8DFD1]/12 text-[#E8DFD1]/60 hover:border-[#E8DFD1]/30'
                                }`}
                              >
                                {grind}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* 3. Quantity & Add to Bag CTA */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <div className="inline-flex h-13 items-center justify-between border border-[#E8DFD1]/18 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-11 items-center justify-center text-[#E8DFD1]/70 transition-colors hover:bg-[#E8DFD1]/5 hover:text-[#E8DFD1]"
                  >
                    <Minus className="h-3.5 w-3.5" strokeWidth={1.4} />
                  </button>
                  <span className="text-sm tabular-nums text-[#E8DFD1]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-full w-11 items-center justify-center text-[#E8DFD1]/70 transition-colors hover:bg-[#E8DFD1]/5 hover:text-[#E8DFD1]"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.4} />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="sable-btn-primary flex h-13 flex-1 items-center justify-center gap-3 bg-[#E8DFD1] px-6 text-[11px] font-medium uppercase tracking-[0.22em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" strokeWidth={1.6} />
                      Added to Bag
                    </>
                  ) : (
                    <>
                      Add to Bag —{' '}
                      <span className="tabular-nums">
                        {formatInr(activeSize.priceInr * quantity)}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Origin & Technical Spec Sheet */}
            <dl className="mt-10 divide-y divide-[#E8DFD1]/10 border-y border-[#E8DFD1]/10 text-xs">
              {[
                { label: 'Origin', value: product.origin },
                { label: 'Estate / Studio', value: product.estate },
                {
                  label: product.isCoffee ? 'Elevation' : 'Kiln Firing',
                  value: product.altitude,
                },
                {
                  label: product.isCoffee ? 'Varietal' : 'Material',
                  value: product.varietal,
                },
                { label: 'Process', value: product.processingMethod },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-6 py-3.5"
                >
                  <dt className="label-kicker text-[9px] text-[#E8DFD1]/45">
                    {spec.label}
                  </dt>
                  <dd className="text-right text-[#E8DFD1]/85">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* SENSORY ARCHITECTURE & BREWING RECOMMENDATIONS */}
      <section className="mt-28 border-y border-[#E8DFD1]/10 bg-[#1B1714] py-24 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="grid gap-16 lg:grid-cols-12">
            {/* Sensory Profile */}
            <Reveal className="lg:col-span-4">
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Brewing Dossier
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-light text-[#E8DFD1]">
                Recommended Rituals
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#E8DFD1]/60">
                Calibrated at our Indiranagar tasting bar using remineralized
                100 ppm water. Adjust grind slightly finer if drawdown finishes
                early.
              </p>

              {product.sensory && (
                <div className="mt-10 space-y-5 border-t border-[#E8DFD1]/10 pt-8">
                  {[
                    { label: 'Acidity', value: product.sensory.acidity },
                    { label: 'Body & Texture', value: product.sensory.body },
                    { label: 'Sweetness', value: product.sensory.sweetness },
                    {
                      label: 'Roast Development',
                      value: product.sensory.roastIntensity,
                    },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="flex justify-between text-[10px] uppercase tracking-[0.2em] text-[#E8DFD1]/55">
                        <span>{s.label}</span>
                        <span className="tabular-nums text-[#C0A27E]">
                          {s.value} / 10
                        </span>
                      </div>
                      <div className="mt-2 h-[2px] w-full bg-[#E8DFD1]/12">
                        <div
                          className="h-full bg-[#C0A27E]"
                          style={{ width: `${s.value * 10}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Reveal>

            {/* Interactive Brewing Tabs */}
            <Reveal delay={0.1} className="lg:col-span-8 lg:pl-8">
              <div className="flex flex-wrap gap-7 border-b border-[#E8DFD1]/12 pb-3">
                {product.brewRecipes.map((recipe, idx) => (
                  <button
                    key={recipe.method}
                    type="button"
                    onClick={() => setActiveBrewIdx(idx)}
                    className={`relative pb-2 text-xs uppercase tracking-[0.22em] transition-colors ${
                      activeBrewIdx === idx
                        ? 'text-[#C0A27E]'
                        : 'text-[#E8DFD1]/45 hover:text-[#E8DFD1]'
                    }`}
                  >
                    {recipe.method}
                    {activeBrewIdx === idx && (
                      <motion.span
                        layoutId="brew-tab-indicator"
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C0A27E]"
                      />
                    )}
                  </button>
                ))}
              </div>

              {activeRecipe && (
                <div className="mt-8">
                  {/* Spec Grid */}
                  <div className="grid grid-cols-2 gap-6 border-b border-[#E8DFD1]/10 pb-8 sm:grid-cols-3 lg:grid-cols-6">
                    {[
                      { k: 'Dose', v: activeRecipe.dose },
                      { k: 'Water', v: activeRecipe.water },
                      { k: 'Ratio', v: activeRecipe.ratio },
                      { k: 'Temp', v: activeRecipe.temperature },
                      { k: 'Grind', v: activeRecipe.grind },
                      { k: 'Time', v: activeRecipe.totalTime },
                    ].map((param) => (
                      <div key={param.k}>
                        <p className="label-kicker text-[9px] text-[#E8DFD1]/45">
                          {param.k}
                        </p>
                        <p className="mt-2 text-sm text-[#E8DFD1] tabular-nums">
                          {param.v}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Step-by-step Pour Ritual */}
                  <ol className="mt-8 space-y-5">
                    {activeRecipe.ritualSteps.map((step, i) => (
                      <li key={i} className="flex gap-5">
                        <span className="font-editorial text-2xl text-[#C0A27E] tabular-nums">
                          0{i + 1}
                        </span>
                        <p className="pt-1 text-sm leading-relaxed text-[#E8DFD1]/75">
                          {step}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-6 pt-28 sm:px-10 lg:px-14">
          <Reveal>
            <div className="mb-12 flex items-end justify-between border-b border-[#E8DFD1]/10 pb-8">
              <div>
                <p className="label-kicker text-[10px] text-[#C0A27E]">
                  Complementary Offerings
                </p>
                <h2 className="font-editorial mt-3 text-4xl font-light text-[#E8DFD1]">
                  Pairs Well Alongside
                </h2>
              </div>
              <Link
                to="/shop"
                className="sable-link text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1]/65 hover:text-[#C0A27E]"
              >
                Full Archive
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel, idx) => (
              <Reveal key={rel.id} delay={idx * 0.08}>
                <EditorialProductTile product={rel} layout="portrait" />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
