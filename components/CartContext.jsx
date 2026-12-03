"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "avtosvet_cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem(STORAGE_KEY)) || {});
    } catch {
      setItems({});
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const api = useMemo(() => {
    const add = (id, qty = 1) =>
      setItems((prev) => ({ ...prev, [id]: (prev[id] || 0) + qty }));

    const setQty = (id, qty) =>
      setItems((prev) => {
        const next = { ...prev };
        if (qty <= 0) delete next[id];
        else next[id] = qty;
        return next;
      });

    const remove = (id) =>
      setItems((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });

    const clear = () => setItems({});

    return { add, setQty, remove, clear };
  }, []);

  const value = {
    items,
    ready,
    ...api,
    count: Object.values(items).reduce((sum, q) => sum + q, 0)
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
