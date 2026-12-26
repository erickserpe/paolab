import { and, asc, eq, isNull, sql } from 'drizzle-orm';
import { db } from '../client';
import { agora, novoId } from '../ids';
import { fornadas, ingredientes, IngredienteRow } from '../schema';
import { Farinha, FarinhaComUso, FarinhaInput } from '../../types/dominio';

const paraFarinha = (row: IngredienteRow): Farinha => ({
  id: row.id,
  nome: row.nome,
  marca: row.marca ?? '',
  proteinaPct: row.proteinaPct ?? 0,
  observacoes: row.observacoes,
});

// Quantas fornadas (não excluídas) usam a farinha
const totalFornadas = sql<number>`(
  select count(*) from ${fornadas}
  where ${fornadas.farinhaId} = ${ingredientes.id} and ${fornadas.deletedAt} is null
)`;

export async function listarFarinhas(): Promise<FarinhaComUso[]> {
  const rows = await db
    .select({ ingrediente: ingredientes, totalFornadas })
    .from(ingredientes)
    .where(and(eq(ingredientes.tipo, 'farinha'), isNull(ingredientes.deletedAt)))
    .orderBy(asc(sql`${ingredientes.nome} collate nocase`));
  return rows.map((r) => ({ ...paraFarinha(r.ingrediente), totalFornadas: Number(r.totalFornadas) }));
}

export async function obterFarinha(id: string): Promise<Farinha | null> {
  const row = await db.query.ingredientes.findFirst({
    where: and(eq(ingredientes.id, id), isNull(ingredientes.deletedAt)),
  });
  return row ? paraFarinha(row) : null;
}

export async function criarFarinha(dados: FarinhaInput): Promise<string> {
  const id = novoId();
  await db.insert(ingredientes).values({
    id,
    tipo: 'farinha',
    nome: dados.nome,
    marca: dados.marca,
    proteinaPct: dados.proteinaPct,
    observacoes: dados.observacoes,
  });
  return id;
}

export async function atualizarFarinha(id: string, dados: FarinhaInput): Promise<void> {
  await db
    .update(ingredientes)
    .set({
      nome: dados.nome,
      marca: dados.marca,
      proteinaPct: dados.proteinaPct,
      observacoes: dados.observacoes,
      updatedAt: agora(),
    })
    .where(eq(ingredientes.id, id));
}

// Exclui (marca deleted_at) só se nenhuma fornada usa a farinha; devolve quantas fornadas impediram.
export async function excluirFarinha(id: string): Promise<{ ok: boolean; emUso: number }> {
  const [uso] = await db
    .select({ total: sql<number>`count(*)` })
    .from(fornadas)
    .where(and(eq(fornadas.farinhaId, id), isNull(fornadas.deletedAt)));
  const emUso = Number(uso?.total ?? 0);
  if (emUso > 0) return { ok: false, emUso };

  const quando = agora();
  await db.update(ingredientes).set({ deletedAt: quando, updatedAt: quando }).where(eq(ingredientes.id, id));
  return { ok: true, emUso: 0 };
}
