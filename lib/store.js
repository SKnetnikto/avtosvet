import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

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

export function getOrders() {
  return readJson(ORDERS_FILE, []);
}

export function addOrder(order) {
  const orders = getOrders();
  const id = orders.length ? Math.max(...orders.map((o) => o.id)) + 1 : 1;
  const record = {
    id,
    createdAt: new Date().toISOString(),
    status: "new",
    ...order
  };
  orders.push(record);
  writeJson(ORDERS_FILE, orders);
  return record;
}

export function updateOrderStatus(id, status) {
  const orders = getOrders();
  const order = orders.find((o) => o.id === Number(id));
  if (!order) return null;
  order.status = status;
  writeJson(ORDERS_FILE, orders);
  return order;
}
