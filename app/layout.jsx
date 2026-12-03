import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";

export const metadata = {
  title: "АвтоСвет Про — фары, фонари, LED-оптика для вашего авто",
  description:
    "Интернет-магазин автосвета: передние и задние фары, противотуманная оптика, LED- и ксеноновые лампы. Доставка по России, гарантия 12 месяцев."
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
