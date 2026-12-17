import { existsSync } from 'node:fs';
import { defineConfig } from 'drizzle-kit';

import { dataSchemaName, sharedSchemaName } from './src/lib/environment';

if (existsSync('.env.local')) {
  process.loadEnvFile('.env.local');
}

// Cada comando mexe só no esquema do seu ambiente e no compartilhado:
// `npm run db:push` no de teste e `npm run db:push:producao` no do site publicado.
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/server/db/schema.ts',
  out: './drizzle',
  schemaFilter: [dataSchemaName(), sharedSchemaName],
  dbCredentials: { url: process.env.DATABASE_URL ?? '' },
});
