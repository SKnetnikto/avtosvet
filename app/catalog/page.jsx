import { getProducts } from "@/lib/store";
import CatalogClient from "./CatalogClient";

export const metadata = {
  title: "Каталог товаров — СТО Автосвет, г. Тара",
  description: "Каталог товаров со стеллажа мастерской СТО «Автосвет»: автолампы, провода, реле, оптика, АКБ."
};

export default function CatalogPage() {
  const products = getProducts();
  return <CatalogClient products={products} />;
}
