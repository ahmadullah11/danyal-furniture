import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { findProduct } from "../data/products";

export type ListItem = { slug: string; quantity: number; note: string };

type ListContextValue = {
  items: ListItem[];
  count: number;
  lastAdded: { name: string; key: number } | null;
  add: (slug: string, quantity?: number, note?: string) => void;
  update: (slug: string, change: Partial<Omit<ListItem, "slug">>) => void;
  remove: (slug: string) => void;
  clear: () => void;
  dismiss: () => void;
};

const KEY = "danyal-list";
const ListContext = createContext<ListContextValue | null>(null);

function load(): ListItem[] {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(saved) ? saved.filter((i) => findProduct(i?.slug)) : [];
  } catch {
    return [];
  }
}

export function ListProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ListItem[]>(load);
  const [lastAdded, setLastAdded] = useState<ListContextValue["lastAdded"]>(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      // Private browsing can block storage. The list still works for this visit.
    }
  }, [items]);

  const add = useCallback((slug: string, quantity = 1, note = "") => {
    setItems((current) => {
      const existing = current.find((i) => i.slug === slug);
      if (!existing) return [...current, { slug, quantity, note }];
      return current.map((i) =>
        i.slug === slug ? { ...i, quantity: i.quantity + quantity, note: note || i.note } : i,
      );
    });
    setLastAdded({ name: findProduct(slug)?.name ?? "", key: Date.now() });
  }, []);

  const update = useCallback((slug: string, change: Partial<Omit<ListItem, "slug">>) => {
    setItems((current) => current.map((i) => (i.slug === slug ? { ...i, ...change } : i)));
  }, []);

  const remove = useCallback((slug: string) => {
    setItems((current) => current.filter((i) => i.slug !== slug));
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const dismiss = useCallback(() => setLastAdded(null), []);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((sum, i) => sum + i.quantity, 0),
      lastAdded,
      add,
      update,
      remove,
      clear,
      dismiss,
    }),
    [items, lastAdded, add, update, remove, clear, dismiss],
  );

  return <ListContext.Provider value={value}>{children}</ListContext.Provider>;
}

export function useList() {
  const value = useContext(ListContext);
  if (!value) throw new Error("useList must be used inside ListProvider");
  return value;
}
