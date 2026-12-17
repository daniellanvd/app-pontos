import 'server-only';

import { cache } from 'react';
import { asc } from 'drizzle-orm';
import { unstable_cache } from 'next/cache';

import { buildRoles, type Role, type StoredRole } from '@/lib/access';
import { getDb } from '@/server/db';
import { roles } from '@/server/db/schema';
import { demoStore } from '@/server/demo-store';

export const rolesCacheTag = 'roles';

// Os papéis valem para teste e produção. O prazo faz um ambiente enxergar o
// que foi salvo no outro, que não consegue avisar este cache.
const sharedSeconds = 60;

const readFromDatabase = unstable_cache(
  async (): Promise<StoredRole[]> => {
    const db = getDb();
    if (!db) {
      return [];
    }
    return db
      .select({
        id: roles.id,
        name: roles.name,
        description: roles.description,
        permissions: roles.permissions,
      })
      .from(roles)
      .orderBy(asc(roles.createdAt));
  },
  [rolesCacheTag],
  { tags: [rolesCacheTag], revalidate: sharedSeconds },
);

const globalForWarning = globalThis as unknown as { rolesWarned?: boolean };

/** Os papéis salvos na tela, sem os do sistema. */
export const readStoredRoles = async (): Promise<StoredRole[]> => {
  if (!getDb()) {
    return demoStore.readRoles();
  }
  try {
    return await readFromDatabase();
  } catch {
    if (!globalForWarning.rolesWarned) {
      globalForWarning.rolesWarned = true;
      console.warn(
        'Papéis: a tabela roles não respondeu. Rode npm run db:push. Até lá valem só os papéis de administrador e membro.',
      );
    }
    return [];
  }
};

/** Todos os papéis do projeto: administrador, membro e os criados na tela. */
export const listRoles = cache(async (): Promise<Role[]> =>
  buildRoles(await readStoredRoles()),
);
