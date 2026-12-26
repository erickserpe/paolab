import { drizzle } from 'drizzle-orm/expo-sqlite';
import { openDatabaseSync } from 'expo-sqlite';
import * as schema from './schema';

// Mesmo arquivo da v1: assim a importação dos dados antigos lê as tabelas da v1 direto daqui.
export const sqlite = openDatabaseSync('paolab.db');

// WAL: leituras e escritas sem travar umas às outras. foreign_keys: o SQLite só valida
// as referências entre tabelas com isso ligado.
sqlite.execSync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');

export const db = drizzle(sqlite, { schema });
export type Db = typeof db;
