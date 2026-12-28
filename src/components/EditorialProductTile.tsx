import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Heart, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatInr } from '../data/products';
import { Product } from '../types';
import { RoastScale } from './RoastScale';

interface EditorialProductTileProps {
  product: Product;
  layout?: 'monograph' | 'portrait' | 'catalogue';
  indexLabel?: string;
}

export const EditorialProductTile: React.FC<EditorialProductTileProps> = ({
  product,
  layout = 'portrait',
  indexLabel,
}) => {
  const { addToCart, isWishlisted, toggleWishlist } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isWishlisted(product.id);
  const baseSize = product.sizes[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(
      product,
      baseSize.id,
      product.supportsGrind ? undefined : 'Standard Edition',
      1
    );
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  if (layout === 'monograph') {
    return (
      <article className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-7">
          <Link
            to={`/product/${product.slug}`}
            className="sable-media-frame block aspect-[4/5] w-full sm:aspect-[5/6]"
          >
            <img
              src={product.image}
              alt={product.imageAlt}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </Link>
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from saved items`
                : `Save ${product.name}`
            }
            className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center bg-[#171513]/70 text-[#E8DFD1] backdrop-blur-sm transition-colors hover:bg-[#171513] hover:text-[#C0A27E]"
          >
            <Heart
              className={`h-4 w-4 ${wishlisted ? 'fill-[#C0A27E] text-[#C0A27E]' : ''}`}
              strokeWidth={1.3}
            />
          </button>
        </div>

        <div className="lg:col-span-5 lg:pr-6">
          <div className="flex items-center justify-between gap-4">
            <span className="label-kicker text-[10px] text-[#C0A27E]">
              {indexLabel ?? product.lotCode}
            </span>
            <RoastScale
              roastLevel={product.roastLevel}
              roastRank={product.roastRank}
              compact
            />
          </div>

          <Link to={`/product/${product.slug}`} className="mt-5 block">
            <h3 className="font-editorial text-4xl font-light leading-[1.06] text-[#E8DFD1] transition-colors group-hover:text-[#C0A27E] sm:text-5xl">
              {product.name}
            </h3>
          </Link>

          <p className="label-kicker mt-3 text-[10px] text-[#E8DFD1]/55">
            {product.origin} · {product.altitude}
          </p>

          <p className="mt-6 text-sm leading-relaxed text-[#E8DFD1]/70">
            {product.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-y border-[#E8DFD1]/10 py-4">
            {product.tastingNotes.map((note) => (
              <span
                key={note}
                className="font-editorial text-lg italic text-[#E8DFD1]/85"
              >
                {note}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
            <div>
              <span className="label-kicker block text-[9px] text-[#E8DFD1]/45">
                {baseSize.label} {product.supportsGrind ? '· Whole Bean' : ''}
              </span>
              <p className="font-editorial mt-0.5 text-3xl tabular-nums text-[#E8DFD1]">
                {formatInr(baseSize.priceInr)}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={handleQuickAdd}
                className="inline-flex items-center gap-2.5 bg-[#E8DFD1] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
              >
                {justAdded ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={1.6} />
                    Added
                  </>
                ) : (
                  <>
                    <Plus className="h-3.5 w-3.5" strokeWidth={1.6} />
                    Add to Bag
                  </>
                )}
              </button>
              <Link
                to={`/product/${product.slug}`}
                className="sable-link text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1]/75 hover:text-[#C0A27E]"
              >
                Dossier
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.3} />
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col">
      <div className="relative">
        <Link
          to={`/product/${product.slug}`}
          className={`sable-media-frame block w-full ${
            layout === 'catalogue' ? 'aspect-[3/4]' : 'aspect-[3/4]'
          }`}
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          {/* Subtle hover editorial veil & quick-add cue on desktop */}
          <div className="pointer-events-none absolute inset-0 bg-[#171513]/0 transition-colors duration-500 group-hover:bg-[#171513]/15" />
        </Link>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from saved items`
              : `Save ${product.name}`
          }
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-[#171513]/70 text-[#E8DFD1]/85 backdrop-blur-sm transition-all duration-300 hover:bg-[#171513] hover:text-[#C0A27E]"
        >
          <Heart
            className={`h-3.5 w-3.5 ${wishlisted ? 'fill-[#C0A27E] text-[#C0A27E]' : ''}`}
            strokeWidth={1.35}
          />
        </button>

        {/* Floating Quick Add Bar */}
        <button
          type="button"
          onClick={handleQuickAdd}
          className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-[#171513]/92 px-4 py-3 text-[10px] uppercase tracking-[0.22em] text-[#E8DFD1] opacity-100 backdrop-blur-md transition-all duration-400 hover:bg-[#E8DFD1] hover:text-[#171513] lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-visible:translate-y-0 lg:focus-visible:opacity-100"
        >
          <span className="flex items-center gap-2">
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#C0A27E]" strokeWidth={1.6} />
                Added to Bag
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
                Quick Add · {baseSize.label}
              </>
            )}
          </span>
          <span className="tabular-nums">{formatInr(baseSize.priceInr)}</span>
        </button>
      </div>

      {/* Typography Details Below Frame */}
      <div className="mt-5 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="label-kicker text-[10px] text-[#E8DFD1]/50">
              {indexLabel ? `${indexLabel} · ` : ''}
              {product.origin}
            </span>
            <RoastScale
              roastLevel={product.roastLevel}
              roastRank={product.roastRank}
              compact
            />
          </div>

          <div className="mt-2.5 flex items-baseline justify-between gap-4">
            <Link to={`/product/${product.slug}`}>
              <h3 className="font-editorial text-2xl font-normal leading-tight text-[#E8DFD1] transition-colors group-hover:text-[#C0A27E] sm:text-[1.75rem]">
                {product.name}
              </h3>
            </Link>
            <span className="shrink-0 text-sm tabular-nums text-[#E8DFD1]/85">
              {formatInr(baseSize.priceInr)}
            </span>
          </div>

          <p className="mt-2 text-xs leading-relaxed text-[#E8DFD1]/55">
            {product.tastingNotes.join(' · ')}
          </p>
        </div>
      </div>
    </article>
  );
};
