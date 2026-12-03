import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Контакты — СТО Автосвет, г. Тара",
  description: "Адрес, телефон и режим работы СТО «Автосвет» в г. Тара Омской области."
};

const CONTACTS = [
  { icon: "📍", title: "Адрес", text: "г. Тара, Омская область. Точный адрес уточняйте по телефону — мастерская в арендуемом помещении." },
  { icon: "📞", title: "Телефон", text: "+7 (900) 000-00-00 — звоните, отвечает сам мастер." },
  { icon: "🕐", title: "Режим работы", text: "Пн–Сб: 9:00–19:00, Вс — по договорённости." },
  { icon: "✉️", title: "Почта", text: "sto-autosvet@yandex.ru — для вопросов по каталогу и сотрудничеству." }
];

export default function ContactsPage() {
  return (
    <div className="container section">
      <h1 className="text-glow">Контакты</h1>
      <p className="catalog-hint">
        СТО «Автосвет» — небольшая мастерская: работает один мастер, он же владелец. Никаких менеджеров
        и очередей — по телефону вы сразу попадёте к специалисту.
      </p>

      <div className="contacts-grid">
        {CONTACTS.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <div className="contact-card glass glow-hover">
              <span className="contact-card__icon">{c.icon}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <div className="info-card glass section--dark">
          <h3>Как всё устроено</h3>
          <p>
            Мастерская работает в арендуемом помещении, поэтому приём авто — по предварительной записи
            по телефону. Приезжайте, мастер осмотрит автомобиль, назовёт точную цену и сроки.
          </p>
          <p>
            В помещении есть <b>стеллаж с ходовыми товарами</b>: автолампы, провода, реле, предохранители
            и другие мелочи для ремонта. Смотрите <Link href="/catalog">каталог</Link> — продажа при визите.
          </p>
          <a href="tel:+79000000000" className="btn btn--primary">📞 Позвонить мастеру</a>
        </div>
      </Reveal>
    </div>
  );
}
