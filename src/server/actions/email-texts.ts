'use server';

import { emailTextIdSchema, saveEmailTextSchema } from '@/lib/email-texts';
import { failed, succeeded } from '@/lib/result';
import { changeProject, writeProject } from '@/server/project-store';
import { readStoredProject } from '@/server/queries/project';

/** Guarda o assunto, o título, o texto e o botão de um e-mail do sistema. */
export const saveEmailText = async (input: unknown) =>
  changeProject(async () => {
    const parsed = saveEmailTextSchema.safeParse(input);
    if (!parsed.success) {
      return failed(parsed.error.issues[0].message);
    }
    const { id, ...text } = parsed.data;
    const stored = await readStoredProject();
    await writeProject({
      ...stored,
      emailTexts: { ...stored.emailTexts, [id]: text },
    });
    return succeeded('Texto salvo. A prévia já mostra o resultado.');
  });

/** Apaga o que foi editado em um e-mail. Ele volta ao texto original. */
export const resetEmailText = async (input: unknown) =>
  changeProject(async () => {
    const parsed = emailTextIdSchema.safeParse(input);
    if (!parsed.success) {
      return failed('Escolha um e-mail.');
    }
    const stored = await readStoredProject();
    await writeProject({
      ...stored,
      emailTexts: { ...stored.emailTexts, [parsed.data.id]: undefined },
    });
    return succeeded('O e-mail voltou ao texto original.');
  });
