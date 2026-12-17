type IlustracaoProps = {
  categoria: "PJ" | "PF";
};

export default function Ilustracao({
  categoria,
}: IlustracaoProps) {
  return (
    <div className="relative mt-8 w-full max-w-md">

      <svg
        key={categoria}
        viewBox="0 0 500 300"
        fill="none"
        className="ilustracao-entrada h-auto w-full"
        aria-hidden="true"
      >

        <defs>
          <linearGradient
            id="sol-dourado"
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#E2C675"
              stopOpacity="0.35"
            />

            <stop
              offset="100%"
              stopColor="#E2C675"
              stopOpacity="0.03"
            />
          </linearGradient>

          <linearGradient
            id="vidro-dourado"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#E2C675"
              stopOpacity="0.25"
            />

            <stop
              offset="100%"
              stopColor="#FFFFFF"
              stopOpacity="0.1"
            />
          </linearGradient>
        </defs>

        {/* Sol ao fundo */}

        <circle
          cx="365"
          cy="82"
          r="65"
          fill="url(#sol-dourado)"
        />

        {/* Edifícios ao fundo */}

        <g
          stroke="#C9A227"
          strokeWidth="1"
          opacity="0.25"
        >
          <path d="M20 245 V110 L65 85 L110 105 V245" />
          <path d="M65 85 V245" />
          <path d="M395 245 V135 L440 110 L480 130 V245" />
          <path d="M440 110 V245" />
          <path d="M30 135 L55 122 V150 L30 163 Z" />
          <path d="M450 140 H470 V165 H450 Z" />
        </g>

        {/* Ilustração Pessoa Jurídica */}

        {categoria === "PJ" ? (
          <g
            className="ilustracao-tracos"
            stroke="#182036"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >

            {/* Estrutura do edifício */}

            <path
              d="M90 250 V110 L190 45 L405 85 V250 Z"
              fill="#FFFEFB"
            />

            {/* Cobertura */}

            <path d="M85 110 L190 39 L410 80" />

            <path d="M85 116 L190 45 L410 86" />

            {/* Divisão lateral */}

            <path d="M190 45 V250" />

            {/* Fachada de vidro superior */}

            <path
              d="M210 75 L385 105 V165 L210 150 Z"
              fill="url(#vidro-dourado)"
            />

            {/* Divisórias dos vidros */}

            <path d="M245 81 V153" />
            <path d="M280 87 V156" />
            <path d="M315 93 V159" />
            <path d="M350 99 V162" />

            {/* Divisão entre andares */}

            <path d="M90 180 L190 165 L405 180" />

            {/* Vidro inferior */}

            <path
              d="M210 180 L385 192 V250 H210 Z"
              fill="url(#vidro-dourado)"
            />

            {/* Porta principal */}

            <path d="M265 250 V195 H330 V250" />

            <path d="M297 195 V250" />

            <path d="M292 218 V232" />
            <path d="M302 218 V232" />

            {/* Marquise */}

            <path
              d="M245 180 L280 173 L395 181 L375 190 Z"
              fill="#E2C675"
              stroke="#996600"
            />

            {/* Detalhes laterais */}

            <g stroke="#C9A227" strokeWidth="1">
              <path d="M110 112 V245" />
              <path d="M135 95 V245" />
              <path d="M160 80 V245" />
            </g>

          </g>
        ) : (

          /* Ilustração Pessoa Física */

          <g
            className="ilustracao-tracos"
            stroke="#182036"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >

            {/* Estrutura da residência */}

            <path
              d="M100 250 V140 L230 55 L360 140 V250 Z"
              fill="#FFFEFB"
            />

            {/* Telhado */}

            <path d="M80 145 L230 45 L380 145" />

            <path
              d="M90 150 L230 55 L370 150"
              stroke="#C9A227"
            />

            {/* Extensão lateral */}

            <path
              d="M360 150 H420 V250 H360"
              fill="#FFFEFB"
            />

            <path d="M350 140 H430" />

            {/* Porta */}

            <path
              d="M205 250 V165 H255 V250"
              fill="url(#vidro-dourado)"
            />

            <circle
              cx="245"
              cy="210"
              r="2"
              fill="#996600"
            />

            {/* Janela esquerda */}

            <rect
              x="125"
              y="165"
              width="55"
              height="48"
              fill="url(#vidro-dourado)"
            />

            <path d="M152 165 V213" />
            <path d="M125 189 H180" />

            {/* Janela direita */}

            <rect
              x="280"
              y="165"
              width="55"
              height="48"
              fill="url(#vidro-dourado)"
            />

            <path d="M307 165 V213" />
            <path d="M280 189 H335" />

            {/* Janela superior */}

            <circle
              cx="230"
              cy="115"
              r="19"
              fill="url(#vidro-dourado)"
            />

            <path d="M230 96 V134" />
            <path d="M211 115 H249" />

            {/* Caminho da entrada */}

            <path d="M205 250 L180 280" />
            <path d="M255 250 L280 280" />

          </g>
        )}

        {/* Árvores */}

        {[65, 445].map((x) => (
          <g
            key={x}
            transform={`translate(${x}, 250)`}
            stroke="#AE7B13"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="ilustracao-tracos"
          >
            <path d="M0 0 V-85" />
            <path d="M0 -25 L-24 -55" />
            <path d="M0 -35 L25 -65" />
            <path d="M0 -52 L-18 -75" />
            <path d="M0 -60 L15 -82" />

            <ellipse cx="-24" cy="-58" rx="8" ry="13" />
            <ellipse cx="25" cy="-68" rx="8" ry="13" />
            <ellipse cx="-18" cy="-78" rx="8" ry="13" />
            <ellipse cx="15" cy="-85" rx="8" ry="13" />
            <ellipse cx="0" cy="-94" rx="8" ry="13" />
          </g>
        ))}

        {/* Linhas do chão */}

        <g
          stroke="#B38324"
          strokeWidth="1"
          strokeLinecap="round"
          opacity="0.6"
        >
          <path d="M15 250 H485" />
          <path d="M40 258 H460" />
          <path d="M90 268 H410" />
          <path d="M120 280 H380" />
        </g>

      </svg>

    </div>
  );
}