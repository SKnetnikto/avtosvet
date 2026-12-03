"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartContext";
import { formatPrice, CATEGORIES } from "@/lib/catalog";

export default function ProductClient({ product }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const category = CATEGORIES.find((c) => c.id === product.category);

  const handleAdd = () => {
    add(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="container">
      <nav className="breadcrumbs">
        <Link href="/">Главная</Link> / <Link href="/catalog">Каталог</Link> /{" "}
        <Link href={`/catalog?category=${product.category}`}>{category?.name}</Link> /{" "}
        <span>{product.name}</span>
      </nav>

      <div className="product-page">
        <div className="product-page__img">
          {product.badge && (
            <span className={`product-page__badge product-page__badge--${product.badge}`}>
              {product.badge === "sale" ? "Скидка" : product.badge === "new" ? "Новинка" : "Хит"}
            </span>
          )}
          {product.icon}
        </div>

        <div>
          <h1>{product.name}</h1>
          <p className="product-page__meta">
            Бренд: <b>{product.brand}</b> · Артикул: <b>{product.article}</b>
          </p>
          <p className="product-page__desc">{product.description}</p>

          <div className="product-page__cars">
            {product.cars.map((car) => (
              <span key={car} className="chip">🚗 {car}</span>
            ))}
          </div>

          <div className="product-page__buy">
            <span className="product-page__price">
              {formatPrice(product.price)}
              {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
            </span>
            <button
              className="btn btn--primary"
              onClick={handleAdd}
              disabled={!product.inStock}
            >
              {product.inStock ? (added ? "✓ Добавлено" : "В корзину") : "Нет в наличии"}
            </button>
            {product.inStock ? (
              <span style={{ color: "var(--success)", fontSize: 14 }}>● В наличии</span>
            ) : (
              <span style={{ color: "var(--muted)", fontSize: 14 }}>● Под заказ 14–20 дней</span>
            )}
          </div>

          <table className="specs">
            <tbody>
              {Object.entries(product.specs).map(([key, value]) => (
                <tr key={key}>
                  <td>{key}</td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
