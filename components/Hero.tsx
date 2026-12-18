import { ArrowRight } from "lucide-react";
import { empresa } from "../data/empresa";
import Grafico from "./Grafico";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="hero-background flex min-h-[calc(100svh-5rem)] items-center overflow-hidden"
    >
      {/* Container principal */}

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-6 py-12 sm:gap-8 sm:py-16 lg:grid-cols-2 lg:gap-6 lg:px-10 lg:py-28">

        {/* Conteúdo esquerdo */}

        <div className="relative z-10 flex flex-col items-start">

          {/* Identificação da empresa */}

          <div className="mb-6 flex items-center gap-4 sm:mb-8">
            <span className="h-px w-12 bg-[var(--gold)]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-dark)] sm:text-sm">
              {empresa.nome}
            </span>
          </div>

          {/* Título principal */}

          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight text-[var(--primary-dark)] sm:text-5xl xl:text-6xl">
            Sua empresa cresce.
            <br />
            A Prospera cuida
            <br />

            <span className="text-[var(--gold-dark)]">
              da contabilidade.
            </span>
          </h1>

          {/* Descrição */}

          <p className="mt-6 max-w-lg sm:mt-8 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
            Da abertura da empresa à gestão tributária,
            conte com orientação contábil em cada etapa.
          </p>

          {/* Botões de ação */}

          <div className="mt-7 flex w-full flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">

            {/* Botão principal */}

            <a
              href="#contato"
              className="group flex items-center justify-center gap-3 rounded-lg bg-[var(--primary-dark)] px-6 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[var(--primary)]"
            >
              Falar com um especialista

              <ArrowRight
                size={20}
                className="text-[var(--gold)] transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />
            </a>

            {/* Botão secundário */}

            <a
              href="#servicos"
              className="flex items-center justify-center rounded-lg border border-[var(--primary-dark)] px-6 py-4 text-sm font-semibold text-[var(--primary-dark)] transition-colors duration-300 hover:bg-[var(--primary-dark)] hover:text-white"
            >
              Nossos serviços
            </a>

          </div>
        </div>

        {/* Conteúdo direito — gráfico animado */}

        <div className="relative flex w-full items-center justify-center lg:scale-105">
          <Grafico />
        </div>

      </div>
    </section>
  );
}