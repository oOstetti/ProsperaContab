"use client";

import { useState } from "react";
import { Plus, ArrowUpRight } from "lucide-react";
import { servicos, type Servico } from "../data/servicos";

/* ==========================================
   CONFIGURAÇÕES
========================================== */

const whatsapp = "5544991374760";

const categorias = [
  { id: "PJ", nome: "Pessoa Jurídica" },
  { id: "PF", nome: "Pessoa Física" },
] as const;

/* ==========================================
   COMPONENTE PRINCIPAL
========================================== */

export default function Servicos() {

  // Categoria selecionada

  const [categoria, setCategoria] =
    useState<Servico["categoria"]>("PJ");

  // Serviço atualmente aberto

  const [servicoAberto, setServicoAberto] =
    useState<number | null>(null);

  // Filtragem dos serviços pela categoria

  const servicosFiltrados = servicos.filter(
    (servico) => servico.categoria === categoria
  );

  // Alternar categoria e fechar serviços

  function trocarCategoria(novaCategoria: Servico["categoria"]) {
    setCategoria(novaCategoria);
    setServicoAberto(null);
  }

  // Abrir ou fechar um serviço

  function alternarServico(id: number) {
    setServicoAberto((anterior) =>
      anterior === id ? null : id
    );
  }

  return (
    <section
      id="servicos"
      className="bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Cabeçalho da seção */}

        <div className="flex flex-col items-center text-center">

          <div className="mb-5 flex items-center gap-4">

            <span className="h-px w-10 bg-[var(--gold)]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-dark)]">
              Soluções contábeis
            </span>

            <span className="h-px w-10 bg-[var(--gold)]" />

          </div>

          <h2 className="text-4xl font-bold tracking-tight text-[var(--primary-dark)] md:text-5xl">
            Nossos serviços
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
            Conheça as soluções contábeis para sua empresa
            e para sua vida financeira.
          </p>

        </div>

        {/* Filtros de categorias */}

        <div
          role="group"
          aria-label="Categoria de serviços"
          className="mt-12 flex justify-center gap-6 sm:gap-12"
        >

          {categorias.map((item) => (

            <button
              key={item.id}
              type="button"
              onClick={() => trocarCategoria(item.id)}
              aria-pressed={categoria === item.id}
              className={`cursor-pointer border-b-2 pb-3 text-sm font-semibold transition-colors duration-300 sm:text-base ${
                categoria === item.id
                  ? "border-[var(--gold)] text-[var(--primary-dark)]"
                  : "border-transparent text-[var(--muted)] hover:text-[var(--gold-dark)]"
              }`}
            >
              {item.nome}
            </button>

          ))}

        </div>

        {/* Lista de serviços */}

        <div className="mt-14 grid grid-cols-1 items-start gap-x-16 lg:grid-cols-2">

          {servicosFiltrados.map((servico) => {

            // Recupera o ícone do serviço

            const Icone = servico.icone;

            // Verifica se o serviço está aberto

            const aberto = servicoAberto === servico.id;

            // Prepara a mensagem do WhatsApp

            const mensagem = encodeURIComponent(
              `Olá! Gostaria de saber mais sobre o serviço de ${servico.titulo}.`
            );

            return (
              <article
                key={servico.id}
                className="border-b border-gray-200"
              >

                {/* Título e ícone */}

                <h3>
                  <button
                    type="button"
                    onClick={() => alternarServico(servico.id)}
                    aria-expanded={aberto}
                    aria-controls={`servico-${servico.id}`}
                    className="group flex w-full cursor-pointer items-center gap-4 py-7 text-left"
                  >

                    <Icone
                      size={24}
                      strokeWidth={1.6}
                      className="shrink-0 text-[var(--gold-dark)]"
                    />

                    <span className="flex-1 font-[family-name:var(--font-manrope)] text-base font-semibold text-[var(--primary-dark)] transition-colors group-hover:text-[var(--gold-dark)] sm:text-lg">
                      {servico.titulo}
                    </span>

                    <Plus
                      size={22}
                      className={`shrink-0 text-[var(--gold-dark)] transition-transform duration-300 motion-reduce:transition-none ${
                        aberto ? "rotate-45" : "rotate-0"
                      }`}
                    />

                  </button>
                </h3>

                {/* Conteúdo expansível */}

                <div
                  id={`servico-${servico.id}`}
                  hidden={!aberto}
                  className="pb-7 pl-10 pr-6"
                >

                  <p className="text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                    {servico.descricao}
                  </p>

                  {/* Botão de atendimento */}

                  <a
                    href={`https://wa.me/${whatsapp}?text=${mensagem}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--gold-dark)] transition-colors hover:text-[var(--primary-dark)]"
                  >
                    Solicitar atendimento

                    <ArrowUpRight size={17} />

                  </a>

                </div>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}