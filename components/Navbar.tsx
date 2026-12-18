"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { criarLinkWhatsApp, empresa, navegacao } from "../data/empresa";

const whatsapp = criarLinkWhatsApp();
type Destino = (typeof navegacao)[number]["href"];

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [ativa, setAtiva] = useState<Destino>(navegacao[0].href);
  const cabecalho = useRef<HTMLElement>(null);
  const botaoMenu = useRef<HTMLButtonElement>(null);

  // A seção ativa é a que passa pela faixa logo abaixo da barra fixa.
  useEffect(() => {
    const secoes = navegacao.map(({ href }) => ({
      href,
      elemento: document.getElementById(href.slice(1)),
    }));

    let observador: IntersectionObserver | undefined;

    function observar() {
      observador?.disconnect();
      const altura = window.innerHeight;
      const barra = cabecalho.current?.offsetHeight ?? 80;
      const linha = Math.min(barra + 24, altura - 1);

      function atualizar() {
        let atual: Destino = navegacao[0].href;
        for (const { href, elemento } of secoes) {
          if (elemento && elemento.getBoundingClientRect().top < linha + 1) {
            atual = href;
          }
        }
        setAtiva(atual);
      }

      atualizar();
      observador = new IntersectionObserver(atualizar, {
        rootMargin: `-${linha}px 0px -${altura - linha - 1}px 0px`,
      });
      for (const { elemento } of secoes) {
        if (elemento) observador.observe(elemento);
      }
    }

    observar();
    window.addEventListener("resize", observar);
    return () => {
      observador?.disconnect();
      window.removeEventListener("resize", observar);
    };
  }, []);

  function fecharMenu() {
    setMenuAberto(false);
  }

  function fecharComFoco() {
    fecharMenu();
    botaoMenu.current?.focus({ preventScroll: true });
  }

  // Os eventos só ficam ligados enquanto o menu está aberto.
  useEffect(() => {
    if (!menuAberto) return;

    const desktop = window.matchMedia("(min-width: 64rem)");

    function aoRedimensionar() {
      if (desktop.matches) fecharMenu();
    }

    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === "Escape") {
        fecharMenu();
        botaoMenu.current?.focus({ preventScroll: true });
      }
    }

    function aoMudarFoco(evento: FocusEvent) {
      if (evento.target instanceof Node && !cabecalho.current?.contains(evento.target)) {
        fecharMenu();
      }
    }

    desktop.addEventListener("change", aoRedimensionar);
    document.addEventListener("keydown", aoTeclar);
    document.addEventListener("focusin", aoMudarFoco);
    return () => {
      desktop.removeEventListener("change", aoRedimensionar);
      document.removeEventListener("keydown", aoTeclar);
      document.removeEventListener("focusin", aoMudarFoco);
    };
  }, [menuAberto]);

  return (
    <header ref={cabecalho} className="sticky top-0 z-50 text-white">
      {/* O fundo cobre a página. A barra e o painel ficam acima dele. */}
      <button
        type="button"
        aria-label="Fechar menu pelo fundo"
        tabIndex={-1}
        disabled={!menuAberto}
        onClick={fecharComFoco}
        className={`fixed inset-0 bg-[#0b1124]/40 backdrop-blur-[5px] transition-[opacity,visibility] duration-300 motion-reduce:transition-none lg:hidden ${
          menuAberto ? "opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
      />

      <nav aria-label="Navegação principal" className="relative bg-[var(--primary-dark)]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-10">
          <a href="#inicio" onClick={fecharMenu} className="min-w-0 justify-self-start rounded-sm focus-visible:outline-offset-4">
            <Image
              src="/marca/logo-horizontal.png"
              alt={empresa.nome}
              width={1200}
              height={293}
              sizes="(min-width: 1024px) 216px, (min-width: 640px) 200px, 180px"
              loading="eager"
              className="block h-auto w-[180px] max-w-full sm:w-[200px] lg:w-[216px]"
            />
          </a>

          {/* Desktop — o indicador fica abaixo do link. */}
          <ul className="hidden items-center gap-8 lg:flex">
            {navegacao.map(({ href, nome }) => (
              <li key={href}>
                <a
                  href={href}
                  aria-current={ativa === href ? "location" : undefined}
                  className="relative block py-3 text-sm font-medium transition-colors hover:text-[var(--gold-light)]"
                >
                  {nome}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-1 h-0.5 rounded-full bg-[var(--gold)] transition-transform duration-300 motion-reduce:transition-none ${
                      ativa === href ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 justify-self-end rounded-lg bg-[var(--gold)] px-5 py-3 text-sm font-bold text-[var(--primary-dark)] transition-colors hover:bg-[var(--gold-light)] lg:flex"
          >
            <MessageCircle size={19} aria-hidden="true" />
            WhatsApp
          </a>

          <button
            ref={botaoMenu}
            type="button"
            onClick={() => setMenuAberto((aberto) => !aberto)}
            className="shrink-0 cursor-pointer p-2 text-[var(--gold)] lg:hidden"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            aria-controls="menu-mobile"
          >
            {menuAberto ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* O painel flutua sobre a Hero. A grade anima até a altura natural. */}
        <div
          id="menu-mobile"
          inert={!menuAberto}
          className={`absolute inset-x-0 top-full grid bg-[var(--primary-dark)] transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none lg:hidden ${
            menuAberto ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-white/10 px-6 py-6">
              <ul className="flex flex-col gap-1">
                {navegacao.map(({ href, nome }, indice) => (
                  <li
                    key={href}
                    style={{ transitionDelay: menuAberto ? `${indice * 35}ms` : "0ms" }}
                    className={`transition-[opacity,transform] duration-200 motion-reduce:transition-none ${
                      menuAberto ? "opacity-100" : "-translate-y-1 opacity-0"
                    }`}
                  >
                    <a
                      href={href}
                      onClick={fecharMenu}
                      aria-current={ativa === href ? "location" : undefined}
                      className="flex items-center py-3 text-base font-medium hover:text-[var(--gold-light)]"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-0.5 rounded-full bg-[var(--gold)] transition-[width,margin] duration-300 motion-reduce:transition-none ${
                          ativa === href ? "mr-3 w-5" : "mr-0 w-0"
                        }`}
                      />
                      {nome}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={fecharMenu}
                className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-[var(--gold)] px-5 py-3 font-bold text-[var(--primary-dark)]"
              >
                <MessageCircle size={20} aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
