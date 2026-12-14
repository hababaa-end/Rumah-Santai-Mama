import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { siteConfig } from '../config/siteConfig';
import { menuItems } from '../data/menuData';
import { formatIDR } from '../utils/formatters';

const STORAGE_KEY = 'rsm_cart_v1';
const PROMO_STORAGE_KEY = 'rsm_promo_v1';

const CartContext = createContext(null);

const menuMap = new Map(menuItems.map((item) => [item.id, item]));

function readStoredCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry) =>
          entry &&
          typeof entry.id === 'string' &&
          menuMap.has(entry.id) &&
          Number.isInteger(entry.qty) &&
          entry.qty > 0
      )
      .map((entry) => ({ id: entry.id, qty: entry.qty }));
  } catch {
    return [];
  }
}

function readStoredPromo() {
  try {
    const raw = localStorage.getItem(PROMO_STORAGE_KEY);
    if (!raw) return '';
    const code = raw.trim().toUpperCase();
    return siteConfig.promos[code] ? code : '';
  } catch {
    return '';
  }
}

export function CartProvider({ children }) {
  const [entries, setEntries] = useState(readStoredCart);
  const [appliedPromoCode, setAppliedPromoCode] = useState(readStoredPromo);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [entries]);

  useEffect(() => {
    try {
      if (appliedPromoCode) {
        localStorage.setItem(PROMO_STORAGE_KEY, appliedPromoCode);
      } else {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [appliedPromoCode]);

  const items = useMemo(
    () =>
      entries
        .map((entry) => {
          const product = menuMap.get(entry.id);
          return product ? { ...product, qty: entry.qty } : null;
        })
        .filter(Boolean),
    [entries]
  );

  const totalItems = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.qty, 0),
    [entries]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.qty, 0),
    [items]
  );

  const promoEvaluation = useMemo(() => {
    if (!appliedPromoCode) {
      return { code: '', discount: 0, valid: false, message: '' };
    }
    const promo = siteConfig.promos[appliedPromoCode];
    if (!promo) {
      return { code: '', discount: 0, valid: false, message: '' };
    }
    if (subtotal === 0) {
      return {
        code: promo.code,
        discount: 0,
        valid: false,
        message: 'Add items to your cart to apply this promo code.',
      };
    }
    if (subtotal < promo.minOrder) {
      const remaining = promo.minOrder - subtotal;
      return {
        code: promo.code,
        discount: 0,
        valid: false,
        message: `Add ${formatIDR(remaining)} more to unlock ${promo.code} (min. ${formatIDR(
          promo.minOrder
        )}).`,
      };
    }
    const discount = Math.round(subtotal * promo.rate);
    return {
      code: promo.code,
      discount,
      valid: true,
      message: `${promo.code} applied — ${promo.label}`,
    };
  }, [appliedPromoCode, subtotal]);

  const finalTotal = Math.max(0, subtotal - promoEvaluation.discount);

  const addItem = useCallback((id) => {
    if (!menuMap.has(id)) return;
    setEntries((prev) => {
      const existing = prev.find((entry) => entry.id === id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === id ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prev, { id, qty: 1 }];
    });
  }, []);

  const incrementItem = useCallback((id) => {
    addItem(id);
  }, [addItem]);

  const decrementItem = useCallback((id) => {
    setEntries((prev) =>
      prev
        .map((entry) =>
          entry.id === id ? { ...entry, qty: entry.qty - 1 } : entry
        )
        .filter((entry) => entry.qty > 0)
    );
  }, []);

  const removeItem = useCallback((id) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setEntries([]);
    setAppliedPromoCode('');
  }, []);

  const getItemQty = useCallback(
    (id) => entries.find((entry) => entry.id === id)?.qty ?? 0,
    [entries]
  );

  const applyPromo = useCallback(
    (rawCode) => {
      const normalized = (rawCode || '').trim().toUpperCase();
      if (!normalized) {
        return { ok: false, message: 'Please enter a promo code.' };
      }
      const promo = siteConfig.promos[normalized];
      if (!promo) {
        return {
          ok: false,
          message: `Promo "${normalized}" not found. Try SANTAI10 or MAMA15.`,
        };
      }
      setAppliedPromoCode(normalized);
      if (subtotal < promo.minOrder) {
        const remaining = promo.minOrder - subtotal;
        return {
          ok: true,
          message: `${promo.code} saved — add ${formatIDR(
            remaining
          )} more to activate it.`,
        };
      }
      return { ok: true, message: `${promo.code} applied (${promo.label}).` };
    },
    [subtotal]
  );

  const removePromo = useCallback(() => {
    setAppliedPromoCode('');
  }, []);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      promoEvaluation,
      appliedPromoCode,
      finalTotal,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      getItemQty,
      applyPromo,
      removePromo,
    }),
    [
      items,
      totalItems,
      subtotal,
      promoEvaluation,
      appliedPromoCode,
      finalTotal,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      addItem,
      incrementItem,
      decrementItem,
      removeItem,
      clearCart,
      getItemQty,
      applyPromo,
      removePromo,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
