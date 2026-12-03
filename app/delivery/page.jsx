export const metadata = {
  title: "Доставка и оплата — АвтоСвет Про"
};

const METHODS = [
  { icon: "🏬", title: "Самовывоз", text: "Бесплатно, из магазина в день заказа. Проверка товара при получении." },
  { icon: "🛵", title: "Курьер по городу", text: "400 ₽, доставка в день заказа при оформлении до 15:00." },
  { icon: "🚚", title: "По России", text: "СДЭК, Почта России, Деловые Линии — от 1 дня, от 350 ₽." },
  { icon: "💳", title: "Оплата", text: "Наличные, карты, СБП, безнал для юрлиц. Оплата при получении." }
];

export default function DeliveryPage() {
  return (
    <div className="container">
      <nav className="breadcrumbs">
        <a href="/">Главная</a> / <span>Доставка и оплата</span>
      </nav>
      <section className="section" style={{ paddingBottom: 40 }}>
        <h1 className="section__title" style={{ textAlign: "left" }}>Доставка и оплата</h1>
        <p className="section__subtitle" style={{ textAlign: "left" }}>
          Отправляем заказы ежедневно, упаковываем в жёсткую тару
        </p>
        <div className="info-grid">
          {METHODS.map((m) => (
            <div className="info-card" key={m.title}>
              <span className="info-card__icon">{m.icon}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="section section--dark" style={{ borderRadius: "var(--radius)", marginBottom: 68 }}>
        <h2 className="section__title" style={{ textAlign: "left" }}>Гарантия и возврат</h2>
        <div className="info-grid">
          <div className="info-card">
            <span className="info-card__icon">🛡️</span>
            <h3>Гарантия до 12 месяцев</h3>
            <p>На всю оптику и лампы. Обмен без вопросов при производственном браке.</p>
          </div>
          <div className="info-card">
            <span className="info-card__icon">↩️</span>
            <h3>Возврат 14 дней</h3>
            <p>Если деталь не подошла — вернём деньги при сохранении упаковки.</p>
          </div>
          <div className="info-card">
            <span className="info-card__icon">📦</span>
            <h3>Проверка при получении</h3>
            <p>Вскрывайте посылку при курьере или в пункте выдачи — повреждения заменим сразу.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
