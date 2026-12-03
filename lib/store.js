import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf8");
}

export function getProducts() {
  return readJson(PRODUCTS_FILE, []);
}

export function getProduct(id) {
  return getProducts().find((p) => String(p.id) === String(id)) || null;
}

export function saveProducts(products) {
  writeJson(PRODUCTS_FILE, products);
}

const DEFAULT_SETTINGS = {
  ai: {
    baseUrl: "",
    apiKey: "",
    model: "",
    systemPrompt:
      "Ты — эксперт по автосвету и автоэлектрике СТО «Автосвет» (г. Тара Омской области). " +
      "Пользователь сообщает марку, модель, год автомобиля, тип светового прибора и, если известен, VIN. " +
      "Определи, какая автолампа (цоколь, мощность, напряжение, тип) нужна этому автомобилю для указанного прибора. " +
      "Ответь СТРОГО в формате JSON без markdown: " +
      '{"base":"цоколь","power":"мощность Вт","voltage":"напряжение В","type":"галоген/LED/ксенон","alternatives":["аналог 1","аналог 2"],"notes":"краткие рекомендации по установке на русском"}. ' +
      "Если данных недостаточно, верни JSON с полем notes, где объясни, что уточнить."
  }
};

export function getSettings() {
  const stored = readJson(SETTINGS_FILE, {});
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    ai: { ...DEFAULT_SETTINGS.ai, ...(stored.ai || {}) }
  };
}

export function saveSettings(settings) {
  writeJson(SETTINGS_FILE, settings);
}
