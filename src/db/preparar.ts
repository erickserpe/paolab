import { count } from 'drizzle-orm';
import { db, sqlite } from './client';
import { converterV1, ExperimentoRowV1, FarinhaV1, lerExperimentoV1, DadosV2 } from './converterV1';
import { novoId } from './ids';
import { avaliacoes, fornadas, ingredientes } from './schema';
import { EXPERIMENTOS_MOCK, FARINHAS_MOCK } from '../mocks/dadosExemplo';

async function gravar(dados: DadosV2) {
  await db.transaction(async (tx) => {
    if (dados.ingredientes.length) await tx.insert(ingredientes).values(dados.ingredientes);
    if (dados.fornadas.length) await tx.insert(fornadas).values(dados.fornadas);
    if (dados.avaliacoes.length) await tx.insert(avaliacoes).values(dados.avaliacoes);
  });
}

const tabelaExiste = (nome: string) =>
  sqlite.getFirstSync<{ name: string }>("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?", [nome]) !==
  null;

// Traz os dados da v1 (tabelas `farinhas` e `experimentos`) para o banco novo, uma única vez.
// Depois de copiar, as tabelas antigas são renomeadas para v1_* em vez de apagadas, como cópia de segurança.
export async function importarDadosV1(): Promise<number> {
  if (!tabelaExiste('experimentos')) return 0;

  const farinhasV1 = tabelaExiste('farinhas') ? sqlite.getAllSync<FarinhaV1>('SELECT * FROM farinhas') : [];
  const experimentosV1 = sqlite.getAllSync<ExperimentoRowV1>('SELECT * FROM experimentos').map(lerExperimentoV1);

  await gravar(converterV1(farinhasV1, experimentosV1, novoId));

  sqlite.execSync('ALTER TABLE experimentos RENAME TO v1_experimentos;');
  if (tabelaExiste('farinhas')) sqlite.execSync('ALTER TABLE farinhas RENAME TO v1_farinhas;');
  return experimentosV1.length;
}

// Em desenvolvimento, um banco vazio recebe dados de exemplo para as telas não ficarem vazias.
export async function popularExemploSeVazio(): Promise<void> {
  const [{ total }] = await db.select({ total: count() }).from(fornadas);
  if (total > 0) return;
  const farinhasV1 = FARINHAS_MOCK.map((f, i) => ({ ...f, id: i + 1 }));
  await gravar(converterV1(farinhasV1, EXPERIMENTOS_MOCK, novoId));
}
