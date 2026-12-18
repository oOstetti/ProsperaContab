"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { X, ArrowUpRight } from "lucide-react";
import type { Profissional } from "../data/equipe";

type ModalProps = {
  profissional: Profissional;
  fechar: () => void;
};

export default function ModalProfissional({
  profissional,
  fechar,
}: ModalProps) {

  const modalRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const modal = modalRef.current;

    if (!modal) return;

    const scrollAnterior = document.body.style.overflow;

    modal.showModal();

    document.body.style.overflow = "hidden";

    return () => {
      modal.close();

      document.body.style.overflow = scrollAnterior;
    };
  }, []);

  return (
    <dialog
      ref={modalRef}
      aria-labelledby="nome-profissional"
      className="modal-profissional m-auto max-h-[90dvh] w-[92%] max-w-3xl overflow-y-auto rounded-2xl bg-white p-0"
      onCancel={(evento) => {
        evento.preventDefault();
        fechar();
      }}
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) {
          fechar();
        }
      }}
    >

      <div className="relative grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr]">

        {/* Botão de fechamento */}

        <button
          type="button"
          aria-label="Fechar janela"
          onClick={fechar}
          className="absolute right-4 top-4 z-10 cursor-pointer rounded-full bg-white p-2 text-[var(--primary-dark)] shadow-sm transition-colors hover:text-[var(--gold-dark)]"
        >
          <X size={22} />
        </button>

        {/* Fotografia */}

        <div className="relative min-h-56 bg-[var(--primary-dark)] sm:min-h-72">

          <Image
            src={profissional.foto}
            alt={profissional.nome}
            fill
            sizes="(max-width: 768px) 92vw, 320px"
            className="object-contain object-bottom"
          />

        </div>

        {/* Informações */}

        <div className="flex flex-col justify-center p-6 sm:p-8 md:p-12">

          <h3
            id="nome-profissional"
            className="pr-4 text-3xl font-bold text-[var(--primary-dark)]"
          >
            {profissional.nome}
          </h3>

          <p className="mt-2 font-semibold text-[var(--gold-dark)]">
            {profissional.cargo}
          </p>

          <span className="my-6 h-px w-14 bg-[var(--gold)]" />

          <p className="whitespace-pre-line text-sm leading-relaxed text-[var(--muted)]">
            {profissional.historia}
          </p>

          {/* Formação */}

          {profissional.formacao && (
            <p className="mt-5 text-sm text-[var(--primary)]">
              <strong>Formação:</strong>{" "}
              {profissional.formacao}
            </p>
          )}

          {/* Registro profissional */}

          {profissional.crc && (
            <p className="mt-2 text-sm text-[var(--primary)]">
              <strong>CRC:</strong> {profissional.crc}
            </p>
          )}

          {/* LinkedIn */}

          {profissional.linkedin && (
            <a
              href={profissional.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 flex items-center gap-2 font-semibold text-[var(--gold-dark)]"
            >
              LinkedIn
              <ArrowUpRight size={18} />
            </a>
          )}

        </div>

      </div>
    </dialog>
  );
}