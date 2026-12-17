import {
  Building2,
  Calculator,
  FileText,
  Users,
  ChartNoAxesCombined,
  Receipt,
  Landmark,
  Tractor,
  UserRoundCheck,
  Wallet,
  FileBadge,
  type LucideIcon,
} from "lucide-react";

/* ==========================================
   TIPAGEM DOS SERVIÇOS
========================================== */

export type Servico = {
  id: number;
  titulo: string;
  categoria: "PJ" | "PF";
  descricao: string;
  icone: LucideIcon;
};

/* ==========================================
   LISTA DE SERVIÇOS
========================================== */

export const servicos: Servico[] = [

  /* PESSOA JURÍDICA */

  {
    id: 1,
    titulo: "Abertura e Legalização de Empresas",
    categoria: "PJ",
    descricao:
      "Orientação na escolha do regime tributário, registro e regularização da sua empresa.",
    icone: Building2,
  },

  {
    id: 2,
    titulo: "Escrituração Contábil",
    categoria: "PJ",
    descricao:
      "Organização e registro das movimentações financeiras e contábeis da empresa.",
    icone: Calculator,
  },

  {
    id: 3,
    titulo: "Apuração de Impostos",
    categoria: "PJ",
    descricao:
      "Cálculo de tributos e acompanhamento das obrigações fiscais do seu negócio.",
    icone: Receipt,
  },

  {
    id: 4,
    titulo: "Folha de Pagamento e eSocial",
    categoria: "PJ",
    descricao:
      "Processamento da folha de pagamento, admissões, férias, rescisões e encargos trabalhistas.",
    icone: Users,
  },

  {
    id: 5,
    titulo: "Consultoria Contábil e Financeira",
    categoria: "PJ",
    descricao:
      "Análise de indicadores e orientação financeira para apoiar as decisões da empresa.",
    icone: ChartNoAxesCombined,
  },

  /* PESSOA FÍSICA */

  {
    id: 6,
    titulo: "Imposto de Renda",
    categoria: "PF",
    descricao:
      "Elaboração e acompanhamento da declaração de Imposto de Renda da Pessoa Física.",
    icone: FileText,
  },

  {
    id: 7,
    titulo: "Imposto Territorial Rural",
    categoria: "PF",
    descricao:
      "Orientação e elaboração da declaração do Imposto sobre a Propriedade Territorial Rural.",
    icone: Tractor,
  },

  {
    id: 8,
    titulo: "eSocial Doméstico",
    categoria: "PF",
    descricao:
      "Gestão das obrigações trabalhistas relacionadas aos empregados domésticos.",
    icone: Landmark,
  },

  {
    id: 9,
    titulo: "Regularização de CPF",
    categoria: "PF",
    descricao:
      "Diagnóstico e orientação para solucionar pendências cadastrais e fiscais.",
    icone: UserRoundCheck,
  },

  {
    id: 10,
    titulo: "Carnê-Leão",
    categoria: "PF",
    descricao:
      "Apuração mensal de rendimentos recebidos de pessoas físicas ou de fontes no exterior.",
    icone: Wallet,
  },
   {
    id: 11,
    titulo: "CNPJ Técnico",
    categoria: "PF",
    descricao:
      "Orientamos profissionais autônomos na obtenção do CNPJ Técnico, emissão de notas fiscais e cumprimento das obrigações tributárias.",
    icone: FileBadge,
  },
];