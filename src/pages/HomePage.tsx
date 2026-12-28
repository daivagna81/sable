import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { formatInr, PRODUCTS } from '../data/products';
import { JOURNAL_ARTICLES } from '../data/journal';
import { EditorialProductTile } from '../components/EditorialProductTile';
import { CoffeeDiscovery } from '../components/CoffeeDiscovery';
import { LiveCoffeeHeroCanvas } from '../components/LiveCoffeeHeroCanvas';
import { Reveal } from '../components/Reveal';
import { assetUrl } from '../utils/assetUrl';

export const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle restrained cinematic depth on scroll
  const heroMediaY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const heroTextY = useTransform(scrollYProgress, [0, 0.72], ['0%', '-8%']);

  const featured = PRODUCTS.filter((p) => p.featured).sort(
    (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
  );
  const ritualTrio = PRODUCTS.find((p) => p.slug === 'the-ritual-trio');
  const journalRow = JOURNAL_ARTICLES.slice(0, 3);

  return (
    <div className="bg-[#171513] text-[#E8DFD1]">
      {/* 1. CINEMATIC HERO WITH LIVE POURING COFFEE & RISING HOT STEAM */}
      <section
        ref={heroRef}
        className="relative flex min-h-[95vh] w-full flex-col justify-between overflow-hidden pt-28"
      >
        {/* Commissioned Hero Photography + Live WebGL Cinemagraph (Flowing Pour + Volumetric Steam) */}
        <motion.div
          style={{ y: heroMediaY }}
          initial={{ scale: 1.03, opacity: 0.9 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <LiveCoffeeHeroCanvas />
          <div className="hero-vignette pointer-events-none absolute inset-0 z-[3]" />
        </motion.div>

        {/* Main Hero Typography Composition (Clean Left Reading Zone) */}
        <motion.div
          style={{ opacity: heroTextOpacity, y: heroTextY }}
          className="relative z-10 mx-auto my-auto w-full max-w-[1440px] px-6 py-16 sm:px-10 lg:px-14"
        >
          <div className="max-w-xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="label-kicker text-[10px] text-[#C0A27E]"
            >
              Bengaluru Roastery · Small-Batch Specialty Coffee
            </motion.p>

            <div className="mt-4 overflow-hidden">
              <motion.h1
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 1.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial text-[4.5rem] font-light leading-[0.9] tracking-[0.22em] text-[#E8DFD1] sm:text-[7rem] lg:text-[8.5rem]"
              >
                SABLE
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial mt-5 text-2xl font-light italic leading-snug text-[#E8DFD1]/92 sm:text-4xl"
            >
              An appreciation of the slower moments.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-md text-xs leading-relaxed text-[#E8DFD1]/68 sm:text-sm"
            >
              Single-origin coffees roasted weekly in cast iron and dispatched at
              peak aroma across India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <Link
                to="/shop"
                className="sable-btn-primary group inline-flex items-center gap-3.5 bg-[#E8DFD1] px-8 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-[#171513] transition-colors duration-300 hover:bg-[#C0A27E]"
              >
                Explore the Collection
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </Link>
              <a
                href="#discovery"
                className="border border-[#E8DFD1]/25 bg-[#171513]/40 px-6 py-4 text-[11px] uppercase tracking-[0.22em] text-[#E8DFD1] backdrop-blur-sm transition-colors hover:border-[#C0A27E] hover:text-[#C0A27E]"
              >
                Find Your Roast
              </a>
            </motion.div>
          </div>
        </motion.div>

        {/* Subtle Bottom Scroll Indicator */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-end justify-between px-6 pb-8 sm:px-10 lg:px-14">
          <div className="hidden items-center gap-3 sm:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C0A27E]/60 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C0A27E]" />
            </span>
            <span className="label-kicker text-[9px] text-[#E8DFD1]/55">
              Roasted Fresh Every Monday &amp; Thursday
            </span>
          </div>

          <a
            href="#collection"
            aria-label="Scroll to Featured Collection"
            className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-[#E8DFD1]/65 transition-colors hover:text-[#C0A27E]"
          >
            <span>Scroll</span>
            <span className="relative block h-9 w-[1px] overflow-hidden bg-[#E8DFD1]/20">
              <motion.span
                animate={{ y: ['-100%', '200%'] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.1,
                  ease: 'easeInOut',
                }}
                className="absolute left-0 top-0 h-5 w-full bg-[#C0A27E]"
              />
            </span>
          </a>
        </div>
      </section>

      {/* 2. FEATURED COLLECTION (CLEAN, PERFECTLY ALIGNED 4-COFFEE SHOWCASE) */}
      <section
        id="collection"
        className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-14"
      >
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-[#E8DFD1]/10 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Winter Harvest · Edition IV
              </p>
              <h2 className="font-editorial mt-2.5 text-4xl font-light text-[#E8DFD1] sm:text-5xl">
                Featured Collection
              </h2>
            </div>
            <Link
              to="/shop"
              className="sable-link text-[11px] uppercase tracking-[0.22em] text-[#E8DFD1]/75 hover:text-[#C0A27E]"
            >
              View All {PRODUCTS.length} Offerings
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.3} />
            </Link>
          </div>
        </Reveal>

        {/* Harmonious 4-column aligned editorial grid — zero crooked offsets */}
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, idx) => (
            <Reveal key={product.id} delay={idx * 0.08}>
              <EditorialProductTile
                product={product}
                layout="portrait"
                indexLabel={`0${idx + 1}`}
              />
            </Reveal>
          ))}
        </div>

        {/* Clean Single Horizontal Feature Strip: The Ritual Trio */}
        {ritualTrio && (
          <Reveal delay={0.1} className="mt-16">
            <div className="grid items-center gap-8 border border-[#E8DFD1]/10 bg-[#1B1714] p-6 sm:p-8 lg:grid-cols-12 lg:gap-12">
              <Link
                to={`/product/${ritualTrio.slug}`}
                className="sable-media-frame aspect-[16/10] w-full lg:col-span-5"
              >
                <img
                  src={ritualTrio.image}
                  alt={ritualTrio.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </Link>
              <div className="lg:col-span-7">
                <p className="label-kicker text-[10px] text-[#C0A27E]">
                  Curated Tasting Flight · {formatInr(ritualTrio.sizes[0].priceInr)}
                </p>
                <h3 className="font-editorial mt-3 text-3xl font-light text-[#E8DFD1] sm:text-4xl">
                  Not sure where to begin? Start with The Ritual Trio.
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#E8DFD1]/65">
                  Three 100g specimen canisters spanning Light Ethiopian filter,
                  Medium-Dark Biligirirangana, and Dark Chikmagalur espresso—complete
                  with brew ratio dossiers.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-6">
                  <Link
                    to={`/product/${ritualTrio.slug}`}
                    className="sable-btn-primary inline-flex items-center gap-3 bg-[#E8DFD1] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171513] transition-colors hover:bg-[#C0A27E]"
                  >
                    Explore The Trio
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Link>
                  <Link
                    to="/shop?category=vessel"
                    className="sable-link text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1]/70 hover:text-[#C0A27E]"
                  >
                    Shop Stoneware Vessels
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </section>

      {/* 3. INTERACTIVE ROAST FINDER */}
      <CoffeeDiscovery />

      {/* 4. BRAND STORY (CLEAN, FOCUSED 50/50 SPLIT) */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 sm:py-28 lg:px-14">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="sable-media-frame aspect-[4/5] w-full">
              <img
                src={assetUrl('images/story-roastery.jpg')}
                alt="Freshly roasted specialty coffee beans cooling inside SABLE cast-iron drum roaster"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="label-kicker text-[10px] text-[#C0A27E]">
              Our Philosophy · Indiranagar, Bengaluru
            </p>
            <h2 className="font-editorial mt-4 text-4xl font-light leading-[1.08] text-[#E8DFD1] sm:text-5xl">
              Crafted in shadow, cast iron, and unhurried time.
            </h2>
            <p className="mt-6 text-sm leading-[1.85] text-[#E8DFD1]/70">
              We partner directly with shade-grown estates across the Western
              Ghats and rare highland cooperatives in Odisha, Ethiopia, and
              Colombia. Every harvest is roasted in twelve-kilogram cast-iron
              batches and rested in sealed obsidian hoppers for 72 hours so
              terroir emerges without bitterness.
            </p>

            {/* Clean 3-Stat Horizontal Bar */}
            <dl className="mt-9 grid grid-cols-3 gap-6 border-y border-[#E8DFD1]/10 py-6">
              <div>
                <dt className="label-kicker text-[9px] text-[#E8DFD1]/45">
                  Batch Size
                </dt>
                <dd className="font-editorial mt-1.5 text-3xl text-[#C0A27E]">
                  12 kg
                </dd>
              </div>
              <div>
                <dt className="label-kicker text-[9px] text-[#E8DFD1]/45">
                  Rest Period
                </dt>
                <dd className="font-editorial mt-1.5 text-3xl text-[#C0A27E]">
                  72 hrs
                </dd>
              </div>
              <div>
                <dt className="label-kicker text-[9px] text-[#E8DFD1]/45">
                  Canopy Shade
                </dt>
                <dd className="font-editorial mt-1.5 text-3xl text-[#C0A27E]">
                  1,450 m
                </dd>
              </div>
            </dl>

            <div className="mt-8">
              <Link
                to="/story"
                className="sable-link text-[11px] uppercase tracking-[0.22em] text-[#C0A27E] hover:text-[#E8DFD1]"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.3} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. THE JOURNAL (CLEAN, ALIGNED 3-COLUMN EDITORIAL STRIP) */}
      <section className="border-t border-[#E8DFD1]/10 bg-[#1B1714]/50 py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#E8DFD1]/10 pb-8 sm:flex-row sm:items-end">
              <div>
                <p className="label-kicker text-[10px] text-[#C0A27E]">
                  SABLE Journal
                </p>
                <h2 className="font-editorial mt-2.5 text-4xl font-light text-[#E8DFD1] sm:text-5xl">
                  Brewing Guides &amp; Field Notes
                </h2>
              </div>
              <Link
                to="/journal"
                className="sable-link text-[11px] uppercase tracking-[0.22em] text-[#E8DFD1]/75 hover:text-[#C0A27E]"
              >
                Read All Issues
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.3} />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {journalRow.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 0.08}>
                <Link
                  to={`/journal/${article.slug}`}
                  className="group flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="sable-media-frame aspect-[4/3] w-full">
                      <img
                        src={article.coverImage}
                        alt={article.coverAlt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="mt-5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#C0A27E]">
                      <span>{article.category}</span>
                      <span className="text-[#E8DFD1]/45">{article.readTime}</span>
                    </div>
                    <h3 className="font-editorial mt-3 text-2xl font-light leading-snug text-[#E8DFD1] transition-colors group-hover:text-[#C0A27E] sm:text-[1.75rem]">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#E8DFD1]/60">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#E8DFD1]/70 transition-colors group-hover:text-[#C0A27E]">
                    Read Essay
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.3} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
