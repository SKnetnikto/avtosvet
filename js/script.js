const PRODUCTS = [
  {
    id: 1,
    category: "headlights",
    tag: "Передняя фара",
    name: "Фара передняя LED Kia Rio 2017–2020 (правая)",
    meta: "Kia Rio IV • Depo • артикул 311-11AX-LD-E",
    price: "9 850 ₽",
    old: "11 400 ₽",
    icon: "💡"
  },
  {
    id: 2,
    category: "headlights",
    tag: "Передняя фара",
    name: "Фара передняя галогенная Volkswagen Polo (левая)",
    meta: "VW Polo sedan 2011–2018 • артикул 6R1941006",
    price: "7 300 ₽",
    old: null,
    icon: "🔷"
  },
  {
    id: 3,
    category: "taillights",
    tag: "Задний фонарь",
    name: "Фонарь задний Toyota Camry 2018–2021 (правый)",
    meta: "LED • оригинал Toyota • артикул 81561-06D40",
    price: "14 200 ₽",
    old: null,
    icon: "🔴"
  },
  {
    id: 4,
    category: "taillights",
    tag: "Задний фонарь",
    name: "Фонарь задний Lada Vesta (левый)",
    meta: "Автосвет • артикул 8450030-1",
    price: "3 150 ₽",
    old: "3 700 ₽",
    icon: "🟥"
  },
  {
    id: 5,
    category: "fog",
    tag: "Противотуманная фара",
    name: "ПТФ Hyundai Creta 2016–2021 (комплект)",
    meta: "Левая + правая • Depo • артикул 432-2024L/LD",
    price: "4 400 ₽",
    old: null,
    icon: "🌫️"
  },
  {
    id: 6,
    category: "fog",
    tag: "Противотуманная фара",
    name: "ПТФ универсальная круглой формы 90 мм (12В)",
    meta: "Стекло + корпус • подходит для большинства авто",
    price: "1 290 ₽",
    old: "1 550 ₽",
    icon: "⚪"
  },
  {
    id: 7,
    category: "lamps",
    tag: "LED-лампы",
    name: "LED-лампы H4 Osram Night Breaker LED (2 шт.)",
    meta: "6000K • +200% яркости • срок службы до 5 лет",
    price: "6 900 ₽",
    old: null,
    icon: "🔆"
  },
  {
    id: 8,
    category: "lamps",
    tag: "Ксенон",
    name: "Ксеноновые лампы D1S 4300K Shinewin (2 шт.)",
    meta: "35Вт • соответствие стандарту ECE R98",
    price: "2 450 ₽",
    old: "2 900 ₽",
    icon: "⚡"
  }
];

const grid = document.getElementById("catalogGrid");
const filters = document.getElementById("filters");

function renderProducts(filter) {
  const visible = PRODUCTS.filter(p => filter === "all" || p.category === filter);
  grid.innerHTML = visible.map(p => `
    <article class="product" data-category="${p.category}">
      <div class="product__img">${p.icon}</div>
      <span class="product__tag">${p.tag}</span>
      <h3 class="product__name">${p.name}</h3>
      <p class="product__meta">${p.meta}</p>
      <div class="product__bottom">
        <div class="product__price">
          ${p.old ? `<span class="product__old">${p.old}</span>` : ""}${p.price}
        </div>
        <button class="btn btn--primary product__btn" data-product="${p.name}">Заказать</button>
      </div>
    </article>
  `).join("") || `<p class="catalog__empty">Товары не найдены</p>`;
}

renderProducts("all");

filters.addEventListener("click", e => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  filters.querySelectorAll(".filter").forEach(f => f.classList.remove("is-active"));
  btn.classList.add("is-active");
  renderProducts(btn.dataset.filter);
});

/* Мобильное меню */
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => nav.classList.toggle("is-open"));
nav.addEventListener("click", e => {
  if (e.target.tagName === "A") nav.classList.remove("is-open");
});

/* Плавная прокрутка по кнопкам */
document.querySelectorAll("[data-scroll]").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = document.querySelector(btn.dataset.scroll);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  });
});

/* Кнопка "Заказать" — подставляет товар в форму и скроллит к ней */
grid.addEventListener("click", e => {
  const btn = e.target.closest("[data-product]");
  if (!btn) return;
  const form = document.getElementById("orderForm");
  form.car.value = btn.dataset.product;
  document.getElementById("order").scrollIntoView({ behavior: "smooth" });
});

/* Маска телефона: оставляем только цифры и плюс */
const phoneInput = document.querySelector("#orderForm input[name='phone']");
phoneInput.addEventListener("input", () => {
  let value = phoneInput.value.replace(/[^\d+]/g, "");
  if (value.indexOf("+") > 0) value = "+" + value.replace(/\+/g, "");
  phoneInput.value = value;
});

/* Отправка формы */
const form = document.getElementById("orderForm");
const success = document.getElementById("formSuccess");

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.name;
  const phone = form.phone;
  let valid = true;

  [name, phone].forEach(field => {
    const empty = field.value.trim().length < 2;
    field.classList.toggle("is-error", empty);
    if (empty) valid = false;
  });

  if (!valid) return;

  success.hidden = false;
  form.reset();
  setTimeout(() => { success.hidden = true; }, 6000);
});
