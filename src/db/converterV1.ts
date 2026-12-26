import { avaliacoes, fornadas, ingredientes } from './schema';

// Formato dos dados da v1 (tabelas `farinhas` e `experimentos`, com ids numéricos)
export interface FarinhaV1 {
  id: number;
  nome: string;
  marca: string;
  proteina_pct: number;
  observacoes?: string | null;
}

export interface ExperimentoV1 {
  nome: string;
  categoria: string;
  data: string;
  farinha_id: number;
  farinha_g: number;
  hidratacao_pct: number;
  fermentacao_horas: number;
  inoculacao_levain_pct: number;
  clima?: { temperatura: number; umidade: number } | null;
  avaliacao: { geral: number; miolo: number; crosta: number };
  observacoes?: string | null;
  favorito: boolean;
}

export interface DadosV2 {
  ingredientes: (typeof ingredientes.$inferInsert)[];
  fornadas: (typeof fornadas.$inferInsert)[];
  avaliacoes: (typeof avaliacoes.$inferInsert)[];
}

// Converte os dados da v1 para as tabelas da v2: troca os ids numéricos por UUIDs,
// liga cada fornada à farinha certa e separa a avaliação na tabela própria.
// Função pura (recebe o gerador de ids), para poder ser testada sem banco.
export function converterV1(farinhasV1: FarinhaV1[], experimentosV1: ExperimentoV1[], gerarId: () => string): DadosV2 {
  const idPorFarinhaV1 = new Map<number, string>();

  const ingredientesV2 = farinhasV1.map((f) => {
    const id = gerarId();
    idPorFarinhaV1.set(f.id, id);
    return {
      id,
      tipo: 'farinha' as const,
      nome: f.nome,
      marca: f.marca,
      proteinaPct: f.proteina_pct,
      observacoes: f.observacoes ?? null,
    };
  });

  const fornadasV2: DadosV2['fornadas'] = [];
  const avaliacoesV2: DadosV2['avaliacoes'] = [];

  for (const e of experimentosV1) {
    const id = gerarId();
    fornadasV2.push({
      id,
      nome: e.nome,
      categoria: e.categoria,
      data: e.data,
      // Farinha que não existe mais na v1 vira "sem farinha", em vez de perder a fornada
      farinhaId: idPorFarinhaV1.get(e.farinha_id) ?? null,
      farinhaG: e.farinha_g,
      hidratacaoPct: e.hidratacao_pct,
      fermentacaoHoras: e.fermentacao_horas,
      levainPct: e.inoculacao_levain_pct,
      temperaturaC: e.clima?.temperatura ?? null,
      umidadePct: e.clima?.umidade ?? null,
      observacoes: e.observacoes ?? null,
      favorito: e.favorito,
    });
    avaliacoesV2.push({ id: gerarId(), fornadaId: id, ...e.avaliacao });
  }

  return { ingredientes: ingredientesV2, fornadas: fornadasV2, avaliacoes: avaliacoesV2 };
}

// Linha crua da tabela `experimentos` da v1 (clima e avaliação em JSON, favorito 0/1)
export interface ExperimentoRowV1 extends Omit<ExperimentoV1, 'clima' | 'avaliacao' | 'favorito'> {
  clima_json: string | null;
  avaliacao_json: string;
  favorito: number;
}

export function lerExperimentoV1(row: ExperimentoRowV1): ExperimentoV1 {
  const { clima_json, avaliacao_json, ...resto } = row;
  return {
    ...resto,
    clima: clima_json ? JSON.parse(clima_json) : null,
    avaliacao: JSON.parse(avaliacao_json),
    favorito: row.favorito === 1,
  };
}
