"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES } from "@/lib/catalog";

const SORTS = {
  popular: { label: "По популярности", fn: (a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0) || a.id - b.id },
  cheap: { label: "Сначала дешёвые", fn: (a, b) => a.price - b.price },
  expensive: { label: "Сначала дорогие", fn: (a, b) => b.price - a.price },
  name: { label: "По названию", fn: (a, b) => a.name.localeCompare(b.name, "ru") }
};

function Catalog({ products }) {
  const params = useSearchParams();
  const [category, setCategory] = useState(params.get("category") || "all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("popular");
  const [inStockOnly, setInStockOnly] = useState(false);

  const counts = useMemo(() => {
    const map = { all: products.length };
    products.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, [products]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products
      .filter((p) => category === "all" || p.category === category)
      .filter((p) => !inStockOnly || p.inStock)
      .filter(
        (p) =>
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.article.toLowerCase().includes(q) ||
          p.cars.some((c) => c.toLowerCase().includes(q))
      )
      .sort(SORTS[sort].fn);
  }, [products, category, query, sort, inStockOnly]);

  return (
    <div className="container">
      <nav className="breadcrumbs">
        <a href="/">Главная</a> / <span>Каталог</span>
      </nav>

      <div className="catalog-layout">
        <aside className="filters">
          <h3>Категории</h3>
          <div className="filter-group">
            <button
              className={`filter-btn ${category === "all" ? "is-active" : ""}`}
              onClick={() => setCategory("all")}
            >
              🗂️ Все товары <span className="count">{counts.all || 0}</span>
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                className={`filter-btn ${category === c.id ? "is-active" : ""}`}
                onClick={() => setCategory(c.id)}
              >
                {c.icon} {c.name} <span className="count">{counts[c.id] || 0}</span>
              </button>
            ))}
          </div>
          <h3>Наличие</h3>
          <label className="stock-toggle">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            Только в наличии
          </label>
        </aside>

        <div>
          <div className="catalog-toolbar">
            <div className="search">
              <input
                type="text"
                placeholder="Поиск: название, бренд, артикул, авто…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <select className="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              {Object.entries(SORTS).map(([key, s]) => (
                <option key={key} value={key}>{s.label}</option>
              ))}
            </select>
          </div>

          <div className="catalog-grid">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
            {!visible.length && (
              <p className="catalog-empty">
                {query ? `По запросу «${query}» ничего не найдено` : "Товары не найдены"}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CatalogClient({ products }) {
  return (
    <Suspense fallback={<div className="container" style={{ padding: 60 }}>Загрузка…</div>}>
      <Catalog products={products} />
    </Suspense>
  );
}
