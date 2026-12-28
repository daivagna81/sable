import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getJournalBySlug } from '../data/journal';
import { PRODUCTS } from '../data/products';
import { EditorialProductTile } from '../components/EditorialProductTile';
import { Reveal } from '../components/Reveal';

export const JournalDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getJournalBySlug(slug) : undefined;

  if (!article) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#171513] px-6 pt-28 text-center text-[#E8DFD1]">
        <p className="label-kicker text-[10px] text-[#C0A27E]">Archive</p>
        <h1 className="font-editorial mt-4 text-5xl font-light">
          Essay not found.
        </h1>
        <Link
          to="/journal"
          className="mt-8 border border-[#C0A27E]/50 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1] hover:border-[#C0A27E]"
        >
          Back to Journal
        </Link>
      </div>
    );
  }

  const relatedProducts = article.relatedProductSlugs
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <article className="bg-[#171513] pb-28 pt-28 text-[#E8DFD1] sm:pt-36">
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <Link
          to="/journal"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#E8DFD1]/55 transition-colors hover:text-[#C0A27E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.3} />
          All Journal Issues
        </Link>

        <Reveal className="mt-10">
          <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.22em] text-[#C0A27E]">
            <span>{article.issueNumber}</span>
            <span className="h-[1px] w-5 bg-[#E8DFD1]/20" />
            <span className="text-[#E8DFD1]/50">{article.readTime}</span>
          </div>

          <h1 className="font-editorial mt-5 text-4xl font-light leading-[1.06] text-[#E8DFD1] sm:text-6xl">
            {article.title}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-[#E8DFD1]/70 sm:text-lg">
            {article.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#E8DFD1]/10 py-4 text-xs text-[#E8DFD1]/55">
            <span>
              By <strong className="font-normal text-[#E8DFD1]">{article.author}</strong> —{' '}
              {article.authorRole}
            </span>
            <span>{article.publishedDate}</span>
          </div>
        </Reveal>
      </div>

      {/* Wide Editorial Lead Plate */}
      <div className="mx-auto mt-12 max-w-5xl px-6 sm:px-10">
        <div className="sable-media-frame aspect-[16/10] w-full">
          <img
            src={article.coverImage}
            alt={article.coverAlt}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Article Body */}
      <div className="mx-auto mt-16 max-w-3xl px-6 sm:px-10">
        {/* Pull Quote */}
        <blockquote className="border-l border-[#C0A27E] pl-6 sm:pl-8">
          <p className="font-editorial text-2xl font-light italic leading-snug text-[#E8DFD1] sm:text-3xl">
            “{article.pullQuote}”
          </p>
        </blockquote>

        <div className="mt-14 space-y-12">
          {article.sections.map((section, idx) => (
            <section key={idx} className="space-y-5">
              {section.heading && (
                <h2 className="font-editorial text-3xl font-light text-[#E8DFD1]">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm leading-[1.95] text-[#E8DFD1]/78 sm:text-[15px]"
                >
                  {p}
                </p>
              ))}

              {section.specBox && (
                <div className="mt-8 border border-[#E8DFD1]/12 bg-[#1B1714] p-7 sm:p-9">
                  <p className="label-kicker text-[10px] text-[#C0A27E]">
                    {section.specBox.label}
                  </p>
                  <dl className="mt-5 divide-y divide-[#E8DFD1]/10 text-xs">
                    {section.specBox.entries.map((entry) => (
                      <div
                        key={entry.key}
                        className="flex items-baseline justify-between gap-6 py-3"
                      >
                        <dt className="text-[#E8DFD1]/50">{entry.key}</dt>
                        <dd className="text-right text-[#E8DFD1] tabular-nums">
                          {entry.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>

      {/* Paired Coffees */}
      {relatedProducts.length > 0 && (
        <section className="mx-auto mt-28 max-w-[1440px] border-t border-[#E8DFD1]/10 px-6 pt-20 sm:px-10 lg:px-14">
          <p className="label-kicker text-[10px] text-[#C0A27E]">
            Mentioned in This Issue
          </p>
          <h2 className="font-editorial mt-3 text-4xl font-light text-[#E8DFD1]">
            Explore the Paired Offerings
          </h2>
          <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((product) => (
              <EditorialProductTile
                key={product.id}
                product={product}
                layout="portrait"
              />
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
