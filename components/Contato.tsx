"use client";

import { useState, type FormEvent } from "react";

import {
  MessageCircle,
  Mail,
  Clock3,
  ArrowUpRight,
  Copy,
  Check,
} from "lucide-react";

import { servicos } from "../data/servicos";

import { criarLinkWhatsApp, empresa } from "../data/empresa";

const { telefone: telefoneExibicao, email, atendimento } = empresa;

/* ==========================================
   COMPONENTE PRINCIPAL
========================================== */

export default function Contato() {

  const [telefone, setTelefone] = useState("");

  const [copiado, setCopiado] = useState<string | null>(null);

  /* Formatação do telefone */

  function formatarTelefone(valor: string) {

    /* Remove caracteres que não são números */

    let numeros = valor.replace(/\D/g, "");

    /* Remove o código do Brasil de números completos */

    if (
      numeros.startsWith("55") &&
      (numeros.length === 12 || numeros.length === 13)
    ) {
      numeros = numeros.slice(2);
    }

    /* Limita ao tamanho de um telefone nacional */

    numeros = numeros.slice(0, 11);

    /* Campo vazio */

    if (numeros.length === 0) return "";

    /* DDD */

    if (numeros.length <= 2) {
      return `(${numeros}`;
    }

    /* Primeiros dígitos */

    if (numeros.length <= 6) {
      return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
    }

    /* Diferencia telefone fixo e celular */

    const divisao = numeros.length === 11 ? 7 : 6;

    return `(${numeros.slice(0, 2)}) ${numeros.slice(
      2,
      divisao
    )}-${numeros.slice(divisao)}`;
  }

  /* Copiar informações */

  async function copiarInformacao(
    texto: string,
    campo: string
  ) {
    try {
      await navigator.clipboard.writeText(texto);

      setCopiado(campo);

      setTimeout(() => {
        setCopiado(null);
      }, 2000);

    } catch {
      alert("Não foi possível copiar automaticamente.");
    }
  }

  /* Envio do formulário */

  function enviarMensagem(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const dados = new FormData(evento.currentTarget);

    const nome = String(dados.get("nome") ?? "").trim();

    const emailCliente = String(
      dados.get("email") ?? ""
    ).trim();

    const servico = String(dados.get("servico") ?? "");

    const mensagem = String(
      dados.get("mensagem") ?? ""
    ).trim();

    const numerosTelefone = telefone.replace(/\D/g, "");

    if (!nome || !mensagem) {
      alert("Preencha seu nome e sua mensagem.");
      return;
    }

    if (numerosTelefone.length < 10) {
      alert("Informe um telefone válido com DDD.");
      return;
    }

    const texto = [
      "Olá, equipe Prospera!",
      "Vim pelo site e gostaria de solicitar atendimento.",
      "",
      `*Nome:* ${nome}`,
      `*Telefone:* ${telefone}`,
      `*E-mail:* ${emailCliente || "Não informado"}`,
      `*Serviço:* ${servico}`,
      "",
      "*Mensagem:*",
      mensagem,
    ].join("\n");

    window.open(
      criarLinkWhatsApp(texto),
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <section
      id="contato"
      className="bg-[var(--secondary)] py-16 sm:py-24 lg:py-32"
    >

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 sm:gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-10">

        {/* ====================================
            COLUNA ESQUERDA
        ==================================== */}

        <div className="flex min-w-0 flex-col items-start">

          {/* Identificação */}

          <div className="mb-7 flex items-center gap-4">

            <span className="h-px w-12 bg-[var(--gold)]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--gold-dark)] sm:text-sm">
              Fale conosco
            </span>

          </div>

          {/* Título */}

          <h2 className="text-4xl font-bold leading-[1.15] tracking-tight text-[var(--primary-dark)] sm:text-5xl">

            Vamos conversar
            <br />
            sobre o{" "}

            <span className="text-[var(--gold-dark)]">
              seu futuro?
            </span>

          </h2>

          {/* Descrição */}

          <p className="mt-7 max-w-md text-base leading-relaxed text-[var(--muted)] sm:text-lg">

            Seja para abrir sua empresa, organizar suas
            finanças ou esclarecer dúvidas, nossa equipe
            está pronta para ajudar você a dar o próximo passo.

          </p>

          {/* Informações de contato */}

          <div className="mt-12 flex w-full flex-col gap-8">

            {/* WhatsApp */}

            <div className="flex items-center gap-4">

              <MessageCircle
                size={25}
                strokeWidth={1.6}
                className="shrink-0 text-[var(--gold-dark)]"
              />

              <div>

                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  WhatsApp
                </p>

                <a
                  href={criarLinkWhatsApp()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block font-semibold text-[var(--primary-dark)] transition-colors hover:text-[var(--gold-dark)]"
                >
                  {telefoneExibicao}
                </a>

              </div>

              <button
                type="button"
                aria-label="Copiar telefone"
                onClick={() =>
                  copiarInformacao(telefoneExibicao, "telefone")
                }
                className="cursor-pointer p-2 text-[var(--muted)] transition-colors hover:text-[var(--gold-dark)]"
              >
                {copiado === "telefone" ? (
                  <Check size={17} />
                ) : (
                  <Copy size={17} />
                )}
              </button>

            </div>

            {/* E-mail */}

            <div className="flex items-center gap-4">

              <Mail
                size={25}
                strokeWidth={1.6}
                className="shrink-0 text-[var(--gold-dark)]"
              />

              <div className="min-w-0">

                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  E-mail
                </p>

                <a
                  href={`mailto:${email}`}
                  className="mt-1 block break-all text-sm font-semibold text-[var(--primary-dark)] transition-colors hover:text-[var(--gold-dark)] sm:text-base"
                >
                  {email}
                </a>

              </div>

              <button
                type="button"
                aria-label="Copiar e-mail"
                onClick={() => copiarInformacao(email, "email")}
                className="cursor-pointer p-2 text-[var(--muted)] transition-colors hover:text-[var(--gold-dark)]"
              >
                {copiado === "email" ? (
                  <Check size={17} />
                ) : (
                  <Copy size={17} />
                )}
              </button>

            </div>

            {/* Horário */}

            <div className="flex items-center gap-4">

              <Clock3
                size={25}
                strokeWidth={1.6}
                className="shrink-0 text-[var(--gold-dark)]"
              />

              <div>

                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Atendimento
                </p>

                <p className="mt-1 text-sm font-semibold text-[var(--primary-dark)] sm:text-base">
                  {atendimento}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ====================================
            COLUNA DIREITA
        ==================================== */}

        <form
          onSubmit={enviarMensagem}
          className="flex min-w-0 flex-col justify-center gap-6 sm:gap-8 lg:border-l lg:border-[#E5D9B9] lg:pl-16"
        >

          {/* Nome */}

          <div className="flex flex-col gap-2">

            <label htmlFor="nome" className="contato-label">
              Nome completo *
            </label>

            <input
              id="nome"
              name="nome"
              type="text"
              autoComplete="name"
              placeholder="Digite seu nome"
              required
              minLength={3}
              maxLength={120}
              className="contato-input"
            />

          </div>

          {/* Telefone e e-mail */}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">

            <div className="flex min-w-0 flex-col gap-2">

              <label htmlFor="telefone" className="contato-label">
                Telefone *
              </label>

              <input
                id="telefone"
                name="telefone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="(00) 00000-0000"
                value={telefone}
                onChange={(evento) =>
                  setTelefone(
                    formatarTelefone(evento.target.value)
                  )
                }
                required
                className="contato-input"
              />

            </div>

            <div className="flex min-w-0 flex-col gap-2">

              <label htmlFor="email" className="contato-label">
                E-mail

                <span className="ml-1 text-xs font-normal text-[var(--muted)]">
                  (opcional)
                </span>
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="seu@email.com"
                maxLength={150}
                className="contato-input"
              />

            </div>

          </div>

          {/* Serviços */}

          <div className="flex flex-col gap-2">

            <label htmlFor="servico" className="contato-label">
              Serviço de interesse *
            </label>

            <select
              id="servico"
              name="servico"
              required
              defaultValue=""
              className="contato-input cursor-pointer"
            >
              <option value="" disabled>
                Selecione um serviço
              </option>

              <optgroup label="Pessoa Jurídica">

                {servicos
                  .filter((servico) => servico.categoria === "PJ")
                  .map((servico) => (
                    <option
                      key={servico.id}
                      value={servico.titulo}
                    >
                      {servico.titulo}
                    </option>
                  ))}

              </optgroup>

              <optgroup label="Pessoa Física">

                {servicos
                  .filter((servico) => servico.categoria === "PF")
                  .map((servico) => (
                    <option
                      key={servico.id}
                      value={servico.titulo}
                    >
                      {servico.titulo}
                    </option>
                  ))}

              </optgroup>

              <option value="Outros assuntos">
                Outros assuntos
              </option>

            </select>

          </div>

          {/* Mensagem */}

          <div className="flex flex-col gap-2">

            <label htmlFor="mensagem" className="contato-label">
              Mensagem *
            </label>

            <textarea
              id="mensagem"
              name="mensagem"
              placeholder="Como podemos ajudar você?"
              rows={4}
              required
              maxLength={1000}
              className="contato-input resize-y"
            />

          </div>

          {/* Botão de envio */}

          <div className="flex flex-col items-start gap-4">

            <button
              type="submit"
              className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-[var(--primary-dark)] px-8 py-4 text-sm font-bold text-white transition-colors duration-300 hover:bg-[var(--primary)] sm:w-auto"
            >

              Continuar pelo WhatsApp

              <ArrowUpRight
                size={19}
                className="text-[var(--gold-light)] transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
              />

            </button>

            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Você será direcionado ao WhatsApp para revisar
              e enviar sua mensagem.
            </p>

          </div>

        </form>

      </div>

    </section>
  );
}