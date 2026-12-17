import 'server-only';

import { cache } from 'react';
import { eq } from 'drizzle-orm';
import { unstable_cache } from 'next/cache';

import {
  buildProject,
  parseStoredProject,
  type Project,
  type StoredProject,
} from '@/lib/project';
import { getDb } from '@/server/db';
import { projectSettings } from '@/server/db/schema';
import { demoStore } from '@/server/demo-store';

export const projectRowId = 'project';
export const projectCacheTag = 'project-settings';

// As configurações valem para teste e produção. O prazo faz um ambiente
// enxergar o que foi salvo no outro, que não consegue avisar este cache.
const sharedSeconds = 60;

const readFromDatabase = unstable_cache(
  async (): Promise<StoredProject> => {
    const db = getDb();
    if (!db) {
      return {};
    }
    const [row] = await db
      .select({ values: projectSettings.values })
      .from(projectSettings)
      .where(eq(projectSettings.id, projectRowId))
      .limit(1);
    return parseStoredProject(row?.values);
  },
  [projectCacheTag],
  { tags: [projectCacheTag], revalidate: sharedSeconds },
);

const globalForWarning = globalThis as unknown as { projectWarned?: boolean };

/** O que foi salvo em /app/configuracoes, sem os valores iniciais. */
export const readStoredProject = async (): Promise<StoredProject> => {
  if (!getDb()) {
    return demoStore.readProject();
  }
  try {
    return await readFromDatabase();
  } catch {
    if (!globalForWarning.projectWarned) {
      globalForWarning.projectWarned = true;
      console.warn(
        'Configurações do projeto: a tabela project_settings não respondeu. Rode npm run db:push. Até lá valem os valores de src/config/app.ts.',
      );
    }
    return {};
  }
};

/** Nome, frase, contato, tema e e-mail do projeto, já com o que foi salvo. */
export const getProject = cache(async (): Promise<Project> =>
  buildProject(await readStoredProject()),
);
