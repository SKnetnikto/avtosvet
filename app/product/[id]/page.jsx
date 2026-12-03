import { notFound } from "next/navigation";
import { getProduct, getProducts } from "@/lib/store";
import ProductClient from "./ProductClient";

export function generateStaticParams() {
  return getProducts().map((p) => ({ id: String(p.id) }));
}

export function generateMetadata({ params }) {
  const product = getProduct(params.id);
  if (!product) return { title: "Товар не найден — СТО Автосвет" };
  return {
    title: `${product.name} — СТО Автосвет, г. Тара`,
    description: product.description
  };
}

export default function ProductPage({ params }) {
  const product = getProduct(params.id);
  if (!product) notFound();
  return <ProductClient product={product} />;
}
