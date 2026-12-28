import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { subscribedEmail, subscribeNewsletter } = useStore();
  const [emailInput, setEmailInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = emailInput.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    subscribeNewsletter(cleaned);
    setEmailInput('');
  };

  return (
    <footer className="border-t border-[#E8DFD1]/10 bg-[#13110F] text-[#E8DFD1]">
      <div className="mx-auto max-w-[1440px] px-6 pb-12 pt-16 sm:px-10 lg:px-14">
        {/* Top Editorial Row: Newsletter + Brand Columns */}
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Newsletter Column */}
          <div className="lg:col-span-5">
            <p className="label-kicker text-[10px] text-[#C0A27E]">
              Dispatches from the Roastery
            </p>
            <h3 className="font-editorial mt-4 max-w-md text-3xl font-light leading-snug text-[#E8DFD1] sm:text-4xl">
              Private release notes, harvest allocations, and quiet essays.
            </h3>

            {subscribedEmail ? (
              <div className="mt-8 flex items-center gap-3 border-b border-[#C0A27E]/40 pb-4 text-sm text-[#C0A27E]">
                <Check className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                <span>
                  Subscribed as <strong className="font-normal text-[#E8DFD1]">{subscribedEmail}</strong>.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 max-w-md">
                <div className="flex items-center border-b border-[#E8DFD1]/25 pb-3 transition-colors focus-within:border-[#C0A27E]">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => {
                      setEmailInput(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your email address"
                    className="w-full bg-transparent text-sm text-[#E8DFD1] placeholder:text-[#E8DFD1]/35 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center gap-2 pl-4 text-[11px] uppercase tracking-[0.2em] text-[#C0A27E] transition-colors hover:text-[#E8DFD1]"
                  >
                    Join
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.3} />
                  </button>
                </div>
                {error && (
                  <p className="mt-2.5 text-xs text-[#C0A27E]">{error}</p>
                )}
                <p className="mt-3 text-[11px] text-[#E8DFD1]/40">
                  Sent roughly twice a month. Never noise.
                </p>
              </form>
            )}
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7 lg:pl-10">
            <div>
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Collection
              </p>
              <ul className="mt-5 space-y-3.5 text-sm text-[#E8DFD1]/70">
                <li>
                  <Link to="/shop" className="transition-colors hover:text-[#E8DFD1]">
                    All Offerings
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=single-origin"
                    className="transition-colors hover:text-[#E8DFD1]"
                  >
                    Single Origins
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=signature-blend"
                    className="transition-colors hover:text-[#E8DFD1]"
                  >
                    Signature Blends
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=tasting-set"
                    className="transition-colors hover:text-[#E8DFD1]"
                  >
                    The Ritual Trio
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=vessel"
                    className="transition-colors hover:text-[#E8DFD1]"
                  >
                    Brewing Vessels
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                The House
              </p>
              <ul className="mt-5 space-y-3.5 text-sm text-[#E8DFD1]/70">
                <li>
                  <Link to="/story" className="transition-colors hover:text-[#E8DFD1]">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link to="/journal" className="transition-colors hover:text-[#E8DFD1]">
                    The Journal
                  </Link>
                </li>
                <li>
                  <Link to="/account" className="transition-colors hover:text-[#E8DFD1]">
                    Saved Rituals
                  </Link>
                </li>
                <li>
                  <Link to="/cart" className="transition-colors hover:text-[#E8DFD1]">
                    Shopping Bag
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Tasting Room
              </p>
              <address className="mt-5 space-y-3 not-italic text-sm leading-relaxed text-[#E8DFD1]/70">
                <p>
                  No. 42, 12th Main Road
                  <br />
                  Indiranagar, Bengaluru 560038
                </p>
                <p className="text-xs text-[#E8DFD1]/50">
                  Tue – Sun · 08:00 – 20:00 IST
                </p>
                <p className="pt-1">
                  <a
                    href="mailto:atelier@sablecoffee.in"
                    className="transition-colors hover:text-[#C0A27E]"
                  >
                    atelier@sablecoffee.in
                  </a>
                  <br />
                  <a
                    href="tel:+918041290840"
                    className="text-xs text-[#E8DFD1]/55 transition-colors hover:text-[#C0A27E]"
                  >
                    +91 80 4129 0840
                  </a>
                </p>
              </address>
            </div>
          </div>
        </div>

        {/* Monumental Understated Wordmark */}
        <div className="mt-16 border-t border-[#E8DFD1]/8 pt-10">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-editorial text-6xl font-light tracking-[0.26em] text-[#E8DFD1]/90 sm:text-8xl">
                SABLE
              </p>
              <p className="mt-3 text-xs tracking-wide text-[#E8DFD1]/45">
                An appreciation of the slower moments.
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 sm:items-end">
              <div className="flex items-center gap-6 text-[11px] uppercase tracking-[0.2em] text-[#E8DFD1]/55">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#C0A27E]"
                >
                  Instagram
                </a>
                <a
                  href="https://open.spotify.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#C0A27E]"
                >
                  Roastery Radio
                </a>
                <Link
                  to="/journal"
                  className="transition-colors hover:text-[#C0A27E]"
                >
                  Archive
                </Link>
              </div>
              <p className="text-[11px] text-[#E8DFD1]/35">
                © 2026 SABLE Coffee Roasters Pvt. Ltd. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
