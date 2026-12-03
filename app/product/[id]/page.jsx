import { notFound } from "next/navigation";
import { getProduct } from "@/lib/store";
import ProductClient from "./ProductClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const product = await getProduct(params.id);
  if (!product) return { title: "Товар не найден — СТО Автосвет" };
  return {
    title: `${product.name} — СТО Автосвет, г. Тара`,
    description: product.description
  };
}

export default async function ProductPage({ params }) {
  const product = await getProduct(params.id);
  if (!product) notFound();
  return <ProductClient product={product} />;
}
