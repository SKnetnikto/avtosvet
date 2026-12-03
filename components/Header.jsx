"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Главная" },
  { href: "/services", label: "Услуги и цены" },
  { href: "/catalog", label: "Каталог" },
  { href: "/lamp-picker", label: "🤖 Подбор ламп" },
  { href: "/contacts", label: "Контакты" }
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="header__top">
          <span>🔧 СТО «Автосвет» · г. Тара, Омская область</span>
          <span>🕐 Пн–Сб: 9:00–19:00 · 📞 <a href="tel:+79000000000">+7 (900) 000-00-00</a></span>
        </div>
        <div className="header__main">
          <Link href="/" className="logo" onClick={() => setOpen(false)}>
            <span className="logo__icon logo__icon--lamp">💡</span>
            <span>СТО <em>Автосвет</em></span>
          </Link>

          <nav className={`nav ${open ? "is-open" : ""}`} onClick={() => setOpen(false)}>
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className={pathname === l.href ? "is-active" : ""}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="header__actions">
            <Link href="/lamp-picker" className="btn btn--outline btn--small">Подобрать лампу</Link>
            <a href="tel:+79000000000" className="header__phone">+7 (900) 000-00-00</a>
            <button className="burger" onClick={() => setOpen(!open)} aria-label="Меню">
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
