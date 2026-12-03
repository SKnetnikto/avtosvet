"use client";

import Link from "next/link";
import { formatPrice, CATEGORIES } from "@/lib/catalog";
import { useCart } from "./CartContext";

export default function ProductCard({ product }) {
  const { add } = useCart();
  const category = CATEGORIES.find((c) => c.id === product.category);

  return (
    <article className="product-card">
      {product.badge && (
        <span className={`product-card__badge product-card__badge--${product.badge}`}>
          {product.badge === "sale" ? "Скидка" : product.badge === "new" ? "Новинка" : "Хит"}
        </span>
      )}
      <Link href={`/product/${product.id}`} className="product-card__img" aria-label={product.name}>
        {product.icon}
      </Link>
      <span className="product-card__category">{category?.name}</span>
      <Link href={`/product/${product.id}`} className="product-card__name">
        {product.name}
      </Link>
      <p className="product-card__meta">
        {product.brand} · арт. {product.article}
      </p>
      <p className={`product-card__stock ${product.inStock ? "" : "product-card__stock--no"}`}>
        {product.inStock ? "● В наличии" : "● Под заказ"}
      </p>
      <div className="product-card__bottom">
        <div>
          {product.oldPrice && <s className="product-card__old">{formatPrice(product.oldPrice)}</s>}
          <span className="product-card__price">{formatPrice(product.price)}</span>
        </div>
        <button
          className="btn btn--primary btn--small"
          onClick={() => add(product.id)}
          disabled={!product.inStock}
        >
          В корзину
        </button>
      </div>
    </article>
  );
}
