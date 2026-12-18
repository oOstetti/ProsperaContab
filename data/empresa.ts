/* ==========================================
   INFORMAÇÕES DA EMPRESA
========================================== */

// O número nacional é a única fonte para exibição e links.
const telefone = "(44) 99137-4760";

export const empresa = {
  nome: "Prospera Contabilidade",

  subtitulo: "Consultoria e Assessoria Contábil",

  telefone,

  whatsapp: `55${telefone.replace(/\D/g, "")}`,

  email: "contato@prosperacontabil.com.br",

  atendimento: "Segunda a sexta, em horário comercial.",

  descricao:
    "Soluções contábeis e fiscais para empresas e pessoas físicas, com atendimento próximo e personalizado.",
} as const;

/* ==========================================
   LINKS DE NAVEGAÇÃO
========================================== */

export const navegacao = [
  {
    nome: "Início",
    href: "#inicio",
  },
  {
    nome: "Nossos Serviços",
    href: "#servicos",
  },
  {
    nome: "Sobre nós",
    href: "#sobre",
  },
  {
    nome: "Contato",
    href: "#contato",
  },
] as const;

// Recebe texto simples. A codificação da URL acontece somente aqui.
export function criarLinkWhatsApp(mensagem = "") {
  const base = `https://wa.me/${empresa.whatsapp}`;
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base;
}
