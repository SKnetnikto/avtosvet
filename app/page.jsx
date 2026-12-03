import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/store";

export default function HomePage() {
  const products = getProducts();
  const popular = products.filter((p) => p.badge || p.oldPrice).slice(0, 8);

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <div>
            <span className="badge">Более 5 000 позиций в наличии</span>
            <h1>
              Автосвет, который делает дорогу <span className="accent">безопаснее</span>
            </h1>
            <p>
              Передние и задние фары, противотуманная оптика, LED- и ксеноновые лампы для
              легковых и грузовых автомобилей. Подберём деталь под ваш VIN за 5 минут.
            </p>
            <div className="hero__buttons">
              <Link href="/catalog" className="btn btn--primary">Перейти в каталог</Link>
              <Link href="/contacts" className="btn btn--ghost">Бесплатная консультация</Link>
            </div>
            <ul className="hero__stats">
              <li><strong>10 лет</strong><span>на рынке автосвета</span></li>
              <li><strong>12 мес.</strong><span>гарантия на товар</span></li>
              <li><strong>от 1 дня</strong><span>доставка по РФ</span></li>
            </ul>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <div className="beam beam--1" />
            <div className="beam beam--2" />
            <div className="hero__car">🚗</div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section__title">Популярные товары</h2>
          <p className="section__subtitle">Хиты продаж, новинки и товары со скидкой</p>
          <div className="catalog-grid">
            {popular.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <Link href="/catalog" className="btn btn--outline">Смотреть весь каталог &rarr;</Link>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <h2 className="section__title">Почему выбирают нас</h2>
          <div className="info-grid" style={{ paddingTop: 34 }}>
            <div className="info-card">
              <span className="info-card__icon">🔍</span>
              <h3>Точный подбор</h3>
              <p>Найдём деталь по VIN, марке и модели — без ошибок совместимости.</p>
            </div>
            <div className="info-card">
              <span className="info-card__icon">✅</span>
              <h3>Оригинал и надёжные аналоги</h3>
              <p>Hella, Bosch, Osram, Depo, Автосвет — с сертификатами и гарантией.</p>
            </div>
            <div className="info-card">
              <span className="info-card__icon">🚚</span>
              <h3>Быстрая доставка</h3>
              <p>По городу — в день заказа, по России — от 1 дня через СДЭК и Почту РФ.</p>
            </div>
            <div className="info-card">
              <span className="info-card__icon">🛠️</span>
              <h3>Установка на месте</h3>
              <p>Собственный сервис: замена, регулировка света, полировка фар.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
