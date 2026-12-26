import { and, desc, eq, isNull } from 'drizzle-orm';
import { db } from '../client';
import { agora, novoId } from '../ids';
import { AvaliacaoRow, avaliacoes, FornadaRow, fornadas, IngredienteRow, ingredientes } from '../schema';
import { CategoriaPao, Fornada, FornadaInput } from '../../types/dominio';

type Linha = { fornada: FornadaRow; avaliacao: AvaliacaoRow | null; farinha: IngredienteRow | null };

const paraFornada = ({ fornada: f, avaliacao: a, farinha }: Linha): Fornada => ({
  id: f.id,
  nome: f.nome,
  categoria: f.categoria as CategoriaPao,
  data: f.data,
  farinhaId: f.farinhaId,
  farinha: farinha ? { nome: farinha.nome, marca: farinha.marca ?? '', proteinaPct: farinha.proteinaPct ?? 0 } : null,
  farinhaG: f.farinhaG,
  hidratacaoPct: f.hidratacaoPct,
  fermentacaoHoras: f.fermentacaoHoras,
  levainPct: f.levainPct,
  clima: f.temperaturaC != null && f.umidadePct != null ? { temperatura: f.temperaturaC, umidade: f.umidadePct } : null,
  avaliacao: a ? { geral: a.geral, miolo: a.miolo, crosta: a.crosta } : { geral: 0, miolo: 0, crosta: 0 },
  observacoes: f.observacoes ?? '',
  favorito: f.favorito,
});

// Fornada + avaliação + farinha, ignorando o que foi excluído
const consultaBase = () =>
  db
    .select({ fornada: fornadas, avaliacao: avaliacoes, farinha: ingredientes })
    .from(fornadas)
    .leftJoin(avaliacoes, and(eq(avaliacoes.fornadaId, fornadas.id), isNull(avaliacoes.deletedAt)))
    .leftJoin(ingredientes, eq(ingredientes.id, fornadas.farinhaId));

export async function listarFornadas(): Promise<Fornada[]> {
  const rows = await consultaBase()
    .where(isNull(fornadas.deletedAt))
    .orderBy(desc(fornadas.data), desc(fornadas.createdAt));
  return rows.map(paraFornada);
}

export async function obterFornada(id: string): Promise<Fornada | null> {
  const [row] = await consultaBase()
    .where(and(eq(fornadas.id, id), isNull(fornadas.deletedAt)))
    .limit(1);
  return row ? paraFornada(row) : null;
}

const colunasFornada = (d: FornadaInput) => ({
  nome: d.nome,
  categoria: d.categoria,
  data: d.data,
  farinhaId: d.farinhaId,
  farinhaG: d.farinhaG,
  hidratacaoPct: d.hidratacaoPct,
  fermentacaoHoras: d.fermentacaoHoras,
  levainPct: d.levainPct,
  temperaturaC: d.clima?.temperatura ?? null,
  umidadePct: d.clima?.umidade ?? null,
  observacoes: d.observacoes,
  favorito: d.favorito,
});

export async function criarFornada(dados: FornadaInput): Promise<string> {
  const id = novoId();
  await db.transaction(async (tx) => {
    await tx.insert(fornadas).values({ id, ...colunasFornada(dados) });
    await tx.insert(avaliacoes).values({ id: novoId(), fornadaId: id, ...dados.avaliacao });
  });
  return id;
}

export async function atualizarFornada(id: string, dados: FornadaInput): Promise<void> {
  const quando = agora();
  await db.transaction(async (tx) => {
    await tx
      .update(fornadas)
      .set({ ...colunasFornada(dados), updatedAt: quando })
      .where(eq(fornadas.id, id));
    await tx
      .update(avaliacoes)
      .set({ ...dados.avaliacao, updatedAt: quando })
      .where(eq(avaliacoes.fornadaId, id));
  });
}

export async function excluirFornada(id: string): Promise<void> {
  const quando = agora();
  await db.transaction(async (tx) => {
    await tx.update(fornadas).set({ deletedAt: quando, updatedAt: quando }).where(eq(fornadas.id, id));
    await tx.update(avaliacoes).set({ deletedAt: quando, updatedAt: quando }).where(eq(avaliacoes.fornadaId, id));
  });
}

export async function alternarFavorito(id: string, favoritoAtual: boolean): Promise<void> {
  await db.update(fornadas).set({ favorito: !favoritoAtual, updatedAt: agora() }).where(eq(fornadas.id, id));
}
