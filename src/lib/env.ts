import { z } from 'zod';

const optionalText = z.preprocess(
  (value) => (typeof value === 'string' && value.trim() === '' ? undefined : value),
  z.string().trim().optional(),
);

const loginKeys = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY',
  'SUPABASE_SECRET_KEY',
] as const;

const envSchema = z
  .object({
    NEXT_PUBLIC_SUPABASE_URL: optionalText.refine(
      (value) => value === undefined || /^https?:\/\//.test(value),
      'deve começar com https://',
    ),
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: optionalText,
    SUPABASE_SECRET_KEY: optionalText,
    DATABASE_URL: optionalText.refine(
      (value) => value === undefined || /^postgres(ql)?:\/\//.test(value),
      'deve começar com postgresql://',
    ),
    RESEND_API_KEY: optionalText,
    EMAIL_FROM: optionalText,
    VERCEL_ENV: optionalText,
    VERCEL_PROJECT_PRODUCTION_URL: optionalText,
  })
  .superRefine((values, context) => {
    const missing = loginKeys.filter((key) => !values[key]);
    if (missing.length === 0 || missing.length === loginKeys.length) {
      return;
    }
    // Login pela metade deixaria a área logada aberta sem ninguém perceber.
    missing.forEach((key) => {
      context.addIssue({
        code: 'custom',
        path: [key],
        message: 'está em branco e o login precisa das três chaves do Supabase',
      });
    });
  });

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY,
  DATABASE_URL: process.env.DATABASE_URL,
  RESEND_API_KEY: process.env.RESEND_API_KEY,
  EMAIL_FROM: process.env.EMAIL_FROM,
  VERCEL_ENV: process.env.VERCEL_ENV,
  VERCEL_PROJECT_PRODUCTION_URL: process.env.VERCEL_PROJECT_PRODUCTION_URL,
});

if (!parsed.success) {
  const names = parsed.error.issues
    .map((issue) => `${issue.path.join('.')} ${issue.message}`)
    .join('; ');
  throw new Error(`Confira o arquivo .env.local: ${names}`);
}

export const env = parsed.data;

export const isAuthConfigured = () => loginKeys.every((key) => env[key]);

export const isDatabaseConfigured = () => Boolean(env.DATABASE_URL);

export const isEmailConfigured = () => Boolean(env.RESEND_API_KEY);

/**
 * Conta nova só precisa confirmar o e-mail quando o sistema consegue escrever
 * para qualquer pessoa: chave do Resend e remetente de um domínio verificado.
 */
export const isAccountConfirmationOn = () =>
  Boolean(env.RESEND_API_KEY && env.EMAIL_FROM);

export const isDemoMode = () => !isAuthConfigured() && !isDatabaseConfigured();
