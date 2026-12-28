import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/journal';
import { JournalArticle } from '../types';
import { Reveal } from '../components/Reveal';

const CATEGORIES: ('All' | JournalArticle['category'])[] = [
  'All',
  'Craft & Brewing',
  'Origin Dispatches',
  'Culture & Ritual',
];

export const JournalPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | JournalArticle['category']
  >('All');

  const articles =
    selectedCategory === 'All'
      ? JOURNAL_ARTICLES
      : JOURNAL_ARTICLES.filter((a) => a.category === selectedCategory);

  const [lead, ...rest] = articles;

  return (
    <div className="min-h-screen bg-[#171513] pb-28 pt-32 text-[#E8DFD1] sm:pt-40">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <Reveal>
          <div className="grid gap-8 border-b border-[#E8DFD1]/10 pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                SABLE Journal · Print &amp; Field Monograph
              </p>
              <h1 className="font-editorial mt-4 text-5xl font-light leading-[1.03] text-[#E8DFD1] sm:text-7xl">
                Essays on Craft &amp; Ritual
              </h1>
            </div>
            <p className="text-sm leading-relaxed text-[#E8DFD1]/60 lg:col-span-4">
              Field notes from the Western Ghats, water mineral studies, and
              deliberate brewing guides authored by our roasters.
            </p>
          </div>
        </Reveal>

        {/* Category Filter Tabs */}
        <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-b border-[#E8DFD1]/10 pb-6">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`pb-1 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? 'border-b border-[#C0A27E] text-[#C0A27E]'
                    : 'text-[#E8DFD1]/55 hover:text-[#E8DFD1]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Lead Magazine Feature */}
        {lead && (
          <Reveal className="mt-14">
            <Link
              to={`/journal/${lead.slug}`}
              className="group grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div className="sable-media-frame aspect-[4/3] w-full lg:col-span-7">
                <img
                  src={lead.coverImage}
                  alt={lead.coverAlt}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="lg:col-span-5">
                <span className="label-kicker text-[10px] text-[#C0A27E]">
                  {lead.issueNumber}
                </span>
                <h2 className="font-editorial mt-4 text-4xl font-light leading-[1.08] text-[#E8DFD1] transition-colors group-hover:text-[#C0A27E] sm:text-5xl">
                  {lead.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#E8DFD1]/68">
                  {lead.subtitle}
                </p>
                <p className="mt-4 text-xs leading-relaxed text-[#E8DFD1]/50">
                  {lead.excerpt}
                </p>
                <div className="mt-8 flex items-center justify-between border-t border-[#E8DFD1]/10 pt-5 text-xs text-[#E8DFD1]/55">
                  <span>
                    {lead.author} · {lead.publishedDate}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#C0A27E]">
                    Read
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.3} />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        )}

        {/* Secondary Issues Grid */}
        {rest.length > 0 && (
          <div className="mt-20 grid gap-12 border-t border-[#E8DFD1]/10 pt-16 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, idx) => (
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
                      <span className="text-[#E8DFD1]/45">
                        {article.readTime}
                      </span>
                    </div>
                    <h3 className="font-editorial mt-3 text-3xl font-light leading-snug text-[#E8DFD1] transition-colors group-hover:text-[#C0A27E]">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[#E8DFD1]/60">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-[#E8DFD1]/10 pt-4 text-[11px] text-[#E8DFD1]/45">
                    <span>{article.publishedDate}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#E8DFD1]/45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C0A27E]"
                      strokeWidth={1.3}
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
