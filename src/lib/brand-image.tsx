import type { Project } from '@/lib/project';
import { resolveBrandColor } from '@/lib/theme';

/** Fundo das imagens geradas (ícone da aba e imagem de compartilhamento). */
export const brandImageBackground = (project: Project) =>
  `linear-gradient(135deg, ${resolveBrandColor(project.theme.color)}, #0b0c12)`;

export const brandInitial = (project: Project) =>
  project.name.trim().charAt(0).toUpperCase() || 'M';
