"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/components/CartContext";
import { formatPrice } from "@/lib/catalog";

export default function CheckoutPage() {
  const { items, clear, ready } = useCart();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "", comment: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  const entries = Object.entries(items)
    .map(([id, qty]) => ({ product: products.find((p) => String(p.id) === id), qty }))
    .filter((e) => e.product);
  const total = entries.reduce((sum, e) => sum + e.product.price * e.qty, 0);

  const setField = (field) => (e) => {
    setForm({ ...form, [field]: e.target.value });
    if (errors[field]) setErrors({ ...errors, [field]: null });
  };

  const submit = async (e) => {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = true;
    if (form.phone.replace(/\D/g, "").length < 10) errs.phone = true;
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { name: form.name, phone: form.phone, email: form.email, city: form.city, comment: form.comment },
          items: entries.map((e) => ({
            id: e.product.id,
            name: e.product.name,
            price: e.product.price,
            qty: e.qty
          })),
          total
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Ошибка");
      setOrderId(data.id);
      setStatus("done");
      clear();
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="container cart-empty">
        <span className="icon">✅</span>
        <h1 style={{ marginBottom: 12, color: "var(--text)" }}>Заказ №{orderId} принят!</h1>
        <p style={{ marginBottom: 24 }}>
          Менеджер перезвонит вам в течение 15 минут для подтверждения.
        </p>
        <Link href="/catalog" className="btn btn--primary">Вернуться в каталог</Link>
      </div>
    );
  }

  if (!ready) {
    return <div className="container" style={{ padding: 60 }}>Загрузка…</div>;
  }

  if (!entries.length) {
    return (
      <div className="container cart-empty">
        <span className="icon">🛒</span>
        <h1 style={{ marginBottom: 12, color: "var(--text)" }}>Корзина пуста</h1>
        <p style={{ marginBottom: 24 }}>Добавьте товары, чтобы оформить заказ.</p>
        <Link href="/catalog" className="btn btn--primary">Перейти в каталог</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <nav className="breadcrumbs">
        <Link href="/">Главная</Link> / <Link href="/cart">Корзина</Link> / <span>Оформление</span>
      </nav>

      <div className="form-page">
        <h1 style={{ marginBottom: 22 }}>Оформление заказа</h1>

        {status === "error" && (
          <p className="form-error">Не удалось отправить заказ. Попробуйте ещё раз.</p>
        )}

        <form onSubmit={submit} novalidate="novalidate">
          <div className="form-grid">
            <input
              type="text"
              placeholder="Ваше имя *"
              value={form.name}
              onChange={setField("name")}
              className={errors.name ? "is-error" : ""}
            />
            <input
              type="tel"
              placeholder="Телефон: +7 (___) ___-__-__ *"
              value={form.phone}
              onChange={setField("phone")}
              className={errors.phone ? "is-error" : ""}
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={setField("email")}
            />
            <input
              type="text"
              placeholder="Город доставки"
              value={form.city}
              onChange={setField("city")}
            />
            <textarea
              className="full"
              placeholder="Комментарий к заказу (марка, модель, год авто)"
              value={form.comment}
              onChange={setField("comment")}
            />
          </div>

          <div className="cart-summary">
            <div>
              К оплате: <span className="cart-summary__total"><span>{formatPrice(total)}</span></span>
            </div>
            <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
              {status === "sending" ? "Отправляем…" : "Подтвердить заказ"}
            </button>
          </div>
          <p className="form-note">
            Оплата при получении: наличные, карта, СБП. Менеджер согласует удобный способ.
          </p>
        </form>
      </div>
    </div>
  );
}
