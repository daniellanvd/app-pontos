'use server';

import { createElement } from 'react';
import { redirect } from 'next/navigation';
import type { z } from 'zod';

import { platformHome } from '@/config/navigation';
import { ConfirmAccountEmail } from '@/emails/confirm-account-email';
import { emailCopy } from '@/emails/email-brand';
import { ResetPasswordEmail } from '@/emails/reset-password-email';
import { adminRoleId } from '@/lib/access';
import {
  acceptInviteSchema,
  confirmAccountSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  signInSchema,
  signUpSchema,
} from '@/lib/auth';
import {
  isAccountConfirmationOn,
  isAuthConfigured,
  isEmailConfigured,
} from '@/lib/env';
import { failed, succeeded, type ActionResult } from '@/lib/result';
import { sendEmail } from '@/server/email';
import { hasAnyAccount } from '@/server/queries/members';
import { getProject } from '@/server/queries/project';
import { allowAttempt, visitorAddress } from '@/server/rate-limit';
import { siteUrl } from '@/server/site-url';
import { getAdminClient, getSessionClient } from '@/server/supabase';

const attemptLimit = 10;
const attemptWindowMs = 10 * 60 * 1000;

/** O handler devolve 'entered' quando a sessão foi aberta e a pessoa já pode entrar. */
type AuthOutcome = ActionResult | 'entered';

/**
 * Caminho único das ações de login: confere se o login está ligado, freia
 * tentativas repetidas, valida a entrada e esconde erros inesperados.
 */
const authAction =
  <Schema extends z.ZodType>(
    name: string,
    schema: Schema,
    handler: (input: z.output<Schema>) => Promise<AuthOutcome>,
  ) =>
  async (input: unknown): Promise<ActionResult> => {
    if (!isAuthConfigured()) {
      return failed('O login ainda não está conectado neste projeto.');
    }
    const key = `${name}:${await visitorAddress()}`;
    if (!allowAttempt(key, attemptLimit, attemptWindowMs)) {
      return failed('Muitas tentativas seguidas. Aguarde alguns minutos.');
    }
    const parsed = schema.safeParse(input);
    if (!parsed.success) {
      return failed(parsed.error.issues[0].message);
    }
    let outcome: AuthOutcome;
    try {
      outcome = await handler(parsed.data);
    } catch (error) {
      console.error(
        'Ação de login falhou:',
        error instanceof Error ? error.name : 'erro desconhecido',
      );
      return failed('Não foi possível concluir agora. Tente novamente.');
    }
    if (outcome === 'entered') {
      redirect(platformHome);
    }
    return outcome;
  };

const accountErrors: Record<string, string> = {
  email_exists: 'Já existe uma conta com esse e-mail. Entre com ela.',
  user_already_exists: 'Já existe uma conta com esse e-mail. Entre com ela.',
  weak_password: 'Escolha uma senha mais difícil de adivinhar.',
};

const accountError = (code?: string) => {
  const known = accountErrors[code ?? ''];
  if (!known) {
    console.error('Conta recusada pelo Supabase:', code ?? 'sem código');
  }
  return failed(known ?? 'Não foi possível criar a conta. Tente de novo.');
};

const signInErrors: Record<string, string> = {
  invalid_credentials: 'E-mail ou senha incorretos.',
  email_not_confirmed:
    'Confirme seu e-mail pelo link que enviamos antes de entrar.',
  user_banned:
    'Esta conta está desativada. Fale com quem administra o projeto.',
};

export const signIn = authAction('entrar', signInSchema, async (input) => {
  const supabase = await getSessionClient();
  const { error } = await supabase.auth.signInWithPassword(input);
  if (!error) {
    return 'entered';
  }
  const known = signInErrors[error.code ?? ''];
  if (!known) {
    // Ajuda a achar chave ou endereço errado do Supabase, sem expor segredos.
    console.error('Login recusado pelo Supabase:', error.code ?? error.name);
  }
  return failed(known ?? 'Não foi possível entrar agora. Tente de novo.');
});

const signUpClosed = failed(
  'O cadastro está fechado. Peça um convite a quem administra o projeto.',
);

/**
 * Papel de uma conta criada pela tela de cadastro. A primeira conta do projeto
 * entra como administradora. As seguintes recebem o papel escolhido em
 * Configurações > Projeto, ou são recusadas quando o cadastro é só por convite.
 */
const newAccountRole = async () => {
  if (!(await hasAnyAccount())) {
    return adminRoleId;
  }
  const { access } = await getProject();
  return access.signUp === 'open' ? access.defaultRole : null;
};

const confirmationSent = succeeded(
  'Enviamos um link de confirmação. Abra seu e-mail para continuar.',
);

const signUpWithConfirmation = async (
  { name, email, password }: z.output<typeof signUpSchema>,
  role: string,
): Promise<AuthOutcome> => {
  const { data, error } = await getAdminClient().generateLink({
    type: 'signup',
    email,
    password,
    options: { data: { name } },
  });
  if (error) {
    // Mesma resposta para e-mail já cadastrado, para não revelar quem tem conta.
    return error.code === 'email_exists' || error.code === 'user_already_exists'
      ? confirmationSent
      : accountError(error.code);
  }
  // Quem já tinha papel, por convite, continua com ele.
  if (!data.user.app_metadata?.role) {
    await getAdminClient().updateUserById(data.user.id, {
      app_metadata: { role },
    });
  }
  const confirmUrl = `${await siteUrl()}/confirmar-conta?codigo=${data.properties.hashed_token}`;
  const sending = await sendEmail({
    to: email,
    subject: (brand) => emailCopy(brand, 'confirm', { nome: name }).subject,
    template: (brand) =>
      createElement(ConfirmAccountEmail, { brand, name, confirmUrl }),
  });
  return sending.sent
    ? confirmationSent
    : failed('Não conseguimos enviar o e-mail de confirmação. Tente de novo.');
};

export const signUp = authAction('criar-conta', signUpSchema, async (input) => {
  const role = await newAccountRole();
  if (!role) {
    return signUpClosed;
  }
  if (isAccountConfirmationOn()) {
    return signUpWithConfirmation(input, role);
  }
  const { name, email, password } = input;
  const { error } = await getAdminClient().createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { name },
    app_metadata: { role },
  });
  if (error) {
    return accountError(error.code);
  }
  const supabase = await getSessionClient();
  const signedIn = await supabase.auth.signInWithPassword({ email, password });
  return signedIn.error
    ? failed('Conta criada. Entre com seu e-mail e sua senha.')
    : 'entered';
});

export const confirmAccount = authAction(
  'confirmar-conta',
  confirmAccountSchema,
  async ({ token }) => {
    const supabase = await getSessionClient();
    const { error } = await supabase.auth.verifyOtp({
      type: 'signup',
      token_hash: token,
    });
    return error
      ? failed(
          'Este link já foi usado ou venceu. Entre ou crie a conta de novo.',
        )
      : 'entered';
  },
);

export const acceptInvite = authAction(
  'aceitar-convite',
  acceptInviteSchema,
  async ({ token, name, password }) => {
    const supabase = await getSessionClient();
    const verified = await supabase.auth.verifyOtp({
      type: 'invite',
      token_hash: token,
    });
    if (verified.error) {
      return failed(
        'Este convite já foi usado ou venceu. Peça um novo a quem convidou você.',
      );
    }
    const { error } = await supabase.auth.updateUser({
      password,
      data: { name },
    });
    if (error) {
      // O convite já foi consumido. Sem senha salva, o caminho é criar uma nova.
      return failed(
        'O convite foi aceito, mas a senha não foi salva. Use "Esqueci a senha" na tela de entrar.',
      );
    }
    // Renova a sessão para o nome escolhido aparecer no menu na hora.
    await supabase.auth.refreshSession();
    return 'entered';
  },
);

export const requestPasswordReset = authAction(
  'esqueci-a-senha',
  forgotPasswordSchema,
  async ({ email }) => {
    if (!isEmailConfigured()) {
      return failed(
        'O envio de e-mails ainda não está conectado neste projeto.',
      );
    }
    const { data, error } = await getAdminClient().generateLink({
      type: 'recovery',
      email,
    });
    if (!error) {
      const resetUrl = `${await siteUrl()}/redefinir-senha?codigo=${data.properties.hashed_token}`;
      await sendEmail({
        to: email,
        subject: (brand) => emailCopy(brand, 'reset').subject,
        template: (brand) =>
          createElement(ResetPasswordEmail, { brand, resetUrl }),
      });
    }
    // Mesma resposta com ou sem conta, para não revelar quem está cadastrado.
    return succeeded(
      'Se existir uma conta com esse e-mail, o link para criar uma senha nova já está a caminho.',
    );
  },
);

export const resetPassword = authAction(
  'redefinir-senha',
  resetPasswordSchema,
  async ({ token, password }) => {
    const supabase = await getSessionClient();
    const verified = await supabase.auth.verifyOtp({
      type: 'recovery',
      token_hash: token,
    });
    if (verified.error) {
      return failed('Este link já foi usado ou venceu. Peça um novo.');
    }
    const { error } = await supabase.auth.updateUser({ password });
    return error
      ? failed(
          error.code === 'weak_password'
            ? accountErrors.weak_password
            : 'Não foi possível salvar a senha nova. Peça um novo link.',
        )
      : 'entered';
  },
);

export const signOut = async () => {
  if (isAuthConfigured()) {
    const supabase = await getSessionClient();
    await supabase.auth.signOut();
  }
  redirect('/');
};
