"use client";

import { useState } from "react";
import Link from "next/link";
import { categoryById, formatPrice } from "@/lib/catalog";

export default function ProductClient({ product }) {
  const photos = product.photos && product.photos.length ? product.photos : [];
  const [active, setActive] = useState(0);
  const category = categoryById(product.category);
  const specs = product.specs && Object.keys(product.specs).length ? product.specs : null;

  return (
    <div className="container section product-page">
      <p className="breadcrumbs">
        <Link href="/">Главная</Link> / <Link href="/catalog">Каталог</Link> /{" "}
        <span>{product.name}</span>
      </p>

      <div className="about-grid">
        <div className="gallery glass">
          {photos.length ? (
            <>
              <div className="gallery__main">
                <img src={photos[active]} alt={product.name} />
              </div>
              {photos.length > 1 && (
                <div className="gallery__thumbs">
                  {photos.map((src, i) => (
                    <button
                      key={src + i}
                      className={`gallery__thumb ${i === active ? "is-active" : ""}`}
                      onClick={() => setActive(i)}
                      aria-label={`Фото ${i + 1}`}
                    >
                      <img src={src} alt={`${product.name} — фото ${i + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="gallery__main">{product.icon || "📦"}</div>
          )}
        </div>

        <div className="info-card glass">
          <span className="product-card__category">
            {category ? `${category.icon} ${category.name}` : "Товар"}
          </span>
          <h1 className="text-glow">{product.name}</h1>
          <p className={`product-card__stock ${product.inStock ? "" : "product-card__stock--no"}`}>
            {product.inStock ? "● Есть в наличии на стеллаже мастерской" : "● Под заказ — привезём под вас"}
          </p>
          <p className="product-page__desc">{product.description}</p>
          <p className="product-page__price">Цена: <b>{formatPrice(product.price)}</b></p>

          <div className="product-cta">
            <a href="tel:+79000000000" className="btn btn--primary">📞 Позвонить, чтобы купить</a>
            <Link href="/lamp-picker" className="btn btn--ghost">Не подходит? Подберём лампу</Link>
          </div>
          <p className="form-note">
            Продажа при визите в мастерскую: г. Тара, Омская область. Доставка по городу — по договорённости.
          </p>
        </div>
      </div>

      {specs && (
        <div className="section">
          <h2>Характеристики</h2>
          <div className="specs glass">
            {Object.entries(specs).map(([key, value]) => (
              <div key={key} className="specs__row">
                <span>{key}</span>
                <b>{value}</b>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="section">
        <div className="info-card glass glow-hover">
          <h3>Установим и подключим</h3>
          <p>
            Купили у нас — установим на месте. Работаем с автосветом, автоэлектрикой и дополнительным
            оборудованием. Смотрите <Link href="/services">цены на услуги</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
