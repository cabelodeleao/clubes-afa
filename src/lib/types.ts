export type ClubeInscrito = {
  nome: string;
  valor: number;
};

export type Cadete = {
  numero: string;
  nome: string;
  clubes: ClubeInscrito[];
  valorTotal: number;
};

export type ClubeInfo = {
  nome: string;
  valor: number;
  icone: string;
};
