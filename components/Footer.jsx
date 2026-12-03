import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="logo" style={{ marginBottom: 12 }}>
              <span className="logo__icon">💡</span>
              <span>АвтоСвет<em>Про</em></span>
            </div>
            <p>Магазин автосвета: фары, фонари, LED- и ксеноновые лампы. Работаем с 2015 года.</p>
          </div>
          <div>
            <h4>Каталог</h4>
            <Link href="/catalog?category=headlights">Передние фары</Link>
            <Link href="/catalog?category=taillights">Задние фонари</Link>
            <Link href="/catalog?category=fog">Противотуманные</Link>
            <Link href="/catalog?category=lamps">LED и ксенон</Link>
          </div>
          <div>
            <h4>Покупателям</h4>
            <Link href="/delivery">Доставка и оплата</Link>
            <Link href="/contacts">Контакты</Link>
            <Link href="/admin">Панель управления</Link>
          </div>
          <div>
            <h4>Связь</h4>
            <a href="tel:+78001234567">8 (800) 123-45-67</a>
            <a href="mailto:info@avtosvetpro.ru">info@avtosvetpro.ru</a>
            <p>г. Москва, ул. Автозаводская, д. 23к8</p>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} АвтоСвет Про — магазин автосвета</span>
          <span>Работаем для вашей безопасности на дороге</span>
        </div>
      </div>
    </footer>
  );
}
