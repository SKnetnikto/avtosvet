import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const SETTINGS_FILE = path.join(DATA_DIR, "settings.json");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");

const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;
const USE_REDIS = Boolean(REDIS_URL && REDIS_TOKEN);

const KEYS = {
  products: "sto:products",
  settings: "sto:settings",
  upload: (name) => `sto:upload:${name}`
};

async function redisGet(key) {
  try {
    const res = await fetch(`${REDIS_URL}/get/${encodeURIComponent(key)}`, {
      headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
      cache: "no-store"
    });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.result === "string" ? data.result : null;
  } catch {
    return null;
  }
}

async function redisSet(key, value) {
  const res = await fetch(`${REDIS_URL}/set/${encodeURIComponent(key)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
      "Content-Type": "text/plain"
    },
    body: value
  });
  if (!res.ok) {
    throw new Error(`Не удалось сохранить данные в облачное хранилище (${res.status})`);
  }
}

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

export async function getProducts() {
  if (USE_REDIS) {
    const raw = await redisGet(KEYS.products);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch {}
    }
    return readJson(PRODUCTS_FILE, []);
  }
  return readJson(PRODUCTS_FILE, []);
}

export async function getProduct(id) {
  const products = await getProducts();
  return products.find((p) => String(p.id) === String(id)) || null;
}

export async function saveProducts(products) {
  if (USE_REDIS) {
    await redisSet(KEYS.products, JSON.stringify(products));
    return;
  }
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
      "Отвечай предельно кратко, без лишних слов. Ответь СТРОГО в формате JSON без markdown: " +
      '{"base":"цоколь","power":"мощность Вт","voltage":"напряжение В","type":"галоген/LED/ксенон","alternatives":["аналог 1","аналог 2"],"notes":"краткие рекомендации по установке на русском"}. ' +
      "Если данных недостаточно, верни JSON с полем notes, где объясни, что уточнить."
  }
};

export async function getSettings() {
  let stored = {};
  if (USE_REDIS) {
    const raw = await redisGet(KEYS.settings);
    if (raw) {
      try {
        stored = JSON.parse(raw);
      } catch {}
    }
  } else {
    stored = readJson(SETTINGS_FILE, {});
  }
  return {
    ...DEFAULT_SETTINGS,
    ...stored,
    ai: { ...DEFAULT_SETTINGS.ai, ...(stored.ai || {}) }
  };
}

export async function saveSettings(settings) {
  if (USE_REDIS) {
    await redisSet(KEYS.settings, JSON.stringify(settings));
    return;
  }
  writeJson(SETTINGS_FILE, settings);
}

function sanitizeName(name) {
  return path.basename(String(name || "")).replace(/[^a-zA-Z0-9._-]/g, "");
}

export async function saveUpload(name, dataUrl) {
  const safeName = sanitizeName(name);
  if (!safeName) throw new Error("Некорректное имя файла");
  if (USE_REDIS) {
    await redisSet(KEYS.upload(safeName), dataUrl);
    return;
  }
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  const [, base64] = dataUrl.split(",");
  fs.writeFileSync(path.join(UPLOADS_DIR, safeName), Buffer.from(base64, "base64"));
}

export async function getUpload(name) {
  const safeName = sanitizeName(name);
  if (!safeName) return null;
  if (USE_REDIS) {
    const stored = await redisGet(KEYS.upload(safeName));
    if (stored) return stored;
  }
  const file = path.join(UPLOADS_DIR, safeName);
  if (!file.startsWith(UPLOADS_DIR) || !fs.existsSync(file)) return null;
  const ext = path.extname(safeName).toLowerCase();
  const types = {
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif"
  };
  if (!types[ext]) return null;
  return `data:${types[ext]};base64,${fs.readFileSync(file).toString("base64")}`;
}
