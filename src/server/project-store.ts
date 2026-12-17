import 'server-only';

import { eq } from 'drizzle-orm';
import { revalidatePath, updateTag } from 'next/cache';

import type { StoredProject } from '@/lib/project';
import { failed, type ActionResult } from '@/lib/result';
import { can } from '@/server/auth';
import { getDb } from '@/server/db';
import { projectSettings } from '@/server/db/schema';
import { demoStore } from '@/server/demo-store';
import { projectCacheTag, projectRowId } from '@/server/queries/project';

/*
  Gravação das configurações do projeto. A tabela project_settings guarda duas
  linhas: uma com o que foi salvo nas telas e outra só com a imagem da
  logomarca, para ela não viajar junto em toda leitura.
*/

const logoRowId = 'logo';

const upsert = async (id: string, values: unknown) => {
  const db = getDb();
  if (!db) {
    return false;
  }
  await db
    .insert(projectSettings)
    .values({ id, values })
    .onConflictDoUpdate({
      target: projectSettings.id,
      set: { values, updatedAt: new Date() },
    });
  return true;
};

export const writeProject = async (values: StoredProject) => {
  if (!(await upsert(projectRowId, values))) {
    demoStore.writeProject(values);
  }
};

/** Faz o site inteiro mostrar o que acabou de ser salvo. */
export const refreshProject = () => {
  updateTag(projectCacheTag);
  revalidatePath('/', 'layout');
};

/** Imagem da logomarca enviada pela tela, em base64. Sem envio, devolve null. */
export const readLogoImage = async (): Promise<string | null> => {
  const db = getDb();
  if (!db) {
    return demoStore.readLogo();
  }
  const [row] = await db
    .select({ values: projectSettings.values })
    .from(projectSettings)
    .where(eq(projectSettings.id, logoRowId))
    .limit(1);
  const image = (row?.values as { image?: unknown } | undefined)?.image;
  return typeof image === 'string' ? image : null;
};

export const writeLogoImage = async (image: string) => {
  if (!(await upsert(logoRowId, { image }))) {
    demoStore.writeLogo(image);
  }
};

export const deleteLogoImage = async () => {
  const db = getDb();
  if (!db) {
    demoStore.writeLogo(null);
    return;
  }
  await db.delete(projectSettings).where(eq(projectSettings.id, logoRowId));
};

/**
 * Caminho das ações de configuração que não cabem em um formulário só: confere
 * a permissão, esconde erros inesperados e, se deu certo, faz o site mostrar o
 * valor novo.
 */
export const changeProject = async (
  work: () => Promise<ActionResult>,
): Promise<ActionResult> => {
  if (!(await can('settings.manage'))) {
    return failed('O seu papel não permite alterar isto.');
  }
  let result: ActionResult;
  try {
    result = await work();
  } catch (error) {
    console.error(
      'Salvar configurações falhou:',
      error instanceof Error ? error.name : 'erro desconhecido',
    );
    return failed(
      'Não foi possível salvar. Se o banco acabou de ser conectado, rode npm run db:push.',
    );
  }
  if (result.ok) {
    refreshProject();
  }
  return result;
};
