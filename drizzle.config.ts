import type { Config } from 'drizzle-kit';

// Gera as migrações em ./drizzle a partir de src/db/schema.ts:
//   npm run db:generate
export default {
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'sqlite',
  driver: 'expo',
} satisfies Config;
