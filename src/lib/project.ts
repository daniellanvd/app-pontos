import { z } from 'zod';

import {
  appConfig,
  type AppLogo,
  type ThemeFont,
  type ThemeMode,
  type ThemeStyle,
} from '@/config/app';
import { adminRoleId, memberRoleId } from '@/lib/access';
import {
  resolveEmailTexts,
  storedEmailTextsSchema,
  type EmailTexts,
} from '@/lib/email-texts';
import { logoMaxSide, uploadedLogoPath } from '@/lib/logo';

/*
  O que a pessoa dona do projeto edita em /app/configuracoes. Os valores
  iniciais vêm de src/config/app.ts e o que ela salva fica no banco.
*/

export const themeStyles = ['clean', 'gradient', 'glass'] as const;
export const themeModes = ['light', 'dark'] as const;
export const themeFonts = ['modern', 'friendly', 'elegant'] as const;

export const projectNameMaxLength = 40;
export const projectTaglineMaxLength = 120;
export const emailSignatureMaxLength = 160;

const optionalEmail = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.union([z.literal(''), z.email('Digite um e-mail válido.')]));

export const projectDetailsSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Digite o nome do projeto.')
    .max(
      projectNameMaxLength,
      `O nome pode ter até ${projectNameMaxLength} caracteres.`,
    ),
  tagline: z
    .string()
    .trim()
    .max(
      projectTaglineMaxLength,
      `A frase pode ter até ${projectTaglineMaxLength} caracteres.`,
    ),
  contactEmail: optionalEmail,
});

export const projectThemeSchema = z.object({
  color: z
    .string()
    .trim()
    .regex(/^#[0-9a-fA-F]{6}$/, 'Use uma cor em hexadecimal, como #5b47b3.'),
  style: z.enum(themeStyles),
  mode: z.enum(themeModes),
  font: z.enum(themeFonts),
});

export const projectEmailSchema = z.object({
  senderName: z
    .string()
    .trim()
    .max(
      projectNameMaxLength,
      `O nome pode ter até ${projectNameMaxLength} caracteres.`,
    ),
  replyTo: optionalEmail,
  signature: z
    .string()
    .trim()
    .max(
      emailSignatureMaxLength,
      `A assinatura pode ter até ${emailSignatureMaxLength} caracteres.`,
    ),
});

export const signUpModes = ['open', 'invite'] as const;
export type SignUpMode = (typeof signUpModes)[number];

/** Quem pode criar conta e com qual papel a conta nova começa. */
export const projectAccessSchema = z.object({
  signUp: z.enum(signUpModes),
  defaultRole: z
    .string()
    .trim()
    .min(1, 'Escolha um papel.')
    .max(60)
    .refine(
      (role) => role !== adminRoleId,
      'Conta nova não pode começar como administradora.',
    ),
});

const logoSide = z.number().int().min(1).max(logoMaxSide);

/** Logomarca enviada pela tela. A imagem fica guardada à parte, aqui só o tamanho. */
export const projectLogoSchema = z.object({
  width: logoSide,
  height: logoSide,
  showName: z.boolean(),
  /** Muda a cada envio, para o navegador buscar a imagem nova. */
  version: z.string().regex(/^[a-z0-9]{4,20}$/),
});

export type ProjectDetails = z.output<typeof projectDetailsSchema>;
export type ProjectTheme = z.output<typeof projectThemeSchema>;
export type ProjectEmail = z.output<typeof projectEmailSchema>;
export type ProjectAccess = z.output<typeof projectAccessSchema>;

/** Cada parte salva. Uma parte ausente ou inválida volta ao valor inicial. */
const storedProjectSchema = z.object({
  details: projectDetailsSchema.optional().catch(undefined),
  theme: projectThemeSchema.optional().catch(undefined),
  email: projectEmailSchema.optional().catch(undefined),
  access: projectAccessSchema.optional().catch(undefined),
  logo: projectLogoSchema.optional().catch(undefined),
  emailTexts: storedEmailTextsSchema.optional().catch(undefined),
});

export type StoredProject = z.output<typeof storedProjectSchema>;
export type ProjectSection = keyof StoredProject;

export const parseStoredProject = (value: unknown): StoredProject => {
  const parsed = storedProjectSchema.safeParse(value ?? {});
  return parsed.success ? parsed.data : {};
};

export interface Project extends ProjectDetails {
  logo: AppLogo | null;
  theme: ProjectTheme & { contrast?: string };
  email: ProjectEmail;
  /** Assunto e texto de cada e-mail do sistema, já com o que foi editado. */
  emailTexts: EmailTexts;
  access: ProjectAccess;
}

const logoOf = (stored: StoredProject): AppLogo | null => {
  if (!stored.logo) {
    return appConfig.logo;
  }
  const { width, height, showName, version } = stored.logo;
  return {
    src: uploadedLogoPath(version),
    width,
    height,
    showName,
    isUploaded: true,
  };
};

/** Junta o que foi salvo com os valores iniciais de src/config/app.ts. */
export const buildProject = (stored: StoredProject): Project => ({
  name: stored.details?.name ?? appConfig.name,
  tagline: stored.details?.tagline ?? appConfig.tagline,
  contactEmail: stored.details?.contactEmail ?? appConfig.contactEmail,
  logo: logoOf(stored),
  theme: { ...appConfig.theme, ...stored.theme },
  email: stored.email ?? { senderName: '', replyTo: '', signature: '' },
  emailTexts: resolveEmailTexts(stored.emailTexts),
  access: stored.access ?? { signUp: 'open', defaultRole: memberRoleId },
});

export const themeStyleLabels: Record<ThemeStyle, string> = {
  clean: 'Limpo',
  gradient: 'Degradê',
  glass: 'Vidro',
};

export const themeModeLabels: Record<ThemeMode, string> = {
  light: 'Claro',
  dark: 'Escuro',
};

export const themeFontLabels: Record<ThemeFont, string> = {
  modern: 'Moderna',
  friendly: 'Amigável',
  elegant: 'Elegante',
};
