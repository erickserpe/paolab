// Tipos do domínio da v2, usados pelas telas. O banco (src/db) converte as linhas para estes tipos.

export const CATEGORIAS = ['Sourdough', 'Ciabatta', 'Baguette', 'Focaccia', 'Brioche', 'Outro'] as const;
export type CategoriaPao = (typeof CATEGORIAS)[number];

export interface Clima {
  temperatura: number;
  umidade: number;
}

export interface Avaliacao {
  geral: number;
  miolo: number;
  crosta: number;
}

export interface Farinha {
  id: string;
  nome: string;
  marca: string;
  proteinaPct: number;
  observacoes: string | null;
}

export interface FarinhaComUso extends Farinha {
  totalFornadas: number;
}

export type FarinhaInput = Omit<Farinha, 'id'>;

export interface Fornada {
  id: string;
  nome: string;
  categoria: CategoriaPao;
  data: string;
  farinhaId: string | null;
  farinha: { nome: string; marca: string; proteinaPct: number } | null;
  farinhaG: number;
  hidratacaoPct: number;
  fermentacaoHoras: number;
  levainPct: number;
  clima: Clima | null;
  avaliacao: Avaliacao;
  observacoes: string;
  favorito: boolean;
}

export type FornadaInput = Omit<Fornada, 'id' | 'farinha'>;
