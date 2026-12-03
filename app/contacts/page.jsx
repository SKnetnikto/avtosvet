export const metadata = {
  title: "Контакты — АвтоСвет Про"
};

export default function ContactsPage() {
  return (
    <div className="container">
      <nav className="breadcrumbs">
        <a href="/">Главная</a> / <span>Контакты</span>
      </nav>
      <section className="section" style={{ paddingBottom: 30 }}>
        <h1 className="section__title" style={{ textAlign: "left" }}>Контакты</h1>
        <p className="section__subtitle" style={{ textAlign: "left" }}>
          Ответим на вопросы по подбору, заказу и установке
        </p>
        <div className="contacts-grid" style={{ paddingBottom: 0 }}>
          <div className="contact-card">
            <h3>📍 Адрес</h3>
            <p>г. Москва, ул. Автозаводская, д. 23к8, стр. 1</p>
          </div>
          <div className="contact-card">
            <h3>📞 Телефоны</h3>
            <p><a href="tel:+78001234567">8 (800) 123-45-67</a> — бесплатно по РФ</p>
            <p><a href="tel:+74951234567">+7 (495) 123-45-67</a> — магазин</p>
          </div>
          <div className="contact-card">
            <h3>✉️ Почта</h3>
            <p><a href="mailto:info@avtosvetpro.ru">info@avtosvetpro.ru</a></p>
          </div>
          <div className="contact-card">
            <h3>🕐 Режим работы</h3>
            <p>Пн–Сб: 9:00–20:00</p>
            <p>Вс: 10:00–18:00</p>
          </div>
        </div>
      </section>
      <section className="section section--dark" style={{ borderRadius: "var(--radius)", marginBottom: 68 }}>
        <h2 style={{ fontSize: 22, marginBottom: 18 }}>Не нашли нужную деталь?</h2>
        <p style={{ color: "var(--muted)", marginBottom: 22 }}>
          Позвоните или напишите — подберём оптику по марке, модели и году выпуска авто по
          VIN-коду.
        </p>
        <a href="tel:+78001234567" className="btn btn--primary">Позвонить: 8 (800) 123-45-67</a>
      </section>
    </div>
  );
}
