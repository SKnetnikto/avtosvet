"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CATEGORIES, categoryById, formatPrice } from "@/lib/catalog";
import Reveal from "@/components/Reveal";

export default function CatalogClient({ products }) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [onlyStock, setOnlyStock] = useState(false);

  const counts = useMemo(() => {
    const map = { all: products.length };
    products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (onlyStock && !p.inStock) return false;
      if (!q) return true;
      const haystack = [p.name, p.description, categoryById(p.category)?.name || "", Object.values(p.specs || {}).join(" ")]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [products, category, query, onlyStock]);

  return (
    <div className="container section">
      <div className="catalog-top">
        <div>
          <h1 className="text-glow">Каталог товаров</h1>
          <p>
            Товары со стеллажа мастерской — продажа при визите. Онлайн-заказа нет: позвоните или приезжайте,
            мастер подберёт и установит на месте.
          </p>
        </div>
        <Link href="/lamp-picker" className="btn btn--outline">
          🤖 Не знаете, что нужно? Подбор ламп
        </Link>
      </div>

      <div className="catalog-toolbar">
        <input
          className="search"
          type="search"
          placeholder="Поиск: H4, реле, провод…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <label className="stock-toggle">
          <input type="checkbox" checked={onlyStock} onChange={(e) => setOnlyStock(e.target.checked)} />
          Только в наличии
        </label>
      </div>

      <div className="catalog-layout">
        <aside className="filters">
          <div className="filter-group">
            <button
              className={`filter-btn ${category === "all" ? "is-active" : ""}`}
              onClick={() => setCategory("all")}
            >
              Все товары <span className="chip">{counts.all || 0}</span>
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                className={`filter-btn ${category === c.id ? "is-active" : ""}`}
                onClick={() => setCategory(c.id)}
              >
                {c.icon} {c.name} <span className="chip">{counts[c.id] || 0}</span>
              </button>
            ))}
          </div>
        </aside>

        <div>
          {filtered.length === 0 ? (
            <div className="catalog-empty">
              <p>Ничего не найдено. Попробуйте изменить фильтры или поиск.</p>
              <p>Нет нужной детали? Мы её закажем — звоните: <a href="tel:+79000000000">+7 (900) 000-00-00</a></p>
            </div>
          ) : (
            <div className="catalog-grid">
              {filtered.map((p, i) => (
                <Reveal key={p.id} delay={Math.min(i, 6) * 60}>
                  <article className="product-card glow-hover">
                    <Link href={`/product/${p.id}`} className="product-card__img" aria-label={p.name}>
                      {p.photos && p.photos[0] ? (
                        <img src={p.photos[0]} alt={p.name} loading="lazy" />
                      ) : (
                        <span>{p.icon || "📦"}</span>
                      )}
                    </Link>
                    <span className="product-card__category">{categoryById(p.category)?.name || "Товар"}</span>
                    <Link href={`/product/${p.id}`} className="product-card__name">
                      {p.name}
                    </Link>
                    <p className={`product-card__stock ${p.inStock ? "" : "product-card__stock--no"}`}>
                      {p.inStock ? "● Есть в наличии" : "● Под заказ"}
                    </p>
                    <div className="product-card__bottom">
                      <span className="product-card__price">{formatPrice(p.price)}</span>
                      <Link href={`/product/${p.id}`} className="btn btn--ghost btn--small">
                        Подробнее
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
