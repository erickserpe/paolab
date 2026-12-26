import * as Crypto from 'expo-crypto';

// Gera um UUID v4 no próprio aparelho
export const novoId = (): string => Crypto.randomUUID();

// Data e hora atuais em ISO 8601 (UTC), o formato das colunas created_at/updated_at/deleted_at
export const agora = (): string => new Date().toISOString();
