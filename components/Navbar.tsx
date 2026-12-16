"use client";

import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

const links = [
  { nome: "Início", href: "#inicio" },
  { nome: "Nossos Serviços", href: "#servicos" },
  { nome: "Sobre nós", href: "#sobre" },
  { nome: "Contato", href: "#contato" },
];

const whatsapp = "https://wa.me/5544991374760";

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[var(--primary-dark)] text-white">

      <nav
        aria-label="Navegação principal"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10"
      >

        {/* Logo */}

        <a
          href="#inicio"
          className="flex flex-col items-start"
          onClick={() => setMenuAberto(false)}
        >
          <span className="font-[family-name:var(--font-playfair)] text-2xl font-bold tracking-[0.15em] text-[var(--gold)]">
            PROSPERA
          </span>

          <span className="text-xs text-gray-300">
            Consultoria e Assessoria Contábil
          </span>
        </a>

        {/* Menu Desktop */}

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium transition-colors duration-300 hover:text-[var(--gold)]"
              >
                {link.nome}
              </a>
            </li>
          ))}
        </ul>

        {/* Botão WhatsApp Desktop */}

        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 justify-self-end rounded-lg bg-[var(--gold)] px-5 py-3 text-sm font-bold text-[var(--primary-dark)] transition-colors duration-300 hover:bg-[var(--gold-light)] lg:flex"
        >
          <MessageCircle size={19} />

          WhatsApp
        </a>

        {/* Botão Menu Mobile */}

        <button
          type="button"
          onClick={() => setMenuAberto(!menuAberto)}
          className="cursor-pointer p-2 text-[var(--gold)] lg:hidden"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          aria-controls="menu-mobile"
        >
          {menuAberto ? <X size={28} /> : <Menu size={28} />}
        </button>

      </nav>

      {/* Menu Mobile */}

      <div
        id="menu-mobile"
        className={`border-t border-white/10 px-6 py-6 lg:hidden ${
          menuAberto ? "block" : "hidden"
        }`}
      >
        <ul className="flex flex-col gap-5">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuAberto(false)}
                className="block text-base font-medium transition-colors hover:text-[var(--gold)]"
              >
                {link.nome}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuAberto(false)}
          className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 font-bold text-[var(--primary-dark)]"
        >
          <MessageCircle size={20} />

          WhatsApp
        </a>
      </div>

    </header>
  );
}