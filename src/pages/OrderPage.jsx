import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, Search, ShoppingBag, Sparkles, X } from 'lucide-react';
import { MENU_CATEGORIES, menuItems } from '../data/menuData';
import { useCart } from '../context/CartContext';
import { formatIDR } from '../utils/formatters';
import { EditorialMedia } from '../components/EditorialMedia';
import { FooterContact } from '../components/FooterContact';

export function OrderPage() {
  const {
    totalItems,
    finalTotal,
    openDrawer,
    addItem,
    incrementItem,
    decrementItem,
    getItemQty,
  } = useCart();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts = { All: menuItems.length, Makanan: 0, Minuman: 0 };
    for (const item of menuItems) {
      if (counts[item.category] !== undefined) {
        counts[item.category] += 1;
      }
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return menuItems.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25 }}
      className="min-h-screen flex flex-col"
    >
      {/* Editorial Header */}
      <section className="border-b border-espresso/8 bg-cream pt-10 pb-8 sm:pt-14 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">
                Dine-In · Takeaway · Delivery
              </p>
              <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
                The Kitchen <span className="italic text-maroon">Menu</span>
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                Freshly prepared Nusantara plates and tropical coolers. Add items to your tray,
                apply a promo code in the cart, and send your order straight to our WhatsApp desk.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-gold/35 bg-surface px-3.5 py-2 text-xs">
                <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>
                  <strong className="text-maroon">SANTAI10</strong> · 10% off
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-gold/35 bg-surface px-3.5 py-2 text-xs">
                <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                <span>
                  <strong className="text-maroon">MAMA15</strong> · 15% off min. Rp 100.000
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Search & Category Tabs */}
      <div className="sticky top-[73px] z-30 border-b border-espresso/10 bg-cream/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          {/* Category Tabs with Framer Motion layoutId */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0"
          >
            {MENU_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm cursor-pointer ${
                    active ? 'text-surface' : 'text-espresso/75 hover:text-espresso'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="order-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-maroon"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span>{category}</span>
                    <span
                      className={`text-[11px] tabular-nums ${
                        active ? 'text-cream/80' : 'text-muted'
                      }`}
                    >
                      ({categoryCounts[category]})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Nasi Goreng, Rawon, Es Teh..."
              aria-label="Search menu items"
              className="w-full rounded-full border border-espresso/14 bg-surface py-2 pr-9 pl-10 text-sm text-espresso placeholder:text-muted/65 focus:border-maroon focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-espresso cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-espresso/10 bg-surface p-12 text-center">
            <p className="font-serif text-2xl font-semibold text-espresso">
              No dishes match “{searchQuery}”
            </p>
            <p className="mt-2 text-sm text-muted">
              Try clearing your search or switching back to the All category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-5 rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-surface transition-colors hover:bg-maroon-dark cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => {
              const qty = getItemQty(item.id);
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-espresso/10 bg-surface shadow-2xs transition-shadow hover:shadow-lg"
                >
                  <div className="relative">
                    <EditorialMedia
                      src={item.image}
                      alt={item.name}
                      label={item.name}
                      category={item.category}
                      aspectRatio="4/3"
                      imgClassName="transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-cream/92 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-espresso backdrop-blur-xs">
                      {item.category}
                    </span>
                    {item.tag && (
                      <span className="absolute top-3 right-3 rounded-full bg-espresso/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-xs">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-espresso">
                        {item.name}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-espresso/8 pt-4">
                      <span className="font-serif text-lg font-semibold tabular-nums text-espresso">
                        {formatIDR(item.price)}
                      </span>

                      {/* Smoothly morphing Add -> [- qty +] control */}
                      <div className="h-9">
                        <AnimatePresence mode="wait" initial={false}>
                          {qty === 0 ? (
                            <motion.button
                              key="add-btn"
                              type="button"
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.16 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => addItem(item.id)}
                              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-maroon px-4 text-xs font-semibold text-surface shadow-2xs transition-colors hover:bg-maroon-dark cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              Add
                            </motion.button>
                          ) : (
                            <motion.div
                              key="stepper"
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              transition={{ duration: 0.16 }}
                              className="inline-flex h-9 items-center rounded-full border border-maroon/25 bg-maroon/8 px-1"
                            >
                              <button
                                type="button"
                                onClick={() => decrementItem(item.id)}
                                aria-label={`Decrease ${item.name} quantity`}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-surface text-maroon shadow-2xs transition-colors hover:bg-maroon hover:text-surface cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span className="min-w-7 text-center text-xs font-bold tabular-nums text-espresso">
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => incrementItem(item.id)}
                                aria-label={`Increase ${item.name} quantity`}
                                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-maroon text-surface shadow-2xs transition-colors hover:bg-maroon-dark cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </main>

      {/* Floating Cart Bar on Mobile/Tablet when items exist */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            className="fixed inset-x-4 bottom-4 z-30 mx-auto max-w-md lg:hidden"
          >
            <button
              type="button"
              onClick={openDrawer}
              className="flex w-full items-center justify-between rounded-full bg-espresso px-5 py-3.5 text-surface shadow-2xl border border-gold/30 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2.5 text-sm font-semibold">
                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-maroon px-1.5 text-xs tabular-nums">
                  {totalItems}
                </span>
                View Order Tray
              </span>
              <span className="font-serif text-base font-semibold tabular-nums text-gold">
                {formatIDR(finalTotal)}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop subtle floating review pill when cart has items */}
      <AnimatePresence>
        {totalItems > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed right-8 bottom-8 z-30 hidden lg:block"
          >
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex items-center gap-3 rounded-full bg-espresso px-5 py-3 text-sm font-semibold text-surface shadow-xl border border-gold/30 transition-transform hover:-translate-y-0.5 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </span>
              <span className="text-cream/40" aria-hidden="true">
                |
              </span>
              <span className="font-serif text-base text-gold tabular-nums">
                {formatIDR(finalTotal)}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <FooterContact compact />
    </motion.div>
  );
}
