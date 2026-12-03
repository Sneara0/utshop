"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const CART_STORAGE_KEY = "utshop-cart";

export type CartItem = {
  slug: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  addItem: (slug: string, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);
const EMPTY_ITEMS: CartItem[] = [];
const cartListeners = new Set<() => void>();
let cartItems = EMPTY_ITEMS;
let cartLoaded = false;

function isCartItem(value: unknown): value is CartItem {
  return (
    typeof value === "object" &&
    value !== null &&
    "slug" in value &&
    "quantity" in value &&
    typeof value.slug === "string" &&
    typeof value.quantity === "number" &&
    Number.isSafeInteger(value.quantity) &&
    value.quantity > 0
  );
}

function readStoredItems(): CartItem[] {
  try {
    const stored = window.localStorage.getItem(CART_STORAGE_KEY);

    if (!stored) {
      return [];
    }

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      console.error("Saved cart data is invalid; starting with an empty cart.");
      return [];
    }

    const items = parsed.filter(isCartItem);

    if (items.length !== parsed.length) {
      console.error("Some invalid items were skipped while loading the saved cart.");
    }

    return items;
  } catch (error) {
    console.error("Unable to load the saved cart from local storage.", error);
    return [];
  }
}

function getCartSnapshot() {
  if (typeof window !== "undefined" && !cartLoaded) {
    cartItems = readStoredItems();
    cartLoaded = true;
  }

  return cartItems;
}

function getServerCartSnapshot() {
  return EMPTY_ITEMS;
}

function notifyCartListeners() {
  cartListeners.forEach((listener) => listener());
}

function saveCartItems(items: CartItem[]) {
  cartItems = items;
  cartLoaded = true;

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Unable to save the cart to local storage.", error);
  }

  notifyCartListeners();
}

function handleStorageChange(event: StorageEvent) {
  if (event.key !== CART_STORAGE_KEY && event.key !== null) {
    return;
  }

  cartItems = readStoredItems();
  cartLoaded = true;
  notifyCartListeners();
}

function subscribeToCart(listener: () => void) {
  cartListeners.add(listener);
  window.addEventListener("storage", handleStorageChange);

  return () => {
    cartListeners.delete(listener);
    window.removeEventListener("storage", handleStorageChange);
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot,
  );

  const addItem = useCallback((slug: string, quantity = 1) => {
    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      throw new RangeError("Cart item quantity must be a positive integer.");
    }

    const currentItems = getCartSnapshot();
    const existingItem = currentItems.find((item) => item.slug === slug);
    const nextItems = existingItem
      ? currentItems.map((item) =>
          item.slug === slug
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        )
      : [...currentItems, { slug, quantity }];

    saveCartItems(nextItems);
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    const currentItems = getCartSnapshot();
    const nextItems = currentItems.map((item) =>
      item.slug === slug
        ? { ...item, quantity: Math.max(1, Math.floor(quantity)) }
        : item,
    );

    saveCartItems(nextItems);
  }, []);

  const removeItem = useCallback((slug: string) => {
    const currentItems = getCartSnapshot();
    saveCartItems(currentItems.filter((item) => item.slug !== slug));
  }, []);

  const clearCart = useCallback(() => {
    saveCartItems([]);
  }, []);

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const value = useMemo(
    () => ({ items, itemCount, addItem, updateQuantity, removeItem, clearCart }),
    [items, itemCount, addItem, updateQuantity, removeItem, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider.");
  }

  return context;
}
