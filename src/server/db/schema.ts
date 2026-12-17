import { date, index, jsonb, text, timestamp, uuid } from 'drizzle-orm/pg-core';

import { itemStatuses } from '../../lib/items';
import { dataEnum, dataTable, sharedTable } from './tables';

// Os esquemas precisam sair deste arquivo para o `npm run db:push` criá-los.
export { dataSchema, sharedSchema } from './tables';

export const itemStatus = dataEnum('item_status', itemStatuses);

// enableRLS sem policies fecha a Data API pública do Supabase para esta tabela.
// A aplicação acessa pelo DATABASE_URL e filtra por ownerId em src/server.
export const items = dataTable(
  'items',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    ownerId: text('owner_id').notNull(),
    title: text('title').notNull(),
    status: itemStatus('status').notNull().default('open'),
    category: text('category').notNull(),
    dueDate: date('due_date'),
    completedAt: timestamp('completed_at', { withTimezone: true }),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index('items_owner_id_idx').on(table.ownerId)],
).enableRLS();

// Uma linha só, com o que a pessoa dona do projeto salvou em /app/configuracoes.
// O formato de `values` é conferido por src/lib/project.ts a cada leitura.
// Vale igual no teste e na produção: guarda a regra de quem pode criar conta,
// e o login é um só.
export const projectSettings = sharedTable('project_settings', {
  id: text('id').primaryKey(),
  values: jsonb('values').notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
}).enableRLS();

// Papéis criados ou editados em /app/configuracoes/papeis. O papel de
// administrador é fixo e fica em src/lib/access.ts. O papel de cada conta fica
// no Supabase Auth, não aqui. Como o login é um só, a tabela é compartilhada
// entre teste e produção.
export const roles = sharedTable('roles', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull().default(''),
  permissions: jsonb('permissions').$type<string[]>().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
}).enableRLS();
