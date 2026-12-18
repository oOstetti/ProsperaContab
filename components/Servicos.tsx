"use client";

import { useState } from "react";
import { Plus, ArrowUpRight } from "lucide-react";

import { servicos, type Servico } from "../data/servicos";
import { criarLinkWhatsApp } from "../data/empresa";
import Ilustracao from "./Ilustracao";

/* ==========================================
   CONFIGURAÇÕES
========================================== */

const categorias = [
  {
    id: "PJ",
    nome: "Pessoa Jurídica",
    descricao:
      "Da abertura da empresa à folha de pagamento, conte com orientação para cada etapa do seu negócio.",
  },
  {
    id: "PF",
    nome: "Pessoa Física",
    descricao:
      "Do Imposto de Renda à regularização do CPF, tenha clareza e tranquilidade para cuidar das suas obrigações fiscais.",
  },
] as const;

/* ==========================================
   COMPONENTE PRINCIPAL
========================================== */

export default function Servicos() {

  const [categoria, setCategoria] =
    useState<Servico["categoria"]>("PJ");

  const [servicoAberto, setServicoAberto] =
    useState<number | null>(1);

  /* Filtragem dos serviços */

  const servicosFiltrados = servicos.filter(
    (servico) => servico.categoria === categoria
  );

  /* Informações da categoria selecionada */

  const categoriaAtual = categorias.find(
    (item) => item.id === categoria
  );

  /* Troca de categoria */

  function trocarCategoria(novaCategoria: Servico["categoria"]) {
    if (novaCategoria === categoria) return;

    setCategoria(novaCategoria);

    const primeiroServico = servicos.find(
      (servico) => servico.categoria === novaCategoria
    );

    setServicoAberto(primeiroServico?.id ?? null);
  }

  /* Abrir e fechar serviço */

  function alternarServico(id: number) {
    setServicoAberto((anterior) =>
      anterior === id ? null : id
    );
  }

  return (
    <section
      id="servicos"
      className="bg-white py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-6 lg:gap-20 min-h-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-10 ">

        {/* ====================================
            COLUNA ESQUERDA
        ==================================== */}

        <div className="flex min-w-0 flex-col items-start">

          {/* Identificação */}

          <div className="mb-7 flex items-center gap-4">

            <span className="h-px w-12 bg-[var(--gold)]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-dark)] sm:text-sm">
              Soluções contábeis
            </span>

          </div>

          {/* Título */}

          <h2 className="text-4xl font-bold tracking-tight text-[var(--primary-dark)] sm:text-5xl">
            Nossos serviços
          </h2>

          {/* Filtros */}

          <div
            role="group"
            aria-label="Categoria de serviços"
            className="relative mt-10 grid w-full max-w-sm grid-cols-2"
          >

            {categorias.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => trocarCategoria(item.id)}
                aria-pressed={categoria === item.id}
                className={`cursor-pointer pb-3 text-center text-sm transition-colors duration-300 sm:text-base ${
                  categoria === item.id
                    ? "font-bold text-[var(--primary-dark)]"
                    : "font-medium text-[var(--muted)] hover:text-[var(--gold-dark)]"
                }`}
              >
                {item.nome}
              </button>
            ))}

            {/* Indicador deslizante */}

            <span
              aria-hidden="true"
              className={`absolute bottom-0 left-0 h-[3px] w-1/2 rounded-full bg-[var(--gold-dark)] transition-transform duration-500 ease-in-out motion-reduce:transition-none ${
                categoria === "PJ"
                  ? "translate-x-0"
                  : "translate-x-full"
              }`}
            />

          </div>

          {/* Descrição dinâmica */}

          <p
            key={categoria}
            className="servicos-entrada mt-8 max-w-md text-base leading-relaxed text-[var(--muted)] sm:text-lg"
          >
            {categoriaAtual?.descricao}
          </p>

          {/* Ilustração dinâmica */}

          <div className="hidden w-full lg:block">
            <Ilustracao categoria={categoria} />
          </div>

        </div>

        {/* ====================================
            COLUNA DIREITA
        ==================================== */}

        <div
          key={categoria}
          className="servicos-entrada min-w-0"
        >

          {servicosFiltrados.map((servico) => {

            const Icone = servico.icone;

            const aberto = servicoAberto === servico.id;

            const linkWhatsApp = criarLinkWhatsApp(
              `Olá! Gostaria de saber mais sobre o serviço de ${servico.titulo}.`
            );

            return (
              <article
                key={servico.id}
                className={`border-b transition-colors duration-300 ${
                  aberto
                    ? "rounded-xl border-transparent bg-[#FAF6ED]"
                    : "border-[#E8DFC8] bg-transparent"
                }`}
              >

                {/* Título do serviço */}

                <h3>
                  <button
                    type="button"
                    onClick={() => alternarServico(servico.id)}
                    aria-expanded={aberto}
                    aria-controls={`servico-${servico.id}`}
                    className="group flex w-full cursor-pointer items-center gap-4 px-4 py-6 text-left sm:px-7 sm:py-7 active:bg-[var(--gold-light)]/15"
                  >

                    <Icone
                      size={26}
                      strokeWidth={1.6}
                      className="shrink-0 text-[var(--gold-dark)]"
                    />

                    <span className="flex-1 font-[family-name:var(--font-manrope)] text-base font-bold text-[var(--primary-dark)] transition-colors duration-300 group-hover:text-[var(--gold-dark)] sm:text-lg">
                      {servico.titulo}
                    </span>

                    <Plus
                      size={24}
                      className={`shrink-0 text-[var(--gold-dark)] transition-transform duration-300 motion-reduce:transition-none ${
                        aberto ? "rotate-45" : "rotate-0"
                      }`}
                    />

                  </button>
                </h3>

                {/* Accordion animado */}

                <div
                  id={`servico-${servico.id}`}
                  aria-hidden={!aberto}
                  className={`grid transition-[grid-template-rows,opacity] duration-[350ms] ease-in-out motion-reduce:transition-none ${
                    aberto
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >

                  <div className="min-h-0 overflow-hidden">

                    <div className="px-4 pb-7 sm:px-7">

                      {/* Descrição */}

                      <p className="text-sm leading-relaxed text-[var(--primary)] sm:text-base">
                        {servico.descricao}
                      </p>

                      {/* WhatsApp */}

                      <a
                        href={linkWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={aberto ? 0 : -1}
                        className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--gold-dark)] transition-colors duration-300 hover:text-[var(--primary-dark)] sm:text-base"
                      >

                        Solicitar atendimento

                        <ArrowUpRight
                          size={19}
                          className="transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                        />

                      </a>

                    </div>

                  </div>

                </div>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}