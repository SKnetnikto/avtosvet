"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "./CartContext";

const LINKS = [
  { href: "/", label: "Главная" },
  { href: "/catalog", label: "Каталог" },
  { href: "/delivery", label: "Доставка" },
  { href: "/contacts", label: "Контакты" }
];

export default function Header() {
  const pathname = usePathname();
  const { count, ready } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="header__top">
          <span>🚚 Доставка по всей России от 1 дня</span>
          <span>🕐 Пн–Сб: 9:00–20:00 · ✉️ info@avtosvetpro.ru</span>
        </div>
        <div className="header__main">
          <Link href="/" className="logo" onClick={() => setOpen(false)}>
            <span className="logo__icon">💡</span>
            <span>АвтоСвет<em>Про</em></span>
          </Link>

          <nav className={`nav ${open ? "is-open" : ""}`} onClick={() => setOpen(false)}>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={pathname === l.href ? "is-active" : ""}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <a href="tel:+78001234567" className="header__phone">8 (800) 123-45-67</a>
            <Link href="/cart" className="cart-link" title="Корзина">
              <span style={{ fontSize: 24 }}>🛒</span>
              {ready && count > 0 && <span className="cart-link__badge">{count}</span>}
            </Link>
            <button className="burger" onClick={() => setOpen(!open)} aria-label="Меню">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
