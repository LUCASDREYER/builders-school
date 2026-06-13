"use client";

import { useState } from "react";

const MENU = [
  { label: "Home", href: "#" },
  { label: "Admissões", href: "#admissoes" },
  {
    label: "Vida escolar",
    items: [
      { label: "Apoio e bem estar docente", href: "#vida" },
      { label: "Programa para as Familias", href: "#vida" },
      { label: "Recreação de férias", href: "#vida" },
      { label: "Blog", href: "#blog" },
    ],
  },
  {
    label: "Ensino",
    items: [
      { label: "Educação infantil", href: "#ensino" },
      { label: "Ensino Fundamental Anos Iniciais", href: "#ensino" },
      { label: "Ensino Fundamental Anos Finais", href: "#ensino" },
      { label: "Ensino Médio", href: "#ensino" },
      { label: "Builders Extra", href: "#ensino" },
    ],
  },
  {
    label: "Sobre",
    items: [
      { label: "Sobre", href: "#sobre" },
      { label: "Metodologia", href: "#metodologia" },
    ],
  },
  {
    label: "Atendimento",
    items: [
      { label: "Contato", href: "#contato" },
      { label: "Agende uma visita", href: "#contato" },
      { label: "Trabalhe conosco", href: "#contato" },
    ],
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#" className="logo" aria-label="Builders School — Home">
          Builders<span>School</span>
        </a>

        <nav className={`main-nav ${open ? "open" : ""}`} aria-label="Navegação principal">
          <ul>
            {MENU.map((item) =>
              item.items ? (
                <li key={item.label} className="has-dropdown">
                  <button type="button" aria-haspopup="true">
                    {item.label} <span aria-hidden="true">▾</span>
                  </button>
                  <ul className="dropdown">
                    {item.items.map((sub) => (
                      <li key={sub.label}>
                        <a href={sub.href} onClick={() => setOpen(false)}>
                          {sub.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.label}>
                  <a href={item.href} onClick={() => setOpen(false)}>
                    {item.label}
                  </a>
                </li>
              )
            )}
          </ul>
          <div className="lang-switch" aria-label="Idioma">
            <a href="#" aria-current="true">PT</a>
            <span aria-hidden="true">|</span>
            <a href="#">EN</a>
          </div>
        </nav>

        <button
          className="menu-toggle"
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}
