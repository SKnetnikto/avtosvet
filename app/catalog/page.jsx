import { getProducts } from "@/lib/store";
import CatalogClient from "./CatalogClient";

export const metadata = {
  title: "Каталог товаров — СТО Автосвет, г. Тара",
  description: "Каталог товаров со стеллажа мастерской СТО «Автосвет»: автолампы, провода, реле, оптика, АКБ."
};

export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const products = await getProducts();
  return <CatalogClient products={products} />;
}
