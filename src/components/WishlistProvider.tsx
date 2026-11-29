"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

const WISHLIST_STORAGE_KEY = "utshop-wishlist";

type WishlistContextValue = {
  items: string[];
  toggleItem: (slug: string) => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);
const EMPTY_ITEMS: string[] = [];
const wishlistListeners = new Set<() => void>();
let wishlistItems = EMPTY_ITEMS;
let wishlistLoaded = false;

function readStoredItems(): string[] {
  try {
    const stored = window.localStorage.getItem(WISHLIST_STORAGE_KEY);

    if (!stored) {
      return [];
    }

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) {
      console.error("Saved wishlist data is invalid; starting with an empty wishlist.");
      return [];
    }

    const items = [...new Set(parsed.filter((item): item is string => typeof item === "string"))];

    if (items.length !== parsed.length) {
      console.error("Some invalid or duplicate items were skipped while loading the saved wishlist.");
    }

    return items;
  } catch (error) {
    console.error("Unable to load the saved wishlist from local storage.", error);
    return [];
  }
}

function getWishlistSnapshot() {
  if (typeof window !== "undefined" && !wishlistLoaded) {
    wishlistItems = readStoredItems();
    wishlistLoaded = true;
  }

  return wishlistItems;
}

function getServerWishlistSnapshot() {
  return EMPTY_ITEMS;
}

function notifyWishlistListeners() {
  wishlistListeners.forEach((listener) => listener());
}

function saveWishlistItems(items: string[]) {
  wishlistItems = items;
  wishlistLoaded = true;

  try {
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
  } catch (error) {
    console.error("Unable to save the wishlist to local storage.", error);
  }

  notifyWishlistListeners();
}

function handleStorageChange(event: StorageEvent) {
  if (event.key !== WISHLIST_STORAGE_KEY && event.key !== null) {
    return;
  }

  wishlistItems = readStoredItems();
  wishlistLoaded = true;
  notifyWishlistListeners();
}

function subscribeToWishlist(listener: () => void) {
  wishlistListeners.add(listener);
  window.addEventListener("storage", handleStorageChange);

  return () => {
    wishlistListeners.delete(listener);
    window.removeEventListener("storage", handleStorageChange);
  };
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToWishlist,
    getWishlistSnapshot,
    getServerWishlistSnapshot,
  );

  const toggleItem = useCallback((slug: string) => {
    const currentItems = getWishlistSnapshot();
    const nextItems = currentItems.includes(slug)
      ? currentItems.filter((item) => item !== slug)
      : [...currentItems, slug];

    saveWishlistItems(nextItems);
  }, []);

  const value = useMemo(() => ({ items, toggleItem }), [items, toggleItem]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider.");
  }

  return context;
}
