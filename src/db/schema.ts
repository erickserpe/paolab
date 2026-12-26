import { sql } from 'drizzle-orm';
import { index, integer, real, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';

// Convenções da v2 em todas as tabelas, pensando na sincronização futura:
// - id em UUID gerado no próprio aparelho (dois aparelhos podem criar registros sem conflito)
// - created_at / updated_at em ISO 8601 (UTC)
// - deleted_at: excluir marca a data em vez de apagar a linha (a exclusão também precisa sincronizar)
// - user_id: vazio enquanto não houver conta
const colunasPadrao = {
  id: text('id').primaryKey(),
  createdAt: text('created_at')
    .notNull()
    .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
  updatedAt: text('updated_at')
    .notNull()
    .default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))`),
  deletedAt: text('deleted_at'),
  userId: text('user_id'),
};

// Ingredientes da despensa. Nesta fase só farinhas; na fase 1 entram os outros tipos.
export const ingredientes = sqliteTable(
  'ingredientes',
  {
    ...colunasPadrao,
    tipo: text('tipo', { enum: ['farinha', 'outro'] })
      .notNull()
      .default('farinha'),
    nome: text('nome').notNull(),
    marca: text('marca'),
    proteinaPct: real('proteina_pct'),
    observacoes: text('observacoes'),
  },
  (t) => [index('ingredientes_tipo_idx').on(t.tipo)],
);

export const fornadas = sqliteTable(
  'fornadas',
  {
    ...colunasPadrao,
    nome: text('nome').notNull(),
    categoria: text('categoria').notNull(),
    data: text('data').notNull(),
    farinhaId: text('farinha_id').references(() => ingredientes.id),
    farinhaG: real('farinha_g').notNull(),
    hidratacaoPct: real('hidratacao_pct').notNull(),
    fermentacaoHoras: real('fermentacao_horas').notNull(),
    levainPct: real('levain_pct').notNull(),
    temperaturaC: real('temperatura_c'),
    umidadePct: real('umidade_pct'),
    observacoes: text('observacoes'),
    favorito: integer('favorito', { mode: 'boolean' }).notNull().default(false),
  },
  (t) => [index('fornadas_data_idx').on(t.data), index('fornadas_farinha_idx').on(t.farinhaId)],
);

// Avaliação sensorial: uma por fornada (1:1), em tabela própria para permitir consultas por nota.
export const avaliacoes = sqliteTable(
  'avaliacoes',
  {
    ...colunasPadrao,
    fornadaId: text('fornada_id')
      .notNull()
      .references(() => fornadas.id),
    geral: integer('geral').notNull(),
    miolo: integer('miolo').notNull(),
    crosta: integer('crosta').notNull(),
  },
  (t) => [uniqueIndex('avaliacoes_fornada_idx').on(t.fornadaId)],
);

export type IngredienteRow = typeof ingredientes.$inferSelect;
export type FornadaRow = typeof fornadas.$inferSelect;
export type AvaliacaoRow = typeof avaliacoes.$inferSelect;
