import { notFound } from "next/navigation";
import ProductClient from "./ProductClient";
import { getProduct } from "@/lib/store";

export function generateMetadata({ params }) {
  const product = getProduct(params.id);
  if (!product) return { title: "Товар не найден — АвтоСвет Про" };
  return {
    title: `${product.name} — АвтоСвет Про`,
    description: product.description
  };
}

export default function ProductPage({ params }) {
  const product = getProduct(params.id);
  if (!product) notFound();
  return <ProductClient product={product} />;
}
