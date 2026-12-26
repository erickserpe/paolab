import { paletas } from '../tokens';

// Contraste WCAG entre duas cores hexadecimais (#RRGGBB)
function luminancia(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a: string, b: string): number {
  const [claro, escuro] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (escuro + 0.05);
}

// Pares de texto/fundo usados no app; texto comum pede pelo menos 4.5:1 (WCAG AA)
const pares = [
  ['texto', 'fundo'],
  ['texto', 'superficie'],
  ['textoSuave', 'fundo'],
  ['textoSobrePrimaria', 'primaria'],
  ['textoSobreClima', 'clima'],
  ['perigo', 'fundo'],
] as const;

describe.each(Object.entries(paletas))('paleta %s', (_nome, cores) => {
  it.each(pares)('%s sobre %s tem contraste AA', (frente, fundo) => {
    expect(contraste(cores[frente], cores[fundo])).toBeGreaterThanOrEqual(4.5);
  });
});
