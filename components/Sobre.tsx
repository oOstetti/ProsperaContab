"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { equipe, type Profissional } from "../data/equipe";
import { criarLinkWhatsApp } from "../data/empresa";
import ModalProfissional from "./ModalProfissional";

export default function Sobre() {

  const [selecionado, setSelecionado] =
    useState<Profissional | null>(null);

  const [visivel, setVisivel] = useState(false);

  const secaoRef = useRef<HTMLElement>(null);

  /* Detectar quando a seção entrar na tela */

  useEffect(() => {
    const elemento = secaoRef.current;

    if (!elemento) return;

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

    observer.observe(elemento);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="sobre"
      ref={secaoRef}
      className={`sobre-background relative overflow-hidden ${
        visivel ? "sobre-visivel" : ""
      }`}
    >

      {/* Elementos decorativos */}

      <div
        aria-hidden="true"
        className="sobre-circulos sobre-circulos-esquerda"
      />

      <div
        aria-hidden="true"
        className="sobre-circulos sobre-circulos-direita"
      />

      {/* Container principal */}

      <div className="relative mx-auto grid max-w-[1600px] grid-cols-2 items-end lg:grid-cols-[1fr_1.4fr_1fr]">

        {/* Conteúdo central */}

        <div className="sobre-conteudo relative z-10 col-span-2 flex flex-col items-center self-center px-6 py-20 text-center lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:px-4 lg:py-32">

          {/* Identificação */}

          <div className="mb-8 flex items-center gap-4">

            <span className="h-px w-10 bg-[var(--gold)]" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--gold-light)]">
              Sobre a Prospera
            </span>

            <span className="h-px w-10 bg-[var(--gold)]" />

          </div>

          {/* Título */}

          <h2 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl">

            Contabilidade feita

            <br />

            <span className="text-[var(--gold-light)]">
              de perto.
            </span>

          </h2>

          {/* Descrição */}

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
              className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
            />

          </a>

        </div>

        {/* Profissionais */}

        {equipe.map((profissional, index) => (

          <div
            key={profissional.id}
            className={`sobre-profissional relative h-80 w-full sm:h-[420px] lg:row-start-1 lg:h-[560px] xl:h-[620px] ${
              index === 0
                ? "sobre-esquerda lg:col-start-1"
                : "sobre-direita lg:col-start-3"
            }`}
          >

            {/* Iluminação */}

            <div className="sobre-iluminacao" />

            {/* Fotografia */}

            <Image
              src={profissional.foto}
              alt={profissional.nome}
              fill
              sizes="(max-width: 1023px) 50vw, 30vw"
              className="sobre-foto object-contain object-bottom"
            />

            {/* Nome e cargo */}

            <button
              type="button"
              onClick={() => setSelecionado(profissional)}
              aria-haspopup="dialog"
              className="group absolute inset-x-0 bottom-6 z-10 flex cursor-pointer flex-col items-center px-2 text-center lg:bottom-10"
            >

              <span className="font-[family-name:var(--font-playfair)] text-lg font-bold text-white transition-colors group-hover:text-[var(--gold-light)] lg:text-2xl">

                {profissional.nome}

              </span>

              <span className="mt-1 text-xs font-medium text-[var(--gold-light)] lg:text-sm">

                {profissional.cargo}

              </span>

              <span className="mt-3 flex items-center gap-1 text-xs text-gray-200 transition-colors group-hover:text-white">

                Conheça minha trajetória

                <ArrowUpRight size={15} />

              </span>

            </button>

          </div>
        ))}

      </div>

      {/* Modal dinâmico */}

      {selecionado && (
        <ModalProfissional
          profissional={selecionado}
          fechar={() => setSelecionado(null)}
        />
      )}

    </section>
  );
}