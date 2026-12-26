import { converterV1, ExperimentoV1, FarinhaV1, lerExperimentoV1 } from '../converterV1';

const farinhas: FarinhaV1[] = [
  { id: 1, nome: 'Manitoba', marca: 'Dalla Giovanna', proteina_pct: 14, observacoes: 'forte' },
  { id: 2, nome: 'T65', marca: 'Moinho Francês', proteina_pct: 12.5 },
];

const base: ExperimentoV1 = {
  nome: 'Campanha',
  categoria: 'Sourdough',
  data: '2026-10-12',
  farinha_id: 2,
  farinha_g: 500,
  hidratacao_pct: 75,
  fermentacao_horas: 18,
  inoculacao_levain_pct: 20,
  clima: { temperatura: 22, umidade: 60 },
  avaliacao: { geral: 4, miolo: 5, crosta: 3 },
  observacoes: 'boa',
  favorito: true,
};

// Gerador de ids previsível para os testes
const sequencia = () => {
  let n = 0;
  return () => `id-${++n}`;
};

describe('converterV1', () => {
  it('troca os ids numéricos por novos e liga a fornada à farinha certa', () => {
    const r = converterV1(farinhas, [base], sequencia());
    expect(r.ingredientes.map((i) => i.id)).toEqual(['id-1', 'id-2']);
    expect(r.fornadas[0].farinhaId).toBe('id-2');
  });

  it('separa a avaliação e o clima em colunas próprias', () => {
    const r = converterV1(farinhas, [base], sequencia());
    expect(r.fornadas[0]).toMatchObject({ temperaturaC: 22, umidadePct: 60, levainPct: 20, favorito: true });
    expect(r.avaliacoes[0]).toMatchObject({ fornadaId: r.fornadas[0].id, geral: 4, miolo: 5, crosta: 3 });
  });

  it('mantém a fornada mesmo quando a farinha da v1 não existe mais', () => {
    const r = converterV1(farinhas, [{ ...base, farinha_id: 99 }], sequencia());
    expect(r.fornadas).toHaveLength(1);
    expect(r.fornadas[0].farinhaId).toBeNull();
  });

  it('aceita fornada sem clima registrado', () => {
    const r = converterV1(farinhas, [{ ...base, clima: null }], sequencia());
    expect(r.fornadas[0]).toMatchObject({ temperaturaC: null, umidadePct: null });
  });

  it('gera um id diferente para cada registro', () => {
    const r = converterV1(farinhas, [base, base], sequencia());
    const ids = [...r.ingredientes, ...r.fornadas, ...r.avaliacoes].map((x) => x.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('lerExperimentoV1', () => {
  it('converte os campos JSON e o favorito 0/1 da linha crua', () => {
    const { clima, avaliacao, favorito, ...resto } = base;
    const e = lerExperimentoV1({
      ...resto,
      clima_json: JSON.stringify(clima),
      avaliacao_json: JSON.stringify(avaliacao),
      favorito: 1,
    });
    expect(e).toEqual(base);
  });

  it('entende clima vazio', () => {
    const { clima, avaliacao, favorito, ...resto } = base;
    const e = lerExperimentoV1({ ...resto, clima_json: null, avaliacao_json: JSON.stringify(avaliacao), favorito: 0 });
    expect(e.clima).toBeNull();
    expect(e.favorito).toBe(false);
  });
});
