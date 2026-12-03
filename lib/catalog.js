export const CATEGORIES = [
  {
    id: "lamps",
    name: "Автолампы",
    icon: "💡",
    specFields: [
      { key: "Цоколь", placeholder: "H4, P21W, W5W…" },
      { key: "Тип", placeholder: "Галоген / LED / Ксенон" },
      { key: "Мощность, Вт", placeholder: "60/55" },
      { key: "Напряжение, В", placeholder: "12" },
      { key: "Цветовая температура, K", placeholder: "4300" },
      { key: "Яркость, лм", placeholder: "1500" },
      { key: "В упаковке, шт", placeholder: "2" }
    ]
  },
  {
    id: "wires",
    name: "Провода и клеммы",
    icon: "🔌",
    specFields: [
      { key: "Сечение, мм²", placeholder: "0.75" },
      { key: "Длина, м", placeholder: "5" },
      { key: "Материал", placeholder: "Медь" },
      { key: "Цвет", placeholder: "Красный" }
    ]
  },
  {
    id: "relays",
    name: "Реле и предохранители",
    icon: "⚙️",
    specFields: [
      { key: "Номинал, А", placeholder: "30" },
      { key: "Напряжение, В", placeholder: "12" },
      { key: "Тип", placeholder: "Нормально разомкнутое" },
      { key: "В упаковке, шт", placeholder: "1" }
    ]
  },
  {
    id: "optics",
    name: "Оптика и фонари",
    icon: "🔦",
    specFields: [
      { key: "Сторона", placeholder: "Левая / Правая / Универсальная" },
      { key: "Тип", placeholder: "Галоген / LED" },
      { key: "Совместимость", placeholder: "Lada Vesta 2015–2021" },
      { key: "Материал", placeholder: "Поликарбонат" }
    ]
  },
  {
    id: "batteries",
    name: "АКБ и зарядное",
    icon: "🔋",
    specFields: [
      { key: "Ёмкость, А·ч", placeholder: "60" },
      { key: "Пусковой ток, А", placeholder: "540" },
      { key: "Полярность", placeholder: "Прямая / Обратная" },
      { key: "Напряжение, В", placeholder: "12" }
    ]
  },
  {
    id: "other",
    name: "Прочее",
    icon: "🧰",
    specFields: []
  }
];

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || null;
}

export function formatPrice(value) {
  if (value === null || value === undefined || value === "") return "Цену уточняйте";
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}
