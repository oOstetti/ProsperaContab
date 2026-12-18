/* ==========================================
   TIPAGEM DOS PROFISSIONAIS
========================================== */

export type Profissional = {
  id: number;
  nome: string;
  cargo: string;
  foto: string;
  historia: string;
  formacao?: string;
  crc?: string;
  linkedin?: string;
};

/* ==========================================
   EQUIPE DA PROSPERA
========================================== */

export const equipe: Profissional[] = [
  {
    id: 1,
    nome: "Alexandre Henrique",
    cargo: "Cargo do profissional",
    foto: "/equipe/profissional-01.png",
    historia:
      "Formado em Ciências Contábeis pela Faculdade Alvorada em 2017, construiu sua trajetória profissional conciliando sua atuação no mercado de trabalho com a gestão de seu próprio escritório contábil, iniciado em 2018. Ao longo dos anos, desenvolveu amplo conhecimento nas diferentes áreas da contabilidade, com atuação nos setores pessoal, societário e contábil. Hoje, reúne toda essa experiência na Prospera, com foco em soluções estratégicas, atendimento completo e orientação para atender às necessidades e contribuir para o crescimento de cada negócio.",
    formacao: "",
    crc: "",
    linkedin: "",
  },

  {
    id: 2,
    nome: "Mariane Bedin",
    cargo: "Cargo do profissional",
    foto: "/equipe/profissional-02.png",
    historia:
      "Formada em Ciências Contábeis pela Universidade Estadual de Maringá (UEM) em 2023, construiu sua trajetória profissional passando por diferentes setores de um escritório contábil, adquirindo uma visão ampla da profissão. Foi na área fiscal que encontrou sua maior paixão, aprofundando seus conhecimentos em escrita fiscal, estudos tributários e gestão financeira. Hoje, leva essa experiência para a Prospera, com dedicação e compromisso em oferecer soluções para cada negócio.",
    formacao: "",
    crc: "",
    linkedin: "",
  },
];