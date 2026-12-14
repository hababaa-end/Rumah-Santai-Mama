import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useCart } from '../context/CartContext';

const NAV_LINKS = [
  { label: 'Home', to: '/', type: 'route' },
  { label: 'Order', to: '/order', type: 'route' },
  { label: 'Reservation', to: '/reservation', type: 'route' },
  { label: 'Contact Us', to: '/#contact', type: 'contact' },
];

export function Navbar() {
  const { totalItems, openDrawer } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleContactClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);

    if (location.pathname === '/') {
      const target = document.getElementById('contact');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    navigate('/#contact');
  };

  const isRouteActive = (item) => {
    if (item.type === 'contact') {
      return location.pathname === '/' && location.hash === '#contact';
    }
    if (item.to === '/') {
      return location.pathname === '/' && location.hash !== '#contact';
    }
    return location.pathname === item.to;
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-espresso/8 bg-cream/85 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            to="/"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon rounded-full pr-2"
            aria-label="Rumah Santai Mama Home"
          >
            <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gold/50 bg-surface shadow-sm transition-transform duration-300 group-hover:scale-105">
              <img
                src={siteConfig.logo}
                alt="Rumah Santai Mama Emblem"
                className="h-full w-full object-cover"
              />
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold tracking-tight text-espresso leading-none">
                Rumah Santai Mama
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
                Nusantara Bistro
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item);
              if (item.type === 'contact') {
                return (
                  <a
                    key={item.label}
                    href={`${import.meta.env.BASE_URL}#contact`}
                    onClick={handleContactClick}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                      active ? 'text-maroon' : 'text-espresso/80 hover:text-espresso'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-espresso/6 border border-espresso/10"
                      />
                    )}
                    {item.label}
                  </a>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                    active ? 'text-maroon' : 'text-espresso/80 hover:text-espresso'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-espresso/6 border border-espresso/10"
                    />
                  )}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Cart + Mobile Menu */}
          <div className="flex items-center gap-2.5">
            <motion.button
              type="button"
              onClick={openDrawer}
              whileTap={{ scale: 0.96 }}
              aria-label={`Open cart drawer (${totalItems} items)`}
              className="relative inline-flex items-center gap-2 rounded-full border border-espresso/12 bg-surface px-4 py-2 text-sm font-medium text-espresso shadow-xs transition-colors hover:border-maroon/40 hover:text-maroon cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-maroon" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 450, damping: 24 }}
                  className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold tabular-nums ${
                    totalItems > 0
                      ? 'bg-maroon text-surface'
                      : 'bg-espresso/8 text-muted'
                  }`}
                >
                  {totalItems}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-espresso/12 bg-surface text-espresso transition-colors hover:border-maroon/40 md:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-espresso/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              aria-label="Mobile Navigation"
              className="fixed inset-y-0 right-0 flex w-78 max-w-[85vw] flex-col justify-between bg-cream p-6 shadow-2xl border-l border-espresso/10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-espresso/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={siteConfig.logo}
                      alt="RSM Logo"
                      className="h-9 w-9 rounded-full border border-gold/50 object-cover"
                    />
                    <span className="font-serif text-base font-semibold text-espresso">
                      Rumah Santai Mama
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-espresso/12 bg-surface text-espresso cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                  {NAV_LINKS.map((item) => {
                    const active = isRouteActive(item);
                    if (item.type === 'contact') {
                      return (
                        <a
                          key={item.label}
                          href={`${import.meta.env.BASE_URL}#contact`}
                          onClick={handleContactClick}
                          className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                            active
                              ? 'bg-maroon text-surface'
                              : 'text-espresso hover:bg-espresso/5'
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className="text-xs opacity-70">Location</span>
                        </a>
                      );
                    }
                    return (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                          active
                            ? 'bg-maroon text-surface'
                            : 'text-espresso hover:bg-espresso/5'
                        }`}
                      >
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-espresso/10 bg-surface p-4 text-xs text-muted">
                <p className="font-semibold uppercase tracking-widest text-gold">
                  Opening Hours
                </p>
                <p className="mt-2 flex justify-between">
                  <span>{siteConfig.hours.weekday.label}</span>
                  <span className="font-medium text-espresso">
                    {siteConfig.hours.weekday.time}
                  </span>
                </p>
                <p className="mt-1 flex justify-between">
                  <span>{siteConfig.hours.weekend.label}</span>
                  <span className="font-medium text-espresso">
                    {siteConfig.hours.weekend.time}
                  </span>
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
