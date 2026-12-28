import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products } from "@/data/products";
import { clampQuantity, mergeItem, readBag, type BagItem } from "./logic";

type Shop = {
  bag: BagItem[];
  favorites: string[];
  ready: boolean;
  add: (item: BagItem) => void;
  toggleFavorite: (id: string) => void;
  update: (index: number, quantity: number) => void;
  remove: (index: number) => void;
};

const ShopContext = createContext<Shop | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setBag(readBag(localStorage.getItem("donna-bag")));
      const parsed: unknown = JSON.parse(localStorage.getItem("donna-favorites") ?? "[]");
      if (Array.isArray(parsed)) {
        setFavorites(
          [...new Set(parsed)].filter(
            (id): id is string => typeof id === "string" && products.some((p) => p.id === id),
          ),
        );
      }
    } catch {
      /* Storage can be unavailable in private browsing. */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("donna-bag", JSON.stringify(bag));
        localStorage.setItem("donna-favorites", JSON.stringify(favorites));
      } catch {
        /* Keep session usable when storage is blocked. */
      }
    }
  }, [bag, favorites, ready]);

  return (
    <ShopContext.Provider
      value={{
        bag,
        favorites,
        ready,
        add: (item) => setBag((prev) => mergeItem(prev, item)),
        toggleFavorite: (id) =>
          setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
        update: (index, quantity) =>
          setBag((prev) =>
            prev.map((i, n) => (n === index ? { ...i, quantity: clampQuantity(quantity) } : i)),
          ),
        remove: (index) => setBag((prev) => prev.filter((_, n) => n !== index)),
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const shop = useContext(ShopContext);
  if (!shop) throw new Error("ShopProvider missing");
  return shop;
}
