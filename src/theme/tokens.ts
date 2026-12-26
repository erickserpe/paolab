// Tokens do design system "Tactile Editorial Craft".
// Toda cor, fonte, espaçamento e raio do app sai daqui; telas e componentes não usam valores soltos.

export type Esquema = 'claro' | 'escuro';

export interface Cores {
  fundo: string;
  superficie: string;
  texto: string;
  textoSuave: string;
  textoSobrePrimaria: string;
  primaria: string;
  borda: string;
  clima: string;
  climaSuave: string;
  textoSobreClima: string;
  estrela: string;
  perigo: string;
  perigoSuave: string;
  sombra: string;
}

const claro: Cores = {
  fundo: '#FFF8E8',
  superficie: '#FFFDF8',
  texto: '#3B2416',
  textoSuave: '#8B5E34',
  textoSobrePrimaria: '#FFFFFF',
  primaria: '#633B22',
  borda: '#D8CDBB',
  clima: '#155E63',
  climaSuave: '#E3F1EF',
  textoSobreClima: '#FFFFFF',
  estrela: '#8A5A00',
  perigo: '#A12A2A',
  perigoSuave: '#FBEBEB',
  sombra: 'rgba(59, 36, 22, 0.45)',
};

const escuro: Cores = {
  fundo: '#1A1310',
  superficie: '#251C17',
  texto: '#F3E9DA',
  textoSuave: '#C9A27E',
  textoSobrePrimaria: '#1A1310',
  primaria: '#D9A273',
  borda: '#3F322A',
  clima: '#1E5458',
  climaSuave: '#173235',
  textoSobreClima: '#F3E9DA',
  estrela: '#E5B548',
  perigo: '#E57373',
  perigoSuave: '#3A2020',
  sombra: 'rgba(0, 0, 0, 0.6)',
};

export const paletas: Record<Esquema, Cores> = { claro, escuro };

export const fontes = {
  titulo: 'Fraunces_600SemiBold',
  tituloForte: 'Fraunces_700Bold',
  mono: 'JetBrainsMono_500Medium',
  monoForte: 'JetBrainsMono_700Bold',
} as const;

// Escala de espaçamento em múltiplos de 4
export const espaco = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const raio = { sm: 8, md: 10, lg: 12, xl: 20, pill: 999 } as const;

export const texto = {
  legenda: 12,
  pequeno: 13,
  corpo: 15,
  destaque: 16,
  subtitulo: 20,
  titulo: 24,
  tituloGrande: 30,
} as const;

export interface Tema {
  esquema: Esquema;
  cores: Cores;
  fontes: typeof fontes;
  espaco: typeof espaco;
  raio: typeof raio;
  texto: typeof texto;
}

export function criarTema(esquema: Esquema): Tema {
  return { esquema, cores: paletas[esquema], fontes, espaco, raio, texto };
}
