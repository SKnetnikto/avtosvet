import Link from "next/link";
import { formatPrice, categoryById } from "@/lib/catalog";

export default function ProductCard({ product }) {
  const photo = product.photos && product.photos[0];

  return (
    <article className="product-card">
      <Link href={`/product/${product.id}`} className="product-card__img" aria-label={product.name}>
        {photo ? (
          <img src={photo} alt={product.name} loading="lazy" />
        ) : (
          <span>{product.icon || "📦"}</span>
        )}
      </Link>
      <span className="product-card__category">{categoryById(product.category)?.name || "Товар"}</span>
      <Link href={`/product/${product.id}`} className="product-card__name">
        {product.name}
      </Link>
      <p className={`product-card__stock ${product.inStock ? "" : "product-card__stock--no"}`}>
        {product.inStock ? "● Есть в наличии" : "● Под заказ"}
      </p>
      <div className="product-card__bottom">
        <span className="product-card__price">{formatPrice(product.price)}</span>
        <Link href={`/product/${product.id}`} className="btn btn--ghost btn--small">
          Подробнее
        </Link>
      </div>
    </article>
  );
}
