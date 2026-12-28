import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Our Story', to: '/story' },
  { label: 'Journal', to: '/journal' },
];

export const Navbar: React.FC = () => {
  const { cartCount, wishlistIds, setIsCartOpen, setIsSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    restDelta: 0.001,
  });

  const isHomeHeroRoute = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const solidHeader = scrolled || !isHomeHeroRoute || mobileOpen;

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ${
          solidHeader
            ? 'border-b border-[#E8DFD1]/10 bg-[#171513]/95 py-4 backdrop-blur-md'
            : 'border-b border-transparent bg-gradient-to-b from-[#171513]/75 to-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Left: Mobile Trigger + Brand Wordmark */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center text-[#E8DFD1] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.3} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.3} />
              )}
            </button>

            <Link
              to="/"
              aria-label="SABLE Home"
              className="font-editorial text-2xl font-normal tracking-[0.28em] text-[#E8DFD1] transition-opacity hover:opacity-85 sm:text-[1.7rem]"
            >
              SABLE
            </Link>
          </div>

          {/* Center: Clean, Unmistakable Primary Links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-10 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[11px] uppercase tracking-[0.22em] transition-colors ${
                    isActive
                      ? 'text-[#C0A27E]'
                      : 'text-[#E8DFD1]/78 hover:text-[#E8DFD1]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#C0A27E]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: Search, Account, Live Animated Bag */}
          <div className="flex items-center gap-5 sm:gap-7">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search collection and journal"
              className="flex items-center gap-2 text-[#E8DFD1]/80 transition-colors hover:text-[#C0A27E]"
            >
              <Search className="h-[17px] w-[17px]" strokeWidth={1.3} />
              <span className="hidden text-[11px] uppercase tracking-[0.2em] lg:inline">
                Search
              </span>
            </button>

            <Link
              to="/account"
              aria-label="Account and saved items"
              className="relative flex items-center gap-2 text-[#E8DFD1]/80 transition-colors hover:text-[#C0A27E]"
            >
              <User className="h-[17px] w-[17px]" strokeWidth={1.3} />
              <span className="hidden text-[11px] uppercase tracking-[0.2em] xl:inline">
                Account
              </span>
              {wishlistIds.length > 0 && (
                <span
                  className="absolute -right-1.5 -top-1 h-1.5 w-1.5 rounded-full bg-[#C0A27E]"
                  aria-hidden="true"
                />
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="group flex items-center gap-2 border border-[#E8DFD1]/18 bg-[#171513]/50 px-3.5 py-2 text-[#E8DFD1] transition-colors hover:border-[#C0A27E] hover:text-[#C0A27E]"
            >
              <ShoppingBag className="h-[16px] w-[16px]" strokeWidth={1.3} />
              <span className="hidden text-[11px] uppercase tracking-[0.2em] sm:inline">
                Bag
              </span>
              <motion.span
                key={cartCount}
                initial={{ scale: 1.35, color: '#C0A27E' }}
                animate={{ scale: 1, color: '#E8DFD1' }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="text-[11px] font-medium tabular-nums"
              >
                ({cartCount})
              </motion.span>
            </button>
          </div>
        </div>

        {/* Subtle Reading / Scroll Progress Hairline */}
        {scrolled && (
          <motion.div
            style={{ scaleX }}
            className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-[#C0A27E]/75"
          />
        )}
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#171513] px-8 pb-12 pt-28 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
              {[
                { label: 'Home', to: '/' },
                { label: 'Shop Collection', to: '/shop' },
                { label: 'Our Story', to: '/story' },
                { label: 'Journal', to: '/journal' },
                { label: 'Account & Saved', to: '/account' },
                { label: 'Shopping Bag', to: '/cart' },
              ].map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.35 }}
                >
                  <Link
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="font-editorial block text-4xl font-light text-[#E8DFD1] transition-colors hover:text-[#C0A27E]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="border-t border-[#E8DFD1]/10 pt-6">
              <p className="label-kicker text-[10px] text-[#C0A27E]">
                Indiranagar Roastery · Bengaluru
              </p>
              <p className="mt-2 text-xs text-[#E8DFD1]/55">
                12th Main, HAL 2nd Stage · Tue – Sun, 08:00 – 20:00
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
