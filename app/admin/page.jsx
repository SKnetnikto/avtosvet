"use client";

import { useEffect, useState } from "react";

const STATUS_LABELS = {
  new: "Новый",
  confirmed: "Подтверждён",
  shipped: "Отправлен",
  done: "Выполнен",
  cancelled: "Отменён"
};

export default function AdminPage() {
  const [token, setToken] = useState(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [tab, setTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem("admin_token");
    if (stored) setToken(stored);
  }, []);

  useEffect(() => {
    if (!token) return;
    fetch("/api/admin/products", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data) => Array.isArray(data) && setProducts(data));
    fetch("/api/admin/orders", { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((data) => Array.isArray(data) && setOrders(data));
  }, [token]);

  const login = async (e) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (res.ok) {
      const { token: newToken } = await res.json();
      sessionStorage.setItem("admin_token", newToken);
      setToken(newToken);
    } else {
      setLoginError("Неверный пароль");
    }
  };

  const logout = () => {
    sessionStorage.removeItem("admin_token");
    setToken(null);
  };

  const updateProduct = (id, field, value) => {
    setProducts(products.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const saveProducts = async () => {
    const res = await fetch("/api/admin/products", {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(products.map((p) => ({ ...p, price: Number(p.price) || 0 })))
    });
    if (res.ok) {
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    }
  };

  const addProduct = () => {
    const nextId = Math.max(0, ...products.map((p) => p.id)) + 1;
    setProducts([
      ...products,
      {
        id: nextId,
        name: "Новый товар",
        category: "headlights",
        brand: "",
        article: "",
        price: 0,
        icon: "💡",
        inStock: true,
        cars: [],
        description: "",
        specs: {}
      }
    ]);
  };

  const changeStatus = async (id, status) => {
    setOrders(orders.map((o) => (o.id === id ? { ...o, status } : o)));
    await fetch("/api/admin/orders", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id, status })
    });
  };

  if (!token) {
    return (
      <div className="container admin">
        <form className="filters admin-login" onSubmit={login}>
          <h1 style={{ marginBottom: 18, fontSize: 24 }}>Панель управления</h1>
          {loginError && <p className="form-error">{loginError}</p>}
          <input
            type="password"
            placeholder="Пароль администратора"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" className="btn btn--primary btn--wide" style={{ marginTop: 12 }}>
            Войти
          </button>
          <p className="form-note">
            Пароль по умолчанию — admin123. Смените его через переменную окружения
            ADMIN_PASSWORD.
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="container admin">
      <div className="admin-toolbar">
        <h1 style={{ fontSize: 26 }}>Панель управления</h1>
        <div style={{ display: "flex", gap: 10 }}>
          <button
            className={`btn btn--small ${tab === "products" ? "btn--primary" : "btn--ghost"}`}
            onClick={() => setTab("products")}
          >
            Товары ({products.length})
          </button>
          <button
            className={`btn btn--small ${tab === "orders" ? "btn--primary" : "btn--ghost"}`}
            onClick={() => setTab("orders")}
          >
            Заказы ({orders.length})
          </button>
          <button className="btn btn--ghost btn--small" onClick={logout}>Выйти</button>
        </div>
      </div>

      {tab === "products" && (
        <>
          <div className="admin-actions">
            <button className="btn btn--primary btn--small" onClick={addProduct}>+ Добавить товар</button>
            <button className="btn btn--outline btn--small" onClick={saveProducts}>Сохранить изменения</button>
            {saved && <span style={{ color: "var(--success)", alignSelf: "center" }}>✓ Сохранено</span>}
          </div>
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Название</th>
                  <th>Категория</th>
                  <th>Бренд</th>
                  <th>Артикул</th>
                  <th>Цена, ₽</th>
                  <th>Наличие</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>
                      <input
                        style={{ minWidth: 260 }}
                        value={p.name}
                        onChange={(e) => updateProduct(p.id, "name", e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        style={{ width: 120 }}
                        value={p.category}
                        onChange={(e) => updateProduct(p.id, "category", e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        style={{ width: 110 }}
                        value={p.brand}
                        onChange={(e) => updateProduct(p.id, "brand", e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        style={{ width: 130 }}
                        value={p.article}
                        onChange={(e) => updateProduct(p.id, "article", e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="number"
                        style={{ width: 100 }}
                        value={p.price}
                        onChange={(e) => updateProduct(p.id, "price", e.target.value)}
                      />
                    </td>
                    <td>
                      <input
                        type="checkbox"
                        checked={!!p.inStock}
                        onChange={(e) => updateProduct(p.id, "inStock", e.target.checked)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === "orders" && (
        <div>
          {!orders.length && <p className="catalog-empty">Заказов пока нет</p>}
          {orders.map((o) => (
            <div className="order-row" key={o.id}>
              <div className="order-row__head">
                <strong>Заказ №{o.id}</strong>
                <span>{new Date(o.createdAt).toLocaleString("ru-RU")}</span>
                <strong>{o.total?.toLocaleString("ru-RU")} ₽</strong>
              </div>
              <p style={{ marginBottom: 6 }}>
                {o.customer?.name} · {o.customer?.phone}
                {o.customer?.city && ` · ${o.customer.city}`}
                {o.customer?.comment && ` · ${o.customer.comment}`}
              </p>
              <p className="order-row__items">
                {o.items?.map((i) => `${i.name} × ${i.qty}`).join("; ")}
              </p>
              <div style={{ marginTop: 10 }}>
                <select
                  className="status-select"
                  value={o.status}
                  onChange={(e) => changeStatus(o.id, e.target.value)}
                >
                  {Object.entries(STATUS_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>{label}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
