import Link from "next/link";
import Reveal from "@/components/Reveal";
import SparkCanvas from "@/components/SparkCanvas";
import CountUp from "@/components/CountUp";
import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/store";

const HIGHLIGHTS = [
  { icon: "⚡", title: "Автоэлектрика любой сложности", text: "Диагностика, проводка, генераторы, стартеры, сигнализации — найдём и устраним причину, а не симптом." },
  { icon: "💡", title: "Профиль — автосвет", text: "Фары, фонари, ПТФ, ксенон и LED: установка, подключение, регулировка света по прибору." },
  { icon: "🧰", title: "Мини-магазин при мастерской", text: "Стеллаж с автолампами, проводами, реле и клеммами — всё нужное под рукой, без ожидания доставки." },
  { icon: "🤝", title: "Мастер = владелец", text: "Никаких менеджеров и очередей: с вашим авто работает один человек, и он же отвечает за результат." }
];

const STEPS = [
  { title: "Звонок или визит", text: "Рассказываете, что не так — называем примерную цену и время." },
  { title: "Диагностика", text: "Находим реальную причину неисправности и согласовываем итоговую стоимость." },
  { title: "Ремонт", text: "Работаем аккуратно, при необходимости подбираем лампы и комплектующие из каталога." },
  { title: "Проверка и гарантия", text: "Показываем результат, проверяем всё на месте. На работу — гарантия." }
];

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = (await getProducts()).slice(0, 4);

  return (
    <>
      <section className="hero--sto">
        <SparkCanvas />
        <div className="container hero__inner">
          <div>
            <div className="hero__badges">
              <span className="badge">Ремонт автоэлектрики</span>
              <span className="badge">Профиль: автосвет</span>
              <span className="badge">Мини-магазин запчастей</span>
            </div>
            <p className="hero__greeting">СТО «Автосвет» · работает с 2015 года</p>
            <h1>
              Ваши фары и электрика — <span className="accent text-glow">в надёжных руках</span>
            </h1>
            <span className="hero__city">📍 г. Тара, Омская область</span>
            <p>
              Небольшая мастерская, где автоэлектрикой и светом занимается мастер-профессионал.
              Диагностика, ремонт проводки, установка и регулировка света, а также стеллаж
              автоламп и комплектующих прямо в мастерской.
            </p>
            <div className="hero__buttons">
              <Link href="/services" className="btn btn--primary">Услуги и цены</Link>
              <Link href="/lamp-picker" className="btn btn--ghost">🤖 Подобрать лампу</Link>
            </div>
            <div className="stats-row">
              <div><strong><CountUp to={10} suffix=" лет" /></strong><span>опыт работы</span></div>
              <div><strong><CountUp to={3000} suffix="+" /></strong><span>выполненных заказов</span></div>
              <div><strong><CountUp to={6} /></strong><span>направлений услуг</span></div>
            </div>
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
          <Reveal>
            <h2 className="section__title">Что мы делаем</h2>
            <p className="section__subtitle">Мастерская полного цикла по электрике и свету</p>
          </Reveal>
          <div className="info-grid">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal key={h.title} delay={i * 90}>
                <div className="info-card glow-hover" style={{ height: "100%" }}>
                  <span className="info-card__icon">{h.icon}</span>
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container about-grid">
          <Reveal>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 32px)", marginBottom: 14 }}>
              Мастерская, где мастер отвечает лично
            </h2>
            <p style={{ color: "var(--muted)", marginBottom: 18 }}>
              СТО «Автосвет» — небольшая мастерская в Таре. Здесь нет потока и конвейера:
              владелец сам принимает автомобиль, сам диагностирует, сам ремонтирует. Такой
              формат позволяет держать честные цены и отвечать за каждую машину.
            </p>
            <p style={{ color: "var(--muted)", marginBottom: 24 }}>
              В помещении работает торговый стеллаж: автолампы всех ходовых цоколей, провода,
              клеммы, реле и предохранители. Заменили лампу на новую за те же 10 минут, что
              заняла установка.
            </p>
            <div className="steps">
              {STEPS.map((s) => (
                <div className="step" key={s.title}>
                  <div className="step__num" />
                  <div>
                    <h4>{s.title}</h4>
                    <p>{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/contacts" className="btn btn--primary" style={{ marginTop: 24 }}>
              Записаться на диагностику
            </Link>
          </Reveal>
          <Reveal delay={150}>
            <div className="about-visual">
              🔧
              <div className="about-visual__badge glass">
                Работаем на совесть: сначала диагностика и честная смета, потом ремонт.
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <h2 className="section__title">Из нашего каталога</h2>
            <p className="section__subtitle">
              Товары, которые есть на стеллаже в мастерской — продажа без предзаказа
            </p>
          </Reveal>
          <div className="catalog-grid">
            {products.map((p) => (
              <Reveal key={p.id}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <Link href="/catalog" className="btn btn--outline">Весь каталог →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
