export const CATEGORIES = [
  { id: "headlights", name: "Передние фары", icon: "💡" },
  { id: "taillights", name: "Задние фонари", icon: "🔴" },
  { id: "fog", name: "Противотуманные", icon: "🌫️" },
  { id: "lamps", name: "LED и ксенон", icon: "⚡" },
  { id: "accessories", name: "Аксессуары", icon: "🧰" }
];

export function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}
