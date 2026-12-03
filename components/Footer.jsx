import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="logo" style={{ marginBottom: 12 }}>
              <span className="logo__icon">💡</span>
              <span>СТО <em>Автосвет</em></span>
            </div>
            <p>
              Ремонт автоэлектрики и автосвета в Таре. Мастер и владелец — один человек,
              поэтому за качество отвечает лично.
            </p>
          </div>
          <div>
            <h4>Услуги</h4>
            <Link href="/services">Ремонт автоэлектрики</Link>
            <Link href="/services">Свет и оптика</Link>
            <Link href="/services">Установка оборудования</Link>
            <Link href="/lamp-picker">Подбор автоламп</Link>
          </div>
          <div>
            <h4>Покупателям</h4>
            <Link href="/catalog">Каталог товаров</Link>
            <Link href="/contacts">Контакты</Link>
            <Link href="/admin">Панель управления</Link>
          </div>
          <div>
            <h4>Связь</h4>
            <a href="tel:+79000000000">+7 (900) 000-00-00</a>
            <a href="mailto:sto-autosvet@yandex.ru">sto-autosvet@yandex.ru</a>
            <p>г. Тара, Омская область</p>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} СТО «Автосвет» — автоэлектрика и автосвет, г. Тара</span>
          <span>Свет, которому доверяют</span>
        </div>
      </div>
    </footer>
  );
}
