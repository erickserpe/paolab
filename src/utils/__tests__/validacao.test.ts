import { lerNumero, validarFaixa } from '../validacao';

describe('lerNumero', () => {
  it('aceita ponto e vírgula como separador decimal', () => {
    expect(lerNumero('12.5')).toBe(12.5);
    expect(lerNumero('12,5')).toBe(12.5);
  });

  it('ignora espaços nas pontas', () => {
    expect(lerNumero('  75 ')).toBe(75);
  });

  it('devolve NaN para campo vazio ou texto', () => {
    expect(lerNumero('')).toBeNaN();
    expect(lerNumero('abc')).toBeNaN();
  });
});

describe('validarFaixa', () => {
  it('aceita valores dentro da faixa, incluindo os limites', () => {
    expect(validarFaixa(50, 50, 100, 'a hidratação', '%')).toBeUndefined();
    expect(validarFaixa(100, 50, 100, 'a hidratação', '%')).toBeUndefined();
  });

  it('recusa valores fora da faixa com a mensagem certa', () => {
    expect(validarFaixa(120, 50, 100, 'a hidratação', '%')).toBe('A hidratação deve ficar entre 50% e 100%.');
  });

  it('pede o valor quando o campo está vazio', () => {
    expect(validarFaixa(NaN, 50, 100, 'a hidratação', '%')).toBe('Informe a hidratação.');
  });
});
