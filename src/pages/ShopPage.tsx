import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BrewMethod, CoffeeCategory, RoastLevel } from '../types';
import { EditorialProductTile } from '../components/EditorialProductTile';
import { Reveal } from '../components/Reveal';

type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'roast-asc'
  | 'roast-desc';

const CATEGORIES: { id: 'all' | CoffeeCategory; label: string }[] = [
  { id: 'all', label: 'All Offerings' },
  { id: 'single-origin', label: 'Single Origin' },
  { id: 'signature-blend', label: 'Signature Blend' },
  { id: 'decaf', label: 'Decaf' },
  { id: 'tasting-set', label: 'Tasting Sets' },
  { id: 'vessel', label: 'Brewing Vessels' },
];

const ROASTS: ('all' | RoastLevel)[] = [
  'all',
  'Light',
  'Light-Medium',
  'Medium',
  'Medium-Dark',
  'Dark',
];

const BREW_METHODS: ('all' | BrewMethod)[] = [
  'all',
  'Pour Over',
  'Espresso',
  'AeroPress',
  'French Press',
  'Cold Brew',
];

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory =
    (searchParams.get('category') as 'all' | CoffeeCategory | null) ?? 'all';

  const [category, setCategory] = useState<'all' | CoffeeCategory>(
    CATEGORIES.some((c) => c.id === initialCategory) ? initialCategory : 'all'
  );
  const [search, setSearch] = useState('');
  const [roastFilter, setRoastFilter] = useState<'all' | RoastLevel>('all');
  const [brewFilter, setBrewFilter] = useState<'all' | BrewMethod>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const paramCat = searchParams.get('category') as
      | 'all'
      | CoffeeCategory
      | null;
    if (paramCat && CATEGORIES.some((c) => c.id === paramCat)) {
      setCategory(paramCat);
    } else if (!paramCat) {
      setCategory('all');
    }
  }, [searchParams]);

  const handleCategoryChange = (next: 'all' | CoffeeCategory) => {
    setCategory(next);
    if (next === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: next }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (roastFilter !== 'all' && p.roastLevel !== roastFilter) return false;
      if (brewFilter !== 'all' && !p.brewMethods.includes(brewFilter))
        return false;
      if (q) {
        const hay = [
          p.name,
          p.subtitle,
          p.origin,
          p.estate,
          p.roastLevel ?? '',
          p.processingMethod,
          ...p.tastingNotes,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.sizes[0].priceInr - b.sizes[0].priceInr);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.sizes[0].priceInr - a.sizes[0].priceInr);
        break;
      case 'roast-asc':
        sorted.sort((a, b) => (a.roastRank || 99) - (b.roastRank || 99));
        break;
      case 'roast-desc':
        sorted.sort((a, b) => b.roastRank - a.roastRank);
        break;
      default:
        sorted.sort(
          (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
        );
    }
    return sorted;
  }, [category, search, roastFilter, brewFilter, sortBy]);

  const activeFilterCount =
    (roastFilter !== 'all' ? 1 : 0) +
    (brewFilter !== 'all' ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const resetFilters = () => {
    handleCategoryChange('all');
    setSearch('');
    setRoastFilter('all');
    setBrewFilter('all');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-[#171513] pb-28 pt-32 text-[#E8DFD1] sm:pt-40">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Editorial Header */}
        <Reveal>
          <div className="grid gap-8 border-b border-[#E8DFD1]/10 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Roastery Archive · Edition IV
              </p>
              <h1 className="font-editorial mt-4 text-5xl font-light leading-[1.02] text-[#E8DFD1] sm:text-7xl">
                The Collection
              </h1>
            </div>
            <p className="text-sm leading-relaxed text-[#E8DFD1]/60 lg:col-span-4">
              Roasted weekly in small batches in Bengaluru. Select whole bean or
              precision ground to your exact brewing instrument before sealing.
            </p>
          </div>
        </Reveal>

        {/* Category Tabs & Utility Toolbar */}
        <div className="mt-10 flex flex-col gap-6 border-b border-[#E8DFD1]/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Categories */}
          <div
            role="tablist"
            aria-label="Product categories"
            className="flex flex-wrap items-center gap-x-7 gap-y-3"
          >
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative pb-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    active
                      ? 'text-[#C0A27E]'
                      : 'text-[#E8DFD1]/55 hover:text-[#E8DFD1]'
                  }`}
                >
                  {cat.label}
                  {active && (
                    <motion.span
                      layoutId="shop-category-indicator"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C0A27E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Search, Filter Toggle & Sort */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2 border-b border-[#E8DFD1]/18 pb-1.5 focus-within:border-[#C0A27E]">
              <Search
                className="h-3.5 w-3.5 text-[#E8DFD1]/45"
                strokeWidth={1.3}
              />
              <label htmlFor="shop-search" className="sr-only">
                Filter catalogue by keyword
              </label>
              <input
                id="shop-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by note or origin..."
                className="w-44 bg-transparent text-xs text-[#E8DFD1] placeholder:text-[#E8DFD1]/35 focus:outline-none sm:w-52"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="text-[#E8DFD1]/45 hover:text-[#E8DFD1]"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              aria-expanded={showFilters}
              className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                showFilters || activeFilterCount > 0
                  ? 'text-[#C0A27E]'
                  : 'text-[#E8DFD1]/70 hover:text-[#E8DFD1]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.3} />
              Refine
              {activeFilterCount > 0 && (
                <span className="tabular-nums">({activeFilterCount})</span>
              )}
            </button>

            <div className="flex items-center gap-2">
              <label
                htmlFor="shop-sort"
                className="label-kicker text-[9px] text-[#E8DFD1]/45"
              >
                Sort
              </label>
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-[#171513] text-xs text-[#E8DFD1] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="roast-asc">Roast: Light to Dark</option>
                <option value="roast-desc">Roast: Dark to Light</option>
              </select>
            </div>
          </div>
        </div>

        {/* Collapsible Roast & Brew Refinement Shelf */}
        {showFilters && (
          <div className="grid gap-8 border-b border-[#E8DFD1]/10 bg-[#1B1815] px-6 py-7 sm:grid-cols-2 lg:px-8">
            <div>
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Roast Profile
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {ROASTS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRoastFilter(r)}
                    className={`border px-3 py-1.5 text-xs transition-colors ${
                      roastFilter === r
                        ? 'border-[#C0A27E] bg-[#C0A27E]/15 text-[#E8DFD1]'
                        : 'border-[#E8DFD1]/12 text-[#E8DFD1]/60 hover:border-[#E8DFD1]/30'
                    }`}
                  >
                    {r === 'all' ? 'All Roasts' : r}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Brewing Method
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {BREW_METHODS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBrewFilter(b)}
                    className={`border px-3 py-1.5 text-xs transition-colors ${
                      brewFilter === b
                        ? 'border-[#C0A27E] bg-[#C0A27E]/15 text-[#E8DFD1]'
                        : 'border-[#E8DFD1]/12 text-[#E8DFD1]/60 hover:border-[#E8DFD1]/30'
                    }`}
                  >
                    {b === 'all' ? 'All Methods' : b}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Active Count + Clear */}
        <div className="mt-8 flex items-center justify-between text-xs text-[#E8DFD1]/50">
          <span className="tabular-nums">
            Showing {filteredProducts.length} of {PRODUCTS.length} offerings
          </span>
          {(activeFilterCount > 0 || category !== 'all') && (
            <button
              type="button"
              onClick={resetFilters}
              className="label-kicker text-[10px] text-[#C0A27E] hover:text-[#E8DFD1]"
            >
              Reset All Filters
            </button>
          )}
        </div>

        {/* Editorial Catalogue Display — Generous Rhythm, Not a Cramped Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-16 flex flex-col items-start border border-[#E8DFD1]/10 bg-[#1B1815] p-12 sm:p-16">
            <p className="label-kicker text-[10px] text-[#C0A27E]">
              Empty Selection
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-light text-[#E8DFD1]">
              No offerings match your current filters.
            </h2>
            <p className="mt-3 max-w-md text-sm text-[#E8DFD1]/60">
              Try clearing a roast profile or search term to view the full
              winter harvest and studio vessel catalogue.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-8 bg-[#E8DFD1] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
            >
              View All Offerings
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <EditorialProductTile
                  product={product}
                  layout="catalogue"
                  indexLabel={String(idx + 1).padStart(2, '0')}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};
