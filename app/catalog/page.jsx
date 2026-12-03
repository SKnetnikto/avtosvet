import CatalogClient from "./CatalogClient";
import { getProducts } from "@/lib/store";

export const metadata = {
  title: "Каталог — АвтоСвет Про",
  description: "Каталог автосвета: фары, фонари, противотуманная оптика, LED и ксенон."
};

export default function CatalogPage() {
  const products = getProducts();
  return <CatalogClient products={products} />;
}
