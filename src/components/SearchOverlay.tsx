import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatInr, PRODUCTS } from '../data/products';
import { JOURNAL_ARTICLES } from '../data/journal';

const QUICK_SEARCH_TERMS = [
  'Chikmagalur',
  'Ethiopia',
  'Pour Over',
  'Espresso',
  'Dark Cacao',
  'Decaf',
  'Stoneware',
];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(t);
    }
    setQuery('');
  }, [isSearchOpen]);

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) => {
      const haystack = [
        p.name,
        p.subtitle,
        p.origin,
        p.estate,
        p.categoryLabel,
        p.roastLevel ?? '',
        p.processingMethod,
        ...p.tastingNotes,
        ...p.brewMethods,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(trimmed);
    });
  }, [trimmed]);

  const matchingJournal = useMemo(() => {
    if (!trimmed) return JOURNAL_ARTICLES.slice(0, 2);
    return JOURNAL_ARTICLES.filter((a) =>
      [a.title, a.subtitle, a.category, a.excerpt]
        .join(' ')
        .toLowerCase()
        .includes(trimmed)
    );
  }, [trimmed]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Search SABLE"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 overflow-y-auto bg-[#171513]/97 backdrop-blur-md"
        >
          <div className="mx-auto max-w-6xl px-6 py-8 sm:px-10 lg:px-12">
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <span className="label-kicker text-[10px] text-[#C0A27E]">
                Archive &amp; Catalogue Search
              </span>
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E8DFD1]/65 transition-colors hover:text-[#E8DFD1]"
              >
                Close
                <X className="h-4 w-4" strokeWidth={1.25} />
              </button>
            </div>

            {/* Search Input */}
            <div className="mt-12 flex items-center gap-4 border-b border-[#E8DFD1]/20 pb-5">
              <Search
                className="h-5 w-5 shrink-0 text-[#C0A27E]"
                strokeWidth={1.25}
              />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search origins, tasting notes, vessels, or essays..."
                className="font-editorial w-full bg-transparent text-2xl text-[#E8DFD1] placeholder:text-[#E8DFD1]/30 focus:outline-none sm:text-4xl"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="label-kicker text-[10px] text-[#E8DFD1]/50 hover:text-[#E8DFD1]"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Quick Terms */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="label-kicker text-[10px] text-[#E8DFD1]/40">
                Explore:
              </span>
              {QUICK_SEARCH_TERMS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="text-xs text-[#E8DFD1]/65 transition-colors hover:text-[#C0A27E]"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Results */}
            <div className="mt-14 grid gap-14 lg:grid-cols-12">
              {/* Products */}
              <div className="lg:col-span-8">
                <p className="label-kicker text-[10px] text-[#C0A27E]">
                  {trimmed
                    ? `Offerings (${matchingProducts.length})`
                    : 'Featured Roasts'}
                </p>

                {matchingProducts.length === 0 ? (
                  <p className="mt-6 text-sm text-[#E8DFD1]/55">
                    No coffees or studio objects matched “{query}”. Try searching
                    by origin such as Chikmagalur, Ethiopia, or a tasting note
                    like Bergamot.
                  </p>
                ) : (
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    {matchingProducts.map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="group flex gap-4 border-b border-[#E8DFD1]/8 pb-5 transition-colors hover:border-[#C0A27E]/35"
                      >
                        <div className="sable-media-frame h-24 w-20 shrink-0">
                          <img
                            src={product.image}
                            alt={product.imageAlt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between py-0.5">
                          <div>
                            <p className="label-kicker text-[9px] text-[#E8DFD1]/45">
                              {product.origin}
                            </p>
                            <h3 className="font-editorial mt-1 text-xl text-[#E8DFD1] transition-colors group-hover:text-[#C0A27E]">
                              {product.name}
                            </h3>
                            <p className="mt-1 text-xs text-[#E8DFD1]/55">
                              {product.tastingNotes.join(' · ')}
                            </p>
                          </div>
                          <p className="text-xs tabular-nums text-[#C0A27E]">
                            From {formatInr(product.sizes[0].priceInr)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Journal Dispatches */}
              <div className="lg:col-span-4">
                <p className="label-kicker text-[10px] text-[#C0A27E]">
                  {trimmed
                    ? `Journal (${matchingJournal.length})`
                    : 'From The Journal'}
                </p>
                {matchingJournal.length === 0 ? (
                  <p className="mt-6 text-sm text-[#E8DFD1]/55">
                    No essays match that query.
                  </p>
                ) : (
                  <div className="mt-6 space-y-6">
                    {matchingJournal.map((article) => (
                      <Link
                        key={article.slug}
                        to={`/journal/${article.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="group block border-b border-[#E8DFD1]/8 pb-5"
                      >
                        <span className="label-kicker text-[9px] text-[#E8DFD1]/45">
                          {article.issueNumber}
                        </span>
                        <h4 className="font-editorial mt-1.5 flex items-start justify-between gap-3 text-xl leading-snug text-[#E8DFD1] transition-colors group-hover:text-[#C0A27E]">
                          <span>{article.title}</span>
                          <ArrowUpRight
                            className="mt-1 h-4 w-4 shrink-0 text-[#E8DFD1]/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C0A27E]"
                            strokeWidth={1.25}
                          />
                        </h4>
                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#E8DFD1]/55">
                          {article.excerpt}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
