'use server';

import { createElement } from 'react';
import { revalidatePath } from 'next/cache';

import { platformHome } from '@/config/navigation';
import { ChangeEmailEmail } from '@/emails/change-email-email';
import { emailCopy } from '@/emails/email-brand';
import { MessageEmail } from '@/emails/message-email';
import { changeEmailSchema, confirmEmailChangeSchema } from '@/lib/auth';
import {
  isAccountConfirmationOn,
  isAuthConfigured,
  isEmailConfigured,
} from '@/lib/env';
import { failed, succeeded, type ActionResult } from '@/lib/result';
import { accountAction } from '@/server/account-action';
import { sessionClaims } from '@/server/auth';
import { sendEmail } from '@/server/email';
import {
  createEmailChangeToken,
  readEmailChangeToken,
  type EmailChange,
} from '@/server/email-change';
import { allowAttempt, visitorAddress } from '@/server/rate-limit';
import { siteUrl } from '@/server/site-url';
import { getAdminClient, getSessionClient } from '@/server/supabase';

const attemptLimit = 10;
const attemptWindowMs = 10 * 60 * 1000;

const changed = succeeded(
  'E-mail trocado. A partir de agora você entra com o novo.',
);

/** Avisa o endereço antigo, para a pessoa perceber uma troca que não pediu. */
const warnOldAddress = async ({ from, to }: EmailChange) => {
  if (!isEmailConfigured()) {
    return;
  }
  await sendEmail({
    to: from,
    subject: (brand) => `O e-mail da sua conta em ${brand.name} mudou`,
    template: (brand) =>
      createElement(MessageEmail, {
        brand,
        title: 'O e-mail da sua conta mudou',
        body: `A sua conta em ${brand.name} passou a usar ${to}. Se não foi você, fale com quem administra o projeto.`,
      }),
  });
};

/** Grava o e-mail novo e atualiza a sessão de quem está com a conta aberta. */
const applyEmailChange = async (change: EmailChange): Promise<ActionResult> => {
  const { error } = await getAdminClient().updateUserById(change.sub, {
    email: change.to,
    email_confirm: true,
  });
  if (error) {
    return failed(
      error.code === 'email_exists'
        ? 'Já existe uma conta com esse e-mail.'
        : 'Não foi possível trocar o e-mail. Tente de novo.',
    );
  }
  const claims = await sessionClaims();
  if (claims?.sub === change.sub) {
    // Renova a sessão para o e-mail novo aparecer no menu na hora.
    await (await getSessionClient()).auth.refreshSession();
    revalidatePath(platformHome, 'layout');
  }
  await warnOldAddress(change);
  return changed;
};

/**
 * Pedido de troca do e-mail da própria conta. Com o envio de e-mails pronto,
 * a troca só vale depois que a pessoa abre o link enviado ao endereço novo.
 * Sem ele, a senha atual basta e a troca vale na hora.
 */
export const requestEmailChange = accountAction(
  changeEmailSchema,
  async ({ email, currentPassword }, account) => {
    if (email === account.email.toLowerCase()) {
      return failed('Este já é o e-mail da sua conta.');
    }
    const supabase = await getSessionClient();
    const check = await supabase.auth.signInWithPassword({
      email: account.email,
      password: currentPassword,
    });
    if (check.error) {
      return failed('A senha atual não confere.');
    }
    const change = { sub: account.id, from: account.email, to: email };
    if (!isAccountConfirmationOn()) {
      return applyEmailChange(change);
    }
    const confirmUrl = `${await siteUrl()}/confirmar-email?codigo=${createEmailChangeToken(change)}`;
    const sending = await sendEmail({
      to: email,
      subject: (brand) => emailCopy(brand, 'change').subject,
      template: (brand) =>
        createElement(ChangeEmailEmail, { brand, confirmUrl }),
    });
    return sending.sent
      ? succeeded(
          `Enviamos um link para ${email}. O e-mail só muda depois que você abrir o link.`,
        )
      : failed(
          'Não conseguimos enviar o e-mail de confirmação. Tente de novo.',
        );
  },
);

const staleLink = failed(
  'Este link já foi usado ou venceu. Peça a troca de novo em Minha conta.',
);

/** Conclui a troca pedida, a partir do link que chegou no e-mail novo. */
export const confirmEmailChange = async (
  input: unknown,
): Promise<ActionResult> => {
  if (!isAuthConfigured()) {
    return failed('O login ainda não está conectado neste projeto.');
  }
  const key = `confirmar-email:${await visitorAddress()}`;
  if (!allowAttempt(key, attemptLimit, attemptWindowMs)) {
    return failed('Muitas tentativas seguidas. Aguarde alguns minutos.');
  }
  const parsed = confirmEmailChangeSchema.safeParse(input);
  const change = parsed.success
    ? readEmailChangeToken(parsed.data.token)
    : null;
  if (!change) {
    return staleLink;
  }
  try {
    const { data } = await getAdminClient().getUserById(change.sub);
    if (data.user?.email !== change.from) {
      return staleLink;
    }
    return await applyEmailChange(change);
  } catch (error) {
    console.error(
      'Troca de e-mail falhou:',
      error instanceof Error ? error.name : 'erro desconhecido',
    );
    return failed('Não foi possível concluir agora. Tente novamente.');
  }
};
