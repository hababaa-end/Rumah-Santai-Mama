import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { buildOrderWhatsAppUrl, formatIDR } from '../utils/formatters';
import { EditorialMedia } from './EditorialMedia';

const ORDER_TYPES = ['Dine-in', 'Takeaway', 'Delivery'];

export function CartDrawer() {
  const {
    items,
    totalItems,
    subtotal,
    promoEvaluation,
    appliedPromoCode,
    finalTotal,
    isDrawerOpen,
    closeDrawer,
    incrementItem,
    decrementItem,
    removeItem,
    applyPromo,
    removePromo,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [orderType, setOrderType] = useState('Dine-in');
  const [notes, setNotes] = useState('');
  const [nameError, setNameError] = useState('');

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const res = applyPromo(promoInput);
    setPromoFeedback(res);
    if (res.ok) {
      setPromoInput('');
    }
  };

  const handleWhatsAppCheckout = () => {
    if (items.length === 0) return;
    if (!customerName.trim()) {
      setNameError('Please enter your name so our kitchen can label your order.');
      return;
    }
    setNameError('');

    const url = buildOrderWhatsAppUrl({
      items,
      customerName,
      orderType,
      notes,
      subtotal,
      discount: promoEvaluation.discount,
      promoCode: promoEvaluation.valid ? promoEvaluation.code : '',
      total: finalTotal,
    });

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Your Order Cart">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 bg-espresso/55 backdrop-blur-xs"
          />

          {/* Slide-over panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl border-l border-espresso/10"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-espresso/10 bg-surface px-6 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
                  WhatsApp Checkout
                </p>
                <h2 className="font-serif text-xl font-semibold text-espresso">
                  Your Table Order ({totalItems})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-espresso/12 text-espresso transition-colors hover:bg-espresso/5 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-maroon/10 text-maroon">
                  <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-espresso">
                  Your tray is empty
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Explore our Nusantara dishes and refreshing house beverages to build your order.
                </p>
                <Link
                  to="/order"
                  onClick={closeDrawer}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-surface transition-colors hover:bg-maroon-dark"
                >
                  Browse Full Menu
                </Link>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
                  {/* Cart items */}
                  <ul className="space-y-3">
                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.li
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 24 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-center gap-3.5 rounded-2xl border border-espresso/8 bg-surface p-3 shadow-2xs"
                        >
                          <EditorialMedia
                            src={item.image}
                            alt={item.name}
                            label={item.name}
                            category={item.category}
                            aspectRatio="1/1"
                            className="h-16 w-16 shrink-0 rounded-xl"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="truncate font-serif text-base font-semibold text-espresso">
                                {item.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() => removeItem(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="text-muted/70 transition-colors hover:text-maroon cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                            <p className="mt-0.5 text-xs text-muted tabular-nums">
                              {formatIDR(item.price)} each
                            </p>
                            <div className="mt-2 flex items-center justify-between">
                              <div className="inline-flex items-center rounded-full border border-espresso/12 bg-cream px-1 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => decrementItem(item.id)}
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-espresso transition-colors hover:bg-espresso/8 cursor-pointer"
                                >
                                  <Minus className="h-3 w-3" aria-hidden="true" />
                                </button>
                                <span className="min-w-6 text-center text-xs font-semibold tabular-nums text-espresso">
                                  {item.qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => incrementItem(item.id)}
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="inline-flex h-6 w-6 items-center justify-center rounded-full text-espresso transition-colors hover:bg-espresso/8 cursor-pointer"
                                >
                                  <Plus className="h-3 w-3" aria-hidden="true" />
                                </button>
                              </div>
                              <span className="text-sm font-semibold tabular-nums text-espresso">
                                {formatIDR(item.price * item.qty)}
                              </span>
                            </div>
                          </div>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>

                  {/* Promo Code Section */}
                  <div className="rounded-2xl border border-espresso/10 bg-surface p-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-espresso">
                        <Tag className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                        Promo Code
                      </span>
                      <span className="text-[11px] text-muted">
                        SANTAI10 · MAMA15
                      </span>
                    </div>

                    <form onSubmit={handleApplyPromo} className="mt-2.5 flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => {
                          setPromoInput(e.target.value.toUpperCase());
                          if (promoFeedback) setPromoFeedback(null);
                        }}
                        placeholder="Enter code (e.g. SANTAI10)"
                        aria-label="Promo code"
                        className="flex-1 rounded-xl border border-espresso/15 bg-cream/60 px-3 py-2 text-sm uppercase text-espresso placeholder:normal-case placeholder:text-muted/60 focus:border-maroon focus:bg-surface focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-espresso px-4 py-2 text-xs font-semibold text-surface transition-colors hover:bg-maroon cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>

                    {/* Active promo status or validation message */}
                    {appliedPromoCode && (
                      <div
                        className={`mt-2.5 flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                          promoEvaluation.valid
                            ? 'bg-emerald-950/5 text-emerald-800 border border-emerald-700/20'
                            : 'bg-amber-500/10 text-amber-900 border border-amber-600/25'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {promoEvaluation.message}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            removePromo();
                            setPromoFeedback(null);
                          }}
                          className="ml-2 font-semibold underline hover:text-maroon cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}

                    {!appliedPromoCode && promoFeedback && !promoFeedback.ok && (
                      <p className="mt-2 text-xs font-medium text-maroon">
                        {promoFeedback.message}
                      </p>
                    )}
                  </div>

                  {/* Customer details */}
                  <div className="space-y-4 rounded-2xl border border-espresso/10 bg-surface p-4">
                    <div>
                      <label
                        htmlFor="cart-customer-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="cart-customer-name"
                        type="text"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (nameError) setNameError('');
                        }}
                        placeholder="e.g. Budi Santoso"
                        className={`mt-1.5 w-full rounded-xl border bg-cream/60 px-3.5 py-2.5 text-sm text-espresso placeholder:text-muted/60 focus:bg-surface focus:outline-none ${
                          nameError
                            ? 'border-maroon ring-1 ring-maroon/30'
                            : 'border-espresso/15 focus:border-maroon'
                        }`}
                      />
                      {nameError && (
                        <p className="mt-1 text-xs font-medium text-maroon">{nameError}</p>
                      )}
                    </div>

                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso">
                        Order Type
                      </span>
                      <div className="mt-1.5 grid grid-cols-3 gap-1.5 rounded-xl bg-cream p-1 border border-espresso/10">
                        {ORDER_TYPES.map((type) => {
                          const selected = orderType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setOrderType(type)}
                              className={`relative rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                                selected ? 'text-surface' : 'text-muted hover:text-espresso'
                              }`}
                            >
                              {selected && (
                                <motion.span
                                  layoutId="cart-order-type"
                                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                                  className="absolute inset-0 rounded-lg bg-maroon"
                                />
                              )}
                              <span className="relative z-10">{type}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="cart-notes"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-espresso"
                      >
                        Notes (Optional)
                      </label>
                      <textarea
                        id="cart-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Spice preference, less ice, or table number..."
                        className="mt-1.5 w-full resize-none rounded-xl border border-espresso/15 bg-cream/60 px-3.5 py-2 text-sm text-espresso placeholder:text-muted/60 focus:border-maroon focus:bg-surface focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Sticky Footer Summary */}
                <div className="border-t border-espresso/10 bg-surface px-6 py-4 shadow-[0_-8px_24px_rgba(24,22,21,0.06)]">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-muted">
                      <span>Subtotal</span>
                      <span className="font-medium tabular-nums text-espresso">
                        {formatIDR(subtotal)}
                      </span>
                    </div>
                    {promoEvaluation.valid && promoEvaluation.discount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Promo ({promoEvaluation.code})</span>
                        <span className="font-medium tabular-nums">
                          -{formatIDR(promoEvaluation.discount)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between border-t border-espresso/10 pt-2 text-base font-semibold text-espresso">
                      <span>Total</span>
                      <span className="font-serif text-xl tabular-nums text-maroon">
                        {formatIDR(finalTotal)}
                      </span>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.985 }}
                    onClick={handleWhatsAppCheckout}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3.5 text-sm font-semibold text-surface shadow-sm transition-colors hover:bg-maroon-dark cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Order via WhatsApp
                  </motion.button>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
