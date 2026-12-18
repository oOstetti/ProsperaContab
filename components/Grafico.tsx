"use client";

import { useState } from "react";

/* Configurações do gráfico */

const duracao = 3;

const larguraGrafico = 600;

const pontos = [
  {
    x: 100,
    y: 270,
    titulo: "Abertura",
    descricao: "Formalização e início das operações.",
  },
  {
    x: 200,
    y: 220,
    titulo: "Organização",
    descricao: "Estruturação das rotinas contábeis.",
  },
  {
    x: 320,
    y: 170,
    titulo: "Planejamento",
    descricao: "Estratégias fiscais e tributárias.",
  },
  {
    x: 460,
    y: 110,
    titulo: "Desenvolvimento",
    descricao: "Suporte às decisões empresariais.",
  },
  {
    x: 600,
    y: 35,
    titulo: "Crescimento",
    descricao: "Acompanhamento da evolução do negócio.",
  },
];

/* Coordenadas da curva */

const curva = `
  M 0 320
  C 40 300, 60 280, 100 270
  C 145 260, 165 220, 200 220
  C 245 220, 250 245, 285 200
  C 300 180, 305 170, 320 170
  C 365 170, 380 195, 415 150
  C 430 130, 440 115, 460 110
  C 530 95, 565 80, 600 35
`;

/* Calcula quando cada ponto deve aparecer */

function calcularAtraso(x: number) {
  return (x / larguraGrafico) * duracao;
}

// Soma a abertura ao instante de cada evento, sem alterar a velocidade da curva.
function comEntrada(segundos = 0) {
  return `calc(var(--tempo-entrada, 0s) + ${segundos}s)`;
}

export default function Grafico() {
  const [pontoAtivo, setPontoAtivo] = useState<number | null>(
    null
  );

  return (
    <div className="relative w-full">

      {/* Container do gráfico */}

      <div className="relative w-full">

        <svg
          viewBox="0 -40 660 420"
          fill="none"
          className="block h-auto w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>

            {/* Degradê dourado inferior */}

            <linearGradient
              id="gradiente-dourado"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="#C9A227"
                stopOpacity="0.28"
              />

              <stop
                offset="100%"
                stopColor="#C9A227"
                stopOpacity="0"
              />
            </linearGradient>

            {/* Brilho do último ponto */}

            <radialGradient id="brilho-dourado">
              <stop
                offset="0%"
                stopColor="#E2C675"
                stopOpacity="0.9"
              />

              <stop
                offset="100%"
                stopColor="#E2C675"
                stopOpacity="0"
              />
            </radialGradient>

            {/* Transparência nas extremidades */}

            <linearGradient id="fade-horizontal">
              <stop offset="0%" stopColor="black" />
              <stop offset="18%" stopColor="white" />
              <stop offset="85%" stopColor="white" />
              <stop offset="100%" stopColor="black" />
            </linearGradient>

            <mask id="mascara-gradiente">
              <rect
                x="0"
                y="0"
                width="600"
                height="380"
                fill="url(#fade-horizontal)"
              />
            </mask>

            {/* Revelação progressiva */}

            <clipPath id="revelar-grafico">
              <rect
                x="0"
                y="0"
                width={larguraGrafico}
                height="380"
                className="grafico-revelar"
                style={{
                  animationDelay: comEntrada(),
                  animationDuration: `${duracao}s`,
                }}
              />
            </clipPath>

          </defs>

          {/* Linha principal e preenchimento */}

          <g clipPath="url(#revelar-grafico)">

            <path
              d={`${curva} L 600 360 L 0 360 Z`}
              fill="url(#gradiente-dourado)"
              mask="url(#mascara-gradiente)"
            />

            <path
              d={curva}
              stroke="#BD8B0B"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

          </g>

          {/* Brilho pulsante final */}

          <circle
            cx="600"
            cy="35"
            r="35"
            fill="url(#brilho-dourado)"
            className="grafico-brilho"
            style={{
              animationDelay: comEntrada(duracao),
            }}
          />

          {/* Pontos dourados */}

          {pontos.map((ponto, index) => (
            <circle
              key={ponto.x}
              cx={ponto.x}
              cy={ponto.y}
              r={index === pontos.length - 1 ? 9 : 7}
              fill="#C9940D"
              stroke="white"
              strokeWidth="2"
              className="grafico-ponto"
              style={{
                animationDelay: comEntrada(calcularAtraso(ponto.x)),
              }}
            />
          ))}

        </svg>

        {/* Palavras e áreas interativas */}

        {pontos.map((ponto, index) => {
          const atraso = calcularAtraso(ponto.x);

          const ultimo = index === pontos.length - 1;

          return (
            <button
              key={ponto.titulo}
              type="button"
              aria-label={`${ponto.titulo}: ${ponto.descricao}`}
              aria-pressed={pontoAtivo === index}
              className="grafico-interacao absolute flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
              style={{
                left: `${(ponto.x / 660) * 100}%`,
                top: `${((ponto.y + 40) / 420) * 100}%`,
                animationDelay: comEntrada(atraso),
              }}
              onMouseEnter={() => {
                if (window.matchMedia("(hover: hover)").matches) {
                  setPontoAtivo(index);
                }
              }}
              onMouseLeave={() => setPontoAtivo(null)}
              onFocus={() => setPontoAtivo(index)}
              onBlur={() => setPontoAtivo(null)}
              onClick={() => setPontoAtivo(index)}
              onKeyDown={(evento) => {
                if (evento.key === "Escape") {
                  setPontoAtivo(null);
                }
              }}
            >

              {/* Nome da etapa */}

              <span
                className={`grafico-palavra absolute bottom-9 hidden whitespace-nowrap text-xs xl:block ${
                  ultimo
                    ? "font-extrabold text-[var(--gold-dark)]"
                    : "font-semibold text-[var(--primary)]"
                }`}
                style={{
                  animationDelay: comEntrada(atraso),
                }}
              >
                {ponto.titulo}
              </span>

              {/* Anel interativo */}

              <span className="grafico-anel" />

            </button>
          );
        })}

      </div>

      {/* Área de informações */}

      <div className="relative flex min-h-20 items-center justify-center text-center">

        {/* Descrição ao interagir com o gráfico */}

        <div aria-live="polite">
          {pontoAtivo !== null && (
            <div
              key={pontoAtivo}
              className="grafico-descricao"
            >
              <strong className="text-sm text-[var(--gold-dark)]">
                {pontos[pontoAtivo].titulo}
              </strong>

              <p className="mt-1 text-sm text-[var(--muted)]">
                {pontos[pontoAtivo].descricao}
              </p>
            </div>
          )}
        </div>

        {/* Palavras para celulares e telas menores */}

        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 flex items-center justify-center xl:hidden ${
            pontoAtivo !== null ? "invisible" : ""
          }`}
        >
          {pontos.map((ponto, index) => {
            const atraso = calcularAtraso(ponto.x);

            const proximo = pontos[index + 1];

            return (
              <span
                key={ponto.titulo}
                className={`absolute text-base font-bold text-[var(--gold-dark)] ${
                  proximo
                    ? "grafico-mobile-etapa"
                    : "grafico-mobile-final"
                }`}
                style={{
                  animationDelay: comEntrada(atraso),
                  animationDuration: proximo
                    ? `${calcularAtraso(proximo.x) - atraso}s`
                    : "0.5s",
                }}
              >
                {ponto.titulo}
              </span>
            );
          })}
        </div>

      </div>
    </div>
  );
}
