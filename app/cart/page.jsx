"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartContext";
import { formatPrice } from "@/lib/catalog";

export default function CartPage() {
  const { items, setQty, remove, clear, count, ready } = useCart();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  if (!ready) {
    return <div className="container" style={{ padding: 60 }}>Загрузка…</div>;
  }

  const entries = Object.entries(items)
    .map(([id, qty]) => ({ product: products.find((p) => String(p.id) === id), qty }))
    .filter((e) => e.product);

  const total = entries.reduce((sum, e) => sum + e.product.price * e.qty, 0);

  if (!entries.length) {
    return (
      <div className="container cart-empty">
        <span className="icon">🛒</span>
        <h1 style={{ marginBottom: 12, color: "var(--text)" }}>Корзина пуста</h1>
        <p style={{ marginBottom: 24 }}>Загляните в каталог — подберём оптику для вашего авто.</p>
        <Link href="/catalog" className="btn btn--primary">Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <nav className="breadcrumbs">
        <Link href="/">Главная</Link> / <span>Корзина</span>
      </nav>

      <div className="cart-page">
        <h1 style={{ marginBottom: 22 }}>Корзина ({count})</h1>

        {entries.map(({ product, qty }) => (
          <div className="cart-item" key={product.id}>
            <div className="cart-item__img">{product.icon}</div>
            <div>
              <Link href={`/product/${product.id}`} className="cart-item__name">
                {product.name}
              </Link>
              <p className="cart-item__meta">{product.brand} · арт. {product.article}</p>
            </div>
            <div className="qty">
              <button onClick={() => setQty(product.id, qty - 1)} aria-label="Меньше">−</button>
              <span>{qty}</span>
              <button onClick={() => setQty(product.id, qty + 1)} aria-label="Больше">+</button>
            </div>
            <div className="cart-item__price">{formatPrice(product.price * qty)}</div>
            <button className="btn btn--danger btn--small" onClick={() => remove(product.id)}>
              Удалить
            </button>
          </div>
        ))}

        <div className="cart-summary">
          <div>
            Итого: <span className="cart-summary__total"><span>{formatPrice(total)}</span></span>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="btn btn--ghost btn--small" onClick={clear}>Очистить</button>
            <Link href="/checkout" className="btn btn--primary">Оформить заказ</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
