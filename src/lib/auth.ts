import { z } from 'zod';

export const passwordMinLength = 8;
const passwordMaxLength = 72;
const nameMaxLength = 80;

const email = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email('Digite um e-mail válido.'));

const newPassword = z
  .string()
  .min(
    passwordMinLength,
    `A senha precisa de pelo menos ${passwordMinLength} caracteres.`,
  )
  .max(
    passwordMaxLength,
    `A senha pode ter até ${passwordMaxLength} caracteres.`,
  );

/** Código que chega no link do e-mail de confirmação ou de senha nova. */
const linkToken = z.string().min(1, 'Este link não é válido.').max(200);

export const signInSchema = z.object({
  email,
  password: z.string().min(1, 'Digite sua senha.').max(passwordMaxLength),
});

export const signUpSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Digite seu nome.')
    .max(nameMaxLength, `O nome pode ter até ${nameMaxLength} caracteres.`),
  email,
  password: newPassword,
});

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z.object({
  token: linkToken,
  password: newPassword,
});

export const confirmAccountSchema = z.object({ token: linkToken });

export const acceptInviteSchema = signUpSchema
  .pick({ name: true })
  .extend({ token: linkToken, password: newPassword });

/**
 * A sessão fica em cookies que o JavaScript da página não consegue ler.
 * Todo o login acontece no servidor, então o navegador não precisa deles.
 */
export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: 'lax',
  secure: process.env.NODE_ENV === 'production',
} as const;

export const accountNameSchema = signUpSchema.pick({ name: true });

export const changePasswordSchema = z.object({
  currentPassword: z
    .string()
    .min(1, 'Digite sua senha atual.')
    .max(passwordMaxLength),
  password: newPassword,
});

export const changeEmailSchema = z.object({
  email,
  currentPassword: z
    .string()
    .min(1, 'Digite sua senha atual.')
    .max(passwordMaxLength),
});

/** Código do link que confirma a troca de e-mail. É maior que os outros. */
export const confirmEmailChangeSchema = z.object({
  token: z.string().min(1, 'Este link não é válido.').max(1200),
});
