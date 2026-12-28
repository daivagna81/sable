import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus, RotateCcw } from 'lucide-react';
import { formatInr, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { BrewMethod, RoastLevel } from '../types';
import { RoastScale } from './RoastScale';
import { Reveal } from './Reveal';

const ROAST_FILTERS: ('All' | RoastLevel)[] = [
  'All',
  'Light',
  'Light-Medium',
  'Medium',
  'Medium-Dark',
  'Dark',
];

const BREW_FILTERS: ('All' | BrewMethod)[] = [
  'All',
  'Pour Over',
  'Espresso',
  'AeroPress',
  'French Press',
  'Cold Brew',
];

const ORIGIN_FILTERS = [
  'All',
  'Chikmagalur',
  'Biligirirangana',
  'Koraput',
  'Ethiopia',
  'Colombia',
] as const;

const NOTE_FILTERS = [
  'All',
  'Dark Cacao',
  'Bergamot',
  'Roasted Hazelnut',
  'Stone Fruit',
  'Smoked Cedar',
  'Wild Honey',
] as const;

const COFFEE_PRODUCTS = PRODUCTS.filter((p) => p.isCoffee);

export const CoffeeDiscovery: React.FC = () => {
  const { addToCart } = useStore();
  const [roast, setRoast] = useState<'All' | RoastLevel>('All');
  const [brew, setBrew] = useState<'All' | BrewMethod>('All');
  const [origin, setOrigin] = useState<(typeof ORIGIN_FILTERS)[number]>('All');
  const [note, setNote] = useState<(typeof NOTE_FILTERS)[number]>('All');

  const hasFilters =
    roast !== 'All' || brew !== 'All' || origin !== 'All' || note !== 'All';

  const matches = useMemo(() => {
    return COFFEE_PRODUCTS.filter((p) => {
      if (roast !== 'All' && p.roastLevel !== roast) return false;
      if (brew !== 'All' && !p.brewMethods.includes(brew)) return false;
      if (origin !== 'All' && p.originGroup !== origin) return false;
      if (note !== 'All' && !p.tastingNotes.includes(note)) return false;
      return true;
    });
  }, [roast, brew, origin, note]);

  const resetAll = () => {
    setRoast('All');
    setBrew('All');
    setOrigin('All');
    setNote('All');
  };

  const leadMatch = matches[0] ?? null;

  return (
    <section
      id="discovery"
      className="border-y border-[#E8DFD1]/10 bg-[#1B1714] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Clean Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Interactive Roast Finder
              </p>
              <h2 className="font-editorial mt-2.5 text-4xl font-light text-[#E8DFD1] sm:text-5xl">
                Find Your Coffee
              </h2>
            </div>

            <div className="flex items-center gap-5">
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#C0A27E] transition-colors hover:text-[#E8DFD1]"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.3} />
                  Reset
                </button>
              )}
              <span className="label-kicker text-[10px] text-[#E8DFD1]/50 tabular-nums">
                {matches.length} {matches.length === 1 ? 'Match' : 'Matches'}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Clean Structured Filter Bar (2x2 Grid on Desktop, Effortless to Read) */}
        <Reveal delay={0.08} className="mt-10 border border-[#E8DFD1]/10 bg-[#171513] p-6 sm:p-7">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Roast */}
            <div>
              <p className="label-kicker text-[10px] text-[#E8DFD1]/50">
                Roast Intensity
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ROAST_FILTERS.map((level) => {
                  const active = roast === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setRoast(level)}
                      className={`relative border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[#C0A27E] bg-[#C0A27E]/15 text-[#E8DFD1]'
                          : 'border-[#E8DFD1]/12 text-[#E8DFD1]/60 hover:border-[#E8DFD1]/35 hover:text-[#E8DFD1]'
                      }`}
                    >
                      {level}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Brew Method */}
            <div>
              <p className="label-kicker text-[10px] text-[#E8DFD1]/50">
                Brewing Method
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {BREW_FILTERS.map((method) => {
                  const active = brew === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setBrew(method)}
                      className={`border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[#C0A27E] bg-[#C0A27E]/15 text-[#E8DFD1]'
                          : 'border-[#E8DFD1]/12 text-[#E8DFD1]/60 hover:border-[#E8DFD1]/35 hover:text-[#E8DFD1]'
                      }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Origin */}
            <div>
              <p className="label-kicker text-[10px] text-[#E8DFD1]/50">
                Origin
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ORIGIN_FILTERS.map((item) => {
                  const active = origin === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setOrigin(item)}
                      className={`border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[#C0A27E] bg-[#C0A27E]/15 text-[#E8DFD1]'
                          : 'border-[#E8DFD1]/12 text-[#E8DFD1]/60 hover:border-[#E8DFD1]/35 hover:text-[#E8DFD1]'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tasting Notes */}
            <div>
              <p className="label-kicker text-[10px] text-[#E8DFD1]/50">
                Tasting Note
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {NOTE_FILTERS.map((tNote) => {
                  const active = note === tNote;
                  return (
                    <button
                      key={tNote}
                      type="button"
                      onClick={() => setNote(tNote)}
                      className={`border px-3 py-1.5 text-xs transition-colors ${
                        active
                          ? 'border-[#C0A27E] bg-[#C0A27E]/15 text-[#E8DFD1]'
                          : 'border-[#E8DFD1]/12 text-[#E8DFD1]/60 hover:border-[#E8DFD1]/35 hover:text-[#E8DFD1]'
                      }`}
                    >
                      {tNote}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Live Match Display */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            {matches.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col items-start justify-between gap-6 border border-[#E8DFD1]/10 bg-[#171513] p-10 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="label-kicker text-[10px] text-[#C0A27E]">
                    No Exact Match
                  </p>
                  <h3 className="font-editorial mt-2 text-3xl font-light text-[#E8DFD1]">
                    No single lot matches every selected filter.
                  </h3>
                  <p className="mt-2 text-sm text-[#E8DFD1]/60">
                    Clear one filter to explore closely paired roasts from our
                    winter collection.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetAll}
                  className="shrink-0 bg-[#E8DFD1] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={matches.map((m) => m.id).join(',')}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-8 lg:grid-cols-12"
              >
                {/* Lead Matched Coffee */}
                {leadMatch && (
                  <div className="grid gap-7 border border-[#E8DFD1]/10 bg-[#171513] p-6 sm:grid-cols-12 sm:p-8 lg:col-span-8">
                    <Link
                      to={`/product/${leadMatch.slug}`}
                      className="sable-media-frame aspect-[3/4] sm:col-span-5"
                    >
                      <img
                        src={leadMatch.image}
                        alt={leadMatch.imageAlt}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex flex-col justify-between sm:col-span-7">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="label-kicker text-[10px] text-[#C0A27E]">
                            Best Match
                          </span>
                          <RoastScale
                            roastLevel={leadMatch.roastLevel}
                            roastRank={leadMatch.roastRank}
                            compact
                          />
                        </div>

                        <Link
                          to={`/product/${leadMatch.slug}`}
                          className="mt-2.5 block"
                        >
                          <h3 className="font-editorial text-3xl font-light text-[#E8DFD1] transition-colors hover:text-[#C0A27E] sm:text-4xl">
                            {leadMatch.name}
                          </h3>
                        </Link>
                        <p className="label-kicker mt-1.5 text-[10px] text-[#E8DFD1]/50">
                          {leadMatch.origin}
                        </p>
                        <p className="mt-4 text-xs leading-relaxed text-[#E8DFD1]/68">
                          {leadMatch.description}
                        </p>

                        {leadMatch.sensory && (
                          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[#E8DFD1]/10 pt-5">
                            {[
                              { label: 'Acidity', val: leadMatch.sensory.acidity },
                              { label: 'Body', val: leadMatch.sensory.body },
                              { label: 'Sweetness', val: leadMatch.sensory.sweetness },
                              { label: 'Roast', val: leadMatch.sensory.roastIntensity },
                            ].map((metric) => (
                              <div key={metric.label}>
                                <div className="flex justify-between text-[10px] uppercase tracking-[0.18em] text-[#E8DFD1]/50">
                                  <span>{metric.label}</span>
                                  <span className="tabular-nums text-[#C0A27E]">
                                    {metric.val}/10
                                  </span>
                                </div>
                                <div className="mt-1.5 h-[2px] w-full bg-[#E8DFD1]/10">
                                  <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${metric.val * 10}%` }}
                                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                                    className="h-full bg-[#C0A27E]"
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E8DFD1]/10 pt-5">
                        <span className="font-editorial text-2xl tabular-nums text-[#E8DFD1]">
                          {formatInr(leadMatch.sizes[0].priceInr)}{' '}
                          <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#E8DFD1]/45">
                            / {leadMatch.sizes[0].label}
                          </span>
                        </span>
                        <div className="flex items-center gap-4">
                          <button
                            type="button"
                            onClick={() =>
                              addToCart(leadMatch, leadMatch.sizes[0].id, undefined, 1)
                            }
                            className="sable-btn-primary inline-flex items-center gap-2 bg-[#E8DFD1] px-5 py-2.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
                          >
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                            Add to Bag
                          </button>
                          <Link
                            to={`/product/${leadMatch.slug}`}
                            className="sable-link text-[10px] uppercase tracking-[0.2em] text-[#E8DFD1]/75 hover:text-[#C0A27E]"
                          >
                            Details
                            <ArrowRight className="h-3 w-3" strokeWidth={1.3} />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Other Matched Coffees Column */}
                <div className="flex flex-col gap-4 lg:col-span-4">
                  {matches.length > 1 ? (
                    matches.slice(1, 4).map((item) => (
                      <div
                        key={item.id}
                        className="group flex flex-1 items-center justify-between gap-4 border border-[#E8DFD1]/10 bg-[#171513] p-4 transition-colors hover:border-[#C0A27E]/40"
                      >
                        <Link
                          to={`/product/${item.slug}`}
                          className="flex min-w-0 items-center gap-4"
                        >
                          <div className="sable-media-frame h-20 w-16 shrink-0">
                            <img
                              src={item.image}
                              alt={item.imageAlt}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="label-kicker truncate text-[9px] text-[#C0A27E]">
                              {item.roastLevel} · {item.originGroup}
                            </p>
                            <h4 className="font-editorial mt-0.5 truncate text-xl text-[#E8DFD1] transition-colors group-hover:text-[#C0A27E]">
                              {item.name}
                            </h4>
                            <p className="mt-0.5 text-xs tabular-nums text-[#E8DFD1]/60">
                              {formatInr(item.sizes[0].priceInr)}
                            </p>
                          </div>
                        </Link>

                        <button
                          type="button"
                          onClick={() =>
                            addToCart(item, item.sizes[0].id, undefined, 1)
                          }
                          aria-label={`Quick add ${item.name}`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#E8DFD1]/15 text-[#E8DFD1]/75 transition-colors hover:border-[#C0A27E] hover:bg-[#C0A27E] hover:text-[#171513]"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="flex h-full flex-col justify-center border border-[#E8DFD1]/10 bg-[#171513] p-7">
                      <p className="label-kicker text-[10px] text-[#C0A27E]">
                        Exact Match Found
                      </p>
                      <p className="font-editorial mt-2 text-2xl font-light text-[#E8DFD1]">
                        {leadMatch?.name} is tailored precisely to your selection.
                      </p>
                      <Link
                        to="/shop"
                        className="sable-link mt-6 text-[11px] uppercase tracking-[0.2em] text-[#C0A27E] hover:text-[#E8DFD1]"
                      >
                        Browse Full Collection
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.3} />
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
