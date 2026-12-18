import {
  ArrowUp,
  ArrowUpRight,
  MessageCircle,
  Mail,
  Clock3,
} from "lucide-react";

import { criarLinkWhatsApp, empresa, navegacao } from "../data/empresa";
import Image from "next/image";

/* ==========================================
   CONFIGURAÇÕES DO DESENVOLVEDOR
========================================== */

const desenvolvedor = {
  nome: "Felipe Ostetti Ferri",
  site: "https://www.felipeostettiferri.com",
};

/* ==========================================
   COMPONENTE FOOTER
========================================== */

export default async function Footer() {
  "use cache";

  const anoAtual = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-[var(--primary-dark)] text-white">

      {/* Linha dourada superior */}

      <div className="h-px w-full bg-linear-to-r from-transparent via-[#C9A227] to-transparent" />

      {/* Container principal */}

      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr] lg:gap-20 lg:py-20">

          {/* ====================================
              IDENTIDADE DA EMPRESA
          ==================================== */}

          <div className="flex flex-col items-start">

          <a
            href="#inicio"
            className="inline-block transition-opacity duration-300 hover:opacity-80"
          >
            <Image
              src="/marca/logo-horizontal.png"
              alt={empresa.nome}
              width={1200}
              height={293}
              sizes="(max-width: 640px) 200px, 240px"
              className="h-auto w-[200px] sm:w-[240px]"
            />
          </a>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-gray-400">
              {empresa.descricao}
            </p>

          </div>

          {/* ====================================
              NAVEGAÇÃO
          ==================================== */}

          <nav aria-label="Navegação do rodapé">

            <h3 className="mb-6 font-[family-name:var(--font-manrope)] text-sm font-bold uppercase tracking-[0.15em] text-[var(--gold-light)]">
              Navegação
            </h3>

            <ul className="flex flex-col gap-4">

              {navegacao.map((link) => (

                <li key={link.href}>

                  <a
                    href={link.href}
                    className="footer-link"
                  >
                    {link.nome}
                  </a>

                </li>

              ))}

            </ul>

          </nav>

          {/* ====================================
              ATENDIMENTO
          ==================================== */}

          <div className="min-w-0">

            <h3 className="mb-6 font-[family-name:var(--font-manrope)] text-sm font-bold uppercase tracking-[0.15em] text-[var(--gold-light)]">
              Atendimento
            </h3>

            <div className="flex flex-col gap-5">

              {/* WhatsApp */}

              <a
                href={criarLinkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-gray-300 transition-colors duration-300 hover:text-[var(--gold-light)]"
              >

                <MessageCircle
                  size={19}
                  strokeWidth={1.6}
                  className="shrink-0 text-[var(--gold)]"
                />

                {empresa.telefone}

              </a>

              {/* E-mail */}

              <a
                href={`mailto:${empresa.email}`}
                className="flex items-center gap-3 text-sm text-gray-300 transition-colors duration-300 hover:text-[var(--gold-light)]"
              >

                <Mail
                  size={19}
                  strokeWidth={1.6}
                  className="shrink-0 text-[var(--gold)]"
                />

                <span className="break-all">
                  {empresa.email}
                </span>

              </a>

              {/* Horário de atendimento */}

              <div className="flex items-start gap-3">

                <Clock3
                  size={19}
                  strokeWidth={1.6}
                  className="shrink-0 text-[var(--gold)]"
                />

                <p className="text-sm leading-relaxed text-gray-300">
                  {empresa.atendimento}
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ====================================
            RODAPÉ INFERIOR
        ==================================== */}

        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 py-7 md:flex-row">

          {/* Direitos autorais e assinatura */}

          <div className="flex flex-col items-center gap-2 md:items-start">

            <p className="text-center text-xs text-gray-400 md:text-left">
              © {anoAtual} {empresa.nome}. Todos os direitos reservados.
            </p>

            {/* Assinatura do desenvolvedor */}

            <a
              href={desenvolvedor.site}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Desenvolvido por ${desenvolvedor.nome}. Acessar portfólio em nova aba.`}
              className="group inline-flex items-center gap-1 text-[11px] text-gray-400 transition-colors duration-300 hover:text-[var(--gold-light)]"
            >

              Desenvolvido por

              <span className="font-medium">
                {desenvolvedor.nome}
              </span>

              <ArrowUpRight
                size={13}
                strokeWidth={1.6}
                className="transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              />

            </a>

          </div>

          {/* Voltar ao topo */}

          <a
            href="#inicio"
            className="group flex items-center gap-3 text-xs font-medium text-gray-300 transition-colors duration-300 hover:text-[var(--gold-light)]"
          >

            Voltar ao topo

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-colors duration-300 group-hover:border-[var(--gold)]">

              <ArrowUp
                size={16}
                className="text-[var(--gold)] transition-transform duration-300 motion-safe:group-hover:-translate-y-1"
              />

            </span>

          </a>

        </div>

      </div>

    </footer>
  );
}