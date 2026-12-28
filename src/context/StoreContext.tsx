import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CartItem,
  CustomerProfile,
  GrindOption,
  OrderRecord,
  Product,
} from '../types';

const STORAGE_KEYS = {
  CART: 'sable_cart_v1',
  WISHLIST: 'sable_wishlist_v1',
  ORDERS: 'sable_orders_v1',
  PROFILE: 'sable_profile_v1',
  GIFT_NOTE: 'sable_gift_note_v1',
  NEWSLETTER: 'sable_newsletter_v1',
};

export const FREE_SHIPPING_THRESHOLD_INR = 2000;

export interface ToastMessage {
  id: number;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface StoreContextValue {
  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotalInr: number;
  giftNote: string;
  setGiftNote: (note: string) => void;
  addToCart: (
    product: Product,
    sizeId?: string,
    grind?: GrindOption | 'Standard Edition',
    quantity?: number,
    options?: { openDrawer?: boolean }
  ) => void;
  updateCartQuantity: (itemKey: string, quantity: number) => void;
  removeFromCart: (itemKey: string) => void;
  clearCart: () => void;

  // Cart Drawer & Search Overlay
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  // Wishlist
  wishlistIds: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (product: Product) => void;

  // Orders & Profile
  orders: OrderRecord[];
  placeOrder: (order: OrderRecord) => void;
  profile: CustomerProfile;
  updateProfile: (profile: CustomerProfile) => void;

  // Newsletter
  subscribedEmail: string | null;
  subscribeNewsletter: (email: string) => void;

  // Toast
  toast: ToastMessage | null;
  dismissToast: () => void;
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
}

const DEFAULT_PROFILE: CustomerProfile = {
  fullName: '',
  email: '',
  phone: '',
  defaultGrind: 'Whole Bean',
  address: {
    line1: '',
    line2: '',
    city: '',
    state: 'Karnataka',
    pinCode: '',
  },
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota issues in restricted browsing contexts
  }
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.CART, []));
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.WISHLIST, [])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.ORDERS, [])
  );
  const [profile, setProfile] = useState<CustomerProfile>(() =>
    readStorage(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE)
  );
  const [giftNote, setGiftNote] = useState<string>(() =>
    readStorage(STORAGE_KEYS.GIFT_NOTE, '')
  );
  const [subscribedEmail, setSubscribedEmail] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.NEWSLETTER, null)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => writeStorage(STORAGE_KEYS.CART, cart), [cart]);
  useEffect(() => writeStorage(STORAGE_KEYS.WISHLIST, wishlistIds), [wishlistIds]);
  useEffect(() => writeStorage(STORAGE_KEYS.ORDERS, orders), [orders]);
  useEffect(() => writeStorage(STORAGE_KEYS.PROFILE, profile), [profile]);
  useEffect(() => writeStorage(STORAGE_KEYS.GIFT_NOTE, giftNote), [giftNote]);
  useEffect(() => writeStorage(STORAGE_KEYS.NEWSLETTER, subscribedEmail), [subscribedEmail]);

  // Global keyboard shortcut for Search (Cmd/Ctrl+K) and Escape to close drawers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Auto-dismiss toast
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = (next: Omit<ToastMessage, 'id'>) => {
    setToast({ ...next, id: Date.now() });
  };

  const dismissToast = () => setToast(null);

  const addToCart: StoreContextValue['addToCart'] = (
    product,
    sizeId,
    grind,
    quantity = 1,
    options
  ) => {
    const chosenSize =
      product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0];
    const chosenGrind: GrindOption | 'Standard Edition' = product.supportsGrind
      ? (grind ?? profile.defaultGrind ?? 'Whole Bean')
      : 'Standard Edition';

    const key = `${product.id}::${chosenSize.id}::${chosenGrind}`;

    setCart((prev) => {
      const existingIndex = prev.findIndex((item) => item.key === key);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          origin: product.origin,
          image: product.image,
          sizeId: chosenSize.id,
          sizeLabel: chosenSize.label,
          grind: chosenGrind,
          unitPriceInr: chosenSize.priceInr,
          quantity,
        },
      ];
    });

    if (options?.openDrawer) {
      setIsCartOpen(true);
    } else {
      showToast({
        title: `Added ${product.name}`,
        subtitle: `${chosenSize.label} · ${chosenGrind}`,
        actionLabel: 'View Bag',
        onAction: () => setIsCartOpen(true),
      });
    }
  };

  const updateCartQuantity = (itemKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemKey);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.key === itemKey ? { ...item, quantity: Math.min(20, quantity) } : item
      )
    );
  };

  const removeFromCart = (itemKey: string) => {
    setCart((prev) => prev.filter((item) => item.key !== itemKey));
  };

  const clearCart = () => {
    setCart([]);
    setGiftNote('');
  };

  const isWishlisted = (productId: string) => wishlistIds.includes(productId);

  const toggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(product.id);
      if (exists) {
        showToast({
          title: `Removed from Saved`,
          subtitle: product.name,
        });
        return prev.filter((id) => id !== product.id);
      }
      showToast({
        title: `Saved to Rituals`,
        subtitle: product.name,
      });
      return [product.id, ...prev];
    });
  };

  const placeOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    clearCart();
  };

  const updateProfile = (nextProfile: CustomerProfile) => {
    setProfile(nextProfile);
    showToast({
      title: 'Preferences Saved',
      subtitle: 'Your account profile has been updated.',
    });
  };

  const subscribeNewsletter = (email: string) => {
    setSubscribedEmail(email.trim().toLowerCase());
    showToast({
      title: 'Welcome to SABLE Dispatches',
      subtitle: 'Subscribed to harvest releases & journal issues.',
    });
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotalInr = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPriceInr * item.quantity, 0),
    [cart]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartSubtotalInr,
        giftNote,
        setGiftNote,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        wishlistIds,
        isWishlisted,
        toggleWishlist,
        orders,
        placeOrder,
        profile,
        updateProfile,
        subscribedEmail,
        subscribeNewsletter,
        toast,
        dismissToast,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
