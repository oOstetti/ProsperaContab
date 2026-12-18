"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import {
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";

import { equipe, type Profissional } from "../data/equipe";
import { criarLinkWhatsApp } from "../data/empresa";

import ModalProfissional from "./ModalProfissional";

/* ==========================================
   COMPONENTE PRINCIPAL
========================================== */

export default function Sobre() {

  /* Profissional selecionado */

  const [selecionado, setSelecionado] =
    useState<Profissional | null>(null);

  /* Controle da animação de entrada */

  const [visivel, setVisivel] = useState(false);

  /* Referência da seção */

  const secaoRef = useRef<HTMLElement>(null);

  /* ==========================================
     DETECÇÃO DE VISIBILIDADE
  ========================================== */

  useEffect(() => {
    const secao = secaoRef.current;

    if (!secao) return;

    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true);

          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(secao);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sobre"
      ref={secaoRef}
      className={`sobre-background overflow-hidden ${
        visivel ? "sobre-visivel" : ""
      }`}
    >

      {/* ====================================
          CÍRCULOS DECORATIVOS
      ==================================== */}

      <div
        aria-hidden="true"
        className="sobre-circulos sobre-circulos-esquerda"
      />

      <div
        aria-hidden="true"
        className="sobre-circulos sobre-circulos-direita"
      />

      {/* ====================================
          CONTAINER PRINCIPAL
      ==================================== */}

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-2 items-end gap-x-3 px-2 lg:grid-cols-[1fr_1.4fr_1fr] lg:gap-0 lg:px-0">

        {/* ====================================
            CONTEÚDO CENTRAL
        ==================================== */}

        <div className="sobre-conteudo relative z-10 col-span-2 flex flex-col items-center self-center px-4 pt-16 pb-12 text-center lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:py-32">

          {/* Identificação da seção */}

          <div className="mb-8 flex items-center gap-3 sm:gap-4">

            <span className="h-px w-6 bg-[var(--gold)] sm:w-10" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--gold-light)]">
              Sobre a Prospera
            </span>

            <span className="h-px w-6 bg-[var(--gold)] sm:w-10" />

          </div>

          {/* Título principal */}

          <h2 className="text-[clamp(1.875rem,9.3vw,2.25rem)] font-bold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl">

            Contabilidade feita

            <br />

            <span className="text-[var(--gold-light)]">
              de perto.
            </span>

          </h2>

          {/* Descrição institucional */}

          <p className="mt-8 max-w-lg text-base leading-relaxed text-gray-200 xl:text-lg">

            Na Prospera, ouvimos suas dúvidas e ajudamos você
            a tomar decisões sobre sua empresa e sua vida
            financeira.

          </p>

          {/* Botão de atendimento */}

          <a
            href={criarLinkWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 flex items-center gap-3 rounded-lg bg-[var(--gold-light)] px-7 py-4 text-sm font-bold text-[var(--primary-dark)] transition-colors hover:bg-[var(--gold)]"
          >

            Fale com nossa equipe

            <ArrowRight
              size={20}
              className="transition-transform motion-safe:group-hover:translate-x-1"
            />

          </a>

        </div>

        {/* ====================================
            PROFISSIONAIS
        ==================================== */}

        {equipe.map((pessoa, index) => (

          <div
            key={pessoa.id}
            className={`relative min-w-0 self-stretch pb-7 lg:row-start-1 lg:h-[560px] lg:self-end lg:pb-0 xl:h-[620px] ${
              index === 0
                ? "sobre-esquerda lg:col-start-1"
                : "sobre-direita lg:col-start-3"
            }`}
          >

            {/* ====================================
                ÁREA DA FOTOGRAFIA
            ==================================== */}

            <div className="relative h-[min(68vw,340px)] lg:h-full">

              {/* Iluminação dourada */}

              <div
                aria-hidden="true"
                className="sobre-iluminacao"
              />

              {/* Ajuste individual das fotografias */}

              <div
                className={`absolute inset-0 origin-bottom ${
                  pessoa.id === 2
                    ? "max-sm:scale-[1.10] sm:max-lg:scale-[1.06]"
                    : ""
                }`}
              >

                <Image
                  src={pessoa.foto}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 58vw, 30vw"
                  className="sobre-foto object-contain object-bottom"
                />

              </div>

            </div>

            {/* ====================================
                INFORMAÇÕES DO PROFISSIONAL
            ==================================== */}

            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setSelecionado(pessoa)}
              className="group relative z-10 flex w-full cursor-pointer flex-col items-center text-center focus-visible:outline-[var(--gold-light)] lg:absolute lg:bottom-10 lg:px-2"
            >

              {/* Nome */}

              <span className="font-[family-name:var(--font-playfair)] text-base font-bold text-white transition-colors group-hover:text-[var(--gold-light)] max-[360px]:min-h-12 sm:text-lg lg:text-2xl">

                {pessoa.nome}

              </span>

              {/* Cargo */}

              <span className="mt-1 text-xs font-medium text-[var(--gold-light)] max-[390px]:min-h-8 lg:text-sm">

                {pessoa.cargo}

              </span>

              {/* Link para biografia */}

              <span className="mt-3 flex items-center gap-1 text-xs text-gray-200 group-hover:text-white">

                {/* Desktop e tablet */}

                <span className="max-sm:hidden">
                  Conheça minha trajetória
                </span>

                {/* Mobile */}

                <span className="sm:hidden">
                  Ver trajetória
                </span>

                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                />

              </span>

            </button>

          </div>

        ))}

      </div>

      {/* ====================================
          MODAL DO PROFISSIONAL
      ==================================== */}

      {selecionado && (

        <ModalProfissional
          profissional={selecionado}
          fechar={() => setSelecionado(null)}
        />

      )}

    </section>
  );
}