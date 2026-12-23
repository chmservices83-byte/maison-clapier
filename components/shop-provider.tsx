"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "@/lib/products";

export type CartLine = {
  handle: string;
  quantity: number;
};

type ShopContextValue = {
  lines: CartLine[];
  itemCount: number;
  subtotal: number;
  cartOpen: boolean;
  managerMode: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (handle: string, quantity?: number) => void;
  setQuantity: (handle: string, quantity: number) => void;
  removeItem: (handle: string) => void;
  toggleManager: () => void;
  lineProduct: (handle: string) => Product | undefined;
};

const ShopContext = createContext<ShopContextValue | null>(null);
const CART_KEY = "maison-clapier-cart";
const MANAGER_KEY = "maison-clapier-manager";
const CART_EVENT = "maison-clapier-cart";
const MANAGER_EVENT = "maison-clapier-manager";
const UI_EVENT = "maison-clapier-ui";

let cartOpen = false;

function emit(name: string) {
  window.dispatchEvent(new Event(name));
}

function subscribe(eventName: string) {
  return (onStoreChange: () => void) => {
    window.addEventListener(eventName, onStoreChange);
    window.addEventListener("storage", onStoreChange);
    return () => {
      window.removeEventListener(eventName, onStoreChange);
      window.removeEventListener("storage", onStoreChange);
    };
  };
}

function readCart(): CartLine[] {
  try {
    const stored = window.localStorage.getItem(CART_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored) as CartLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (line) =>
        typeof line.handle === "string" &&
        typeof line.quantity === "number" &&
        line.quantity > 0 &&
        Boolean(getProduct(line.handle)),
    );
  } catch {
    return [];
  }
}

function writeCart(lines: CartLine[]) {
  window.localStorage.setItem(CART_KEY, JSON.stringify(lines));
  emit(CART_EVENT);
}

function getCartSnapshot() {
  return window.localStorage.getItem(CART_KEY) ?? "[]";
}

function getManagerSnapshot() {
  return window.localStorage.getItem(MANAGER_KEY) === "1";
}

function getCartOpenSnapshot() {
  return cartOpen;
}

function getServerCart() {
  return "[]";
}

function getServerFalse() {
  return false;
}

const subscribeCart = subscribe(CART_EVENT);
const subscribeManager = subscribe(MANAGER_EVENT);
const subscribeUi = subscribe(UI_EVENT);

export function ShopProvider({ children }: { children: ReactNode }) {
  const cartRaw = useSyncExternalStore(subscribeCart, getCartSnapshot, getServerCart);
  const managerMode = useSyncExternalStore(
    subscribeManager,
    getManagerSnapshot,
    getServerFalse,
  );
  const isCartOpen = useSyncExternalStore(subscribeUi, getCartOpenSnapshot, getServerFalse);

  const lines = useMemo(() => {
    try {
      const parsed = JSON.parse(cartRaw) as CartLine[];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (line) =>
          typeof line.handle === "string" &&
          typeof line.quantity === "number" &&
          line.quantity > 0 &&
          Boolean(getProduct(line.handle)),
      );
    } catch {
      return [];
    }
  }, [cartRaw]);

  const setCartOpen = useCallback((open: boolean) => {
    cartOpen = open;
    emit(UI_EVENT);
  }, []);

  const addItem = useCallback((handle: string, quantity = 1) => {
    if (!getProduct(handle) || quantity < 1) return;
    const current = readCart();
    const existing = current.find((line) => line.handle === handle);
    const next = existing
      ? current.map((line) =>
          line.handle === handle
            ? { ...line, quantity: line.quantity + quantity }
            : line,
        )
      : [...current, { handle, quantity }];
    writeCart(next);
    cartOpen = true;
    emit(UI_EVENT);
  }, []);

  const setQuantity = useCallback((handle: string, quantity: number) => {
    const current = readCart();
    const next =
      quantity <= 0
        ? current.filter((line) => line.handle !== handle)
        : current.map((line) =>
            line.handle === handle ? { ...line, quantity } : line,
          );
    writeCart(next);
  }, []);

  const removeItem = useCallback((handle: string) => {
    writeCart(readCart().filter((line) => line.handle !== handle));
  }, []);

  const value = useMemo<ShopContextValue>(() => {
    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
    const subtotal = lines.reduce((sum, line) => {
      const product = getProduct(line.handle);
      return sum + (product ? product.price * line.quantity : 0);
    }, 0);

    return {
      lines,
      itemCount,
      subtotal,
      cartOpen: isCartOpen,
      managerMode,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      addItem,
      setQuantity,
      removeItem,
      toggleManager: () => {
        window.localStorage.setItem(MANAGER_KEY, managerMode ? "0" : "1");
        emit(MANAGER_EVENT);
      },
      lineProduct: getProduct,
    };
  }, [lines, isCartOpen, managerMode, addItem, setQuantity, removeItem, setCartOpen]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop must be used within ShopProvider");
  }
  return context;
}
