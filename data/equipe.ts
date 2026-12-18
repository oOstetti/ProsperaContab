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
    nome: "Alexandre Francisco",
    cargo: "Cargo do profissional",
    foto: "/equipe/profissional-01.png",
    historia:
      "Em breve, você poderá conhecer minha trajetória profissional e minha participação na história da Prospera.",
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
      "Em breve, você poderá conhecer minha trajetória profissional e minha participação na história da Prospera.",
    formacao: "",
    crc: "",
    linkedin: "",
  },
];