import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "СТО Автосвет — ремонт автоэлектрики и автосвета, г. Тара",
  description:
    "СТО «Автосвет» в г. Тара Омской области: ремонт автоэлектрики, генераторов, стартеров, проводки, света и оптики. Подбор автоламп с помощью ИИ, каталог товаров со стеллажа мастерской."
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
