import { useCallback, useEffect, useMemo, useState } from 'react';
import type { CartEntry, ProductItem } from '../types/store';

const STORAGE_KEY = 'akb_cart_v1';

function readStoredCart(): CartEntry[] {
  if (typeof window === 'undefined') {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState<CartEntry[]>(() => readStoredCart());
  const [lastAddedName, setLastAddedName] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota or private-mode errors.
    }
  }, [items]);

  const addToCart = useCallback((product: ProductItem) => {
    setItems((prev) => {
      const existing = prev.find((entry) => entry.productId === product.productId);
      if (existing) {
        return prev.map((entry) =>
          entry.productId === product.productId
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }
      return [
        ...prev,
        {
          productId: product.productId,
          name: product.name,
          quantity: 1,
          sellingPrice: product.sellingPrice,
          imageUrl: product.imageUrl,
          weight: product.weight,
          isDemo: product.isDemo,
        },
      ];
    });
    setLastAddedName(product.name);
  }, []);

  const decrementFromCart = useCallback((productId: string) => {
    setItems((prev) =>
      prev
        .map((entry) =>
          entry.productId === productId
            ? { ...entry, quantity: entry.quantity - 1 }
            : entry,
        )
        .filter((entry) => entry.quantity > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => prev.filter((entry) => entry.productId !== productId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const clearFeedback = useCallback(() => {
    setLastAddedName(null);
  }, []);

  const cartCount = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + entry.sellingPrice * entry.quantity, 0),
    [items],
  );

  const getItemQuantity = useCallback(
    (productId: string) =>
      items.find((entry) => entry.productId === productId)?.quantity ?? 0,
    [items],
  );

  return {
    items,
    cartCount,
    totalItems: cartCount,
    subtotal,
    lastAddedName,
    addToCart,
    decrementFromCart,
    removeFromCart,
    clearCart,
    getItemQuantity,
    clearFeedback,
  };
}
