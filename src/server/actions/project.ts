'use server';

import type { z } from 'zod';

import {
  projectAccessSchema,
  projectDetailsSchema,
  projectEmailSchema,
  projectThemeSchema,
  type ProjectSection,
} from '@/lib/project';
import { failed, succeeded, type ActionResult } from '@/lib/result';
import { can } from '@/server/auth';
import {
  deleteLogoImage,
  refreshProject,
  writeProject,
} from '@/server/project-store';
import { readStoredProject } from '@/server/queries/project';
import { listRoles } from '@/server/queries/roles';

const notAllowed = failed('O seu papel não permite alterar isto.');

interface ProjectActionOptions<Schema extends z.ZodType> {
  section: Exclude<ProjectSection, 'logo' | 'emailTexts'>;
  schema: Schema;
  savedMessage: string;
  /** Conferência que depende de outros dados. Devolve o texto do erro, ou nada. */
  check?: (input: z.output<Schema>) => Promise<string | undefined>;
}

/**
 * Caminho único das ações de configuração: confere a permissão, valida a
 * entrada, salva e faz o site inteiro mostrar o valor novo.
 */
const projectAction =
  <Schema extends z.ZodType>({
    section,
    schema,
    savedMessage,
    check,
  }: ProjectActionOptions<Schema>) =>
  async (input: unknown): Promise<ActionResult> => {
    if (!(await can('settings.manage'))) {
      return notAllowed;
    }
    const parsed = schema.safeParse(input);
    if (!parsed.success) {
      return failed(parsed.error.issues[0].message);
    }
    try {
      const problem = await check?.(parsed.data);
      if (problem) {
        return failed(problem);
      }
      await writeProject({
        ...(await readStoredProject()),
        [section]: parsed.data,
      });
    } catch (error) {
      console.error(
        'Salvar configurações falhou:',
        error instanceof Error ? error.name : 'erro desconhecido',
      );
      return failed(
        'Não foi possível salvar. Se o banco acabou de ser conectado, rode npm run db:push.',
      );
    }
    refreshProject();
    return succeeded(savedMessage);
  };

/**
 * Apaga o que foi salvo de nome, logomarca, aparência, e-mail e textos dos
 * e-mails. O projeto volta aos valores de src/config/app.ts. Quem pode criar
 * conta continua como está.
 */
export const resetProject = async (): Promise<ActionResult> => {
  if (!(await can('settings.manage'))) {
    return notAllowed;
  }
  try {
    const { access } = await readStoredProject();
    await writeProject(access ? { access } : {});
    await deleteLogoImage();
  } catch {
    return failed('Não foi possível voltar aos valores iniciais agora.');
  }
  refreshProject();
  return succeeded('O projeto voltou aos valores iniciais.');
};

export const saveProjectDetails = projectAction({
  section: 'details',
  schema: projectDetailsSchema,
  savedMessage: 'Dados do projeto salvos.',
});

export const saveProjectTheme = projectAction({
  section: 'theme',
  schema: projectThemeSchema,
  savedMessage: 'Aparência salva. O site inteiro já usa o tema novo.',
});

export const saveProjectEmail = projectAction({
  section: 'email',
  schema: projectEmailSchema,
  savedMessage: 'Configurações de e-mail salvas.',
});

export const saveProjectAccess = projectAction({
  section: 'access',
  schema: projectAccessSchema,
  savedMessage: 'Regra de criação de conta salva.',
  check: async ({ defaultRole }) => {
    const roles = await listRoles();
    const known = roles.some((role) => role.id === defaultRole);
    return known ? undefined : 'Esse papel não existe mais. Escolha outro.';
  },
});
