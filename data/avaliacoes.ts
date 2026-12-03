export type Avaliacao = {
  id: string;
  nome: string;
  depoimento: string;
  nota?: 1 | 2 | 3 | 4 | 5;
  origem: "Google" | "Eu Terapeuta";
};

export const avaliacoes: Avaliacao[] = [
  {
    id: "isabela",
    nome: "Isabela",
    depoimento: "O ambiente é muito agradável e as mãos dela são mágicas!!",
    origem: "Eu Terapeuta",
  },
  {
    id: "claudia-mara",
    nome: "Claudia Mara",
    depoimento: "Equipe sensacional, atendimento ímpar do início ao fim!",
    origem: "Google",
  },
  {
    id: "mariana-almeida",
    nome: "Mariana Almeida",
    depoimento:
      "Todas as profissionais são muito atenciosas; ambiente limpo, organizado, tudo impecável!!!",
    origem: "Google",
  },
  {
    id: "maria-luiza-marcal",
    nome: "Maria Luiza Marçal",
    depoimento: "Atendimento impecável, saí de lá renovada!",
    origem: "Google",
  },
  {
    id: "vitoria-marcal",
    nome: "Vitória Marçal",
    depoimento: "a Natália que me recebe sempre muito bem",
    origem: "Google",
  },
];
