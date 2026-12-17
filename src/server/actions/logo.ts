'use server';

import {
  logoMaxSide,
  logoNameSchema,
  logoUploadSchema,
  readPngSize,
} from '@/lib/logo';
import { failed, succeeded } from '@/lib/result';
import {
  changeProject,
  deleteLogoImage,
  writeLogoImage,
  writeProject,
} from '@/server/project-store';
import { readStoredProject } from '@/server/queries/project';

/** Guarda a imagem enviada pela tela. O navegador já manda um PNG pequeno. */
export const saveProjectLogo = async (input: unknown) =>
  changeProject(async () => {
    const parsed = logoUploadSchema.safeParse(input);
    if (!parsed.success) {
      return failed(parsed.error.issues[0].message);
    }
    const size = readPngSize(Buffer.from(parsed.data.image, 'base64'));
    const fits =
      size &&
      size.width > 0 &&
      size.height > 0 &&
      Math.max(size.width, size.height) <= logoMaxSide;
    if (!fits) {
      return failed('Não foi possível ler a imagem. Tente outro arquivo.');
    }
    const stored = await readStoredProject();
    await writeLogoImage(parsed.data.image);
    await writeProject({
      ...stored,
      logo: {
        ...size,
        showName: stored.logo?.showName ?? true,
        version: Date.now().toString(36),
      },
    });
    return succeeded('Logomarca atualizada.');
  });

/** Liga ou desliga o nome do projeto ao lado da imagem enviada. */
export const saveLogoName = async (input: unknown) =>
  changeProject(async () => {
    const parsed = logoNameSchema.safeParse(input);
    const stored = await readStoredProject();
    if (!parsed.success || !stored.logo) {
      return failed('Envie uma imagem antes de mudar isto.');
    }
    await writeProject({
      ...stored,
      logo: { ...stored.logo, showName: parsed.data.showName },
    });
    return succeeded(
      parsed.data.showName
        ? 'O nome aparece ao lado da logomarca.'
        : 'A logomarca aparece sozinha.',
    );
  });

/** Apaga a imagem enviada. O projeto volta ao que está em src/config/app.ts. */
export const removeProjectLogo = async () =>
  changeProject(async () => {
    await writeProject({ ...(await readStoredProject()), logo: undefined });
    await deleteLogoImage();
    return succeeded('Logomarca removida.');
  });
