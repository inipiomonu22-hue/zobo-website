import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, Product, ProductOption } from '../types';

const CART_STORAGE_KEY = 'gc_zobo_order_bag_v2';

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addToCart: (product: Product, option: ProductOption, quantity?: number) => void;
  updateQuantity: (productId: string, optionId: string, quantity: number) => void;
  removeItem: (productId: string, optionId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues safely
    }
  }, [items]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addToCart = useCallback((product: Product, option: ProductOption, quantity = 1) => {
    const safeQty = Math.max(1, Math.min(99, quantity));
    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.productId === product.id && item.optionId === option.id
      );
      if (existingIdx >= 0) {
        const next = [...prev];
        next[existingIdx] = {
          ...next[existingIdx],
          quantity: Math.min(99, next[existingIdx].quantity + safeQty),
        };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          productSlug: product.slug,
          productName: product.name,
          productImage: product.image,
          optionId: option.id,
          size: option.size,
          packaging: option.packaging,
          unitPrice: option.price,
          quantity: safeQty,
        },
      ];
    });
    setIsDrawerOpen(true);
  }, []);

  const updateQuantity = useCallback((productId: string, optionId: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((i) => !(i.productId === productId && i.optionId === optionId));
      }
      const clamped = Math.min(99, quantity);
      return prev.map((i) =>
        i.productId === productId && i.optionId === optionId ? { ...i, quantity: clamped } : i
      );
    });
  }, []);

  const removeItem = useCallback((productId: string, optionId: string) => {
    setItems((prev) => prev.filter((i) => !(i.productId === productId && i.optionId === optionId)));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
