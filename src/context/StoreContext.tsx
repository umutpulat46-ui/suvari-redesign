'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { CartItem, Product } from '@/types/store';

interface AddToCartInput {
  product: Product;
  size: string;
  color?: string;
  drop?: string;
  quantity?: number;
  openDrawer?: boolean;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  wishlist: string[];
  couponCode: string;
  setCouponCode: (code: string) => void;
  addToCart: (input: AddToCartInput) => void;
  updateQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isSizeAdvisorOpen: boolean;
  openSizeAdvisor: (onApply?: (recommendedSuitSize: string, drop: string, shirtSize: string) => void) => void;
  closeSizeAdvisor: () => void;
  applySizeRecommendation: (suitSize: string, drop: string, shirtSize: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'suvari_cart_v1';
const WISHLIST_STORAGE_KEY = 'suvari_wishlist_v1';
const COUPON_STORAGE_KEY = 'suvari_coupon_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [couponCode, setCouponCodeState] = useState<string>('');
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSizeAdvisorOpen, setIsSizeAdvisorOpen] = useState(false);
  const [sizeCallback, setSizeCallback] = useState<
    ((suitSize: string, drop: string, shirtSize: string) => void) | null
  >(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) setCart(parsed);
        }
        const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
        if (savedWishlist) {
          const parsed = JSON.parse(savedWishlist);
          if (Array.isArray(parsed)) setWishlist(parsed);
        }
        const savedCoupon = localStorage.getItem(COUPON_STORAGE_KEY);
        if (savedCoupon) setCouponCodeState(savedCoupon);
      } catch {
        // Ignore storage errors
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist, hydrated]);

  const setCouponCode = useCallback((code: string) => {
    setCouponCodeState(code);
    try {
      localStorage.setItem(COUPON_STORAGE_KEY, code);
    } catch {
      // Ignore
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const addToCart = useCallback(
    ({ product, size, color, drop, quantity = 1, openDrawer = false }: AddToCartInput) => {
      const chosenColor = color || product.colors[0]?.name || 'Standart';
      const chosenDrop = drop || product.drops?.[0];

      setCart((prev) => {
        const idx = prev.findIndex(
          (item) =>
            item.productId === product.id &&
            item.size === size &&
            item.color === chosenColor
        );
        if (idx > -1) {
          const updated = [...prev];
          updated[idx] = {
            ...updated[idx],
            quantity: Math.min(20, updated[idx].quantity + quantity),
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            category: product.category,
            categoryLabel: product.categoryLabel,
            fit: product.fit,
            size,
            drop: chosenDrop,
            color: chosenColor,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.images[0],
            quantity,
          },
        ];
      });

      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`${product.name} (${size}) sepete eklendi.`);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback(
    (productId: string, size: string, color: string, quantity: number) => {
      if (quantity <= 0) {
        setCart((prev) =>
          prev.filter(
            (i) => !(i.productId === productId && i.size === size && i.color === color)
          )
        );
        return;
      }
      setCart((prev) =>
        prev.map((i) =>
          i.productId === productId && i.size === size && i.color === color
            ? { ...i, quantity: Math.min(20, quantity) }
            : i
        )
      );
    },
    []
  );

  const removeFromCart = useCallback((productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && i.size === size && i.color === color)
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setCouponCode('');
  }, [setCouponCode]);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Favorilerden çıkarıldı.');
          return prev.filter((id) => id !== productId);
        }
        showToast('Favorilerinize kaydedildi.');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const openSizeAdvisor = useCallback(
    (onApply?: (suitSize: string, drop: string, shirtSize: string) => void) => {
      setSizeCallback(() => onApply ?? null);
      setIsSizeAdvisorOpen(true);
    },
    []
  );

  const closeSizeAdvisor = useCallback(() => {
    setIsSizeAdvisorOpen(false);
    setSizeCallback(null);
  }, []);

  const applySizeRecommendation = useCallback(
    (suitSize: string, drop: string, shirtSize: string) => {
      if (sizeCallback) {
        sizeCallback(suitSize, drop, shirtSize);
      }
      setIsSizeAdvisorOpen(false);
      setSizeCallback(null);
    },
    [sizeCallback]
  );

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        wishlist,
        couponCode,
        setCouponCode,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isInWishlist,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        isSizeAdvisorOpen,
        openSizeAdvisor,
        closeSizeAdvisor,
        applySizeRecommendation,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 border border-[#E4E0D6] bg-[#141311] px-5 py-3.5 text-xs tracking-wide text-[#F7F5F0] shadow-xl transition-all"
        >
          <div className="flex items-center gap-4">
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="border-b border-[#C7B8A1] pb-0.5 text-[11px] uppercase tracking-[0.15em] text-[#C7B8A1] hover:text-white"
            >
              Sepeti Gör
            </button>
          </div>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
