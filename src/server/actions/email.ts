'use server';

import { createElement } from 'react';

import { MessageEmail } from '@/emails/message-email';
import { isAuthConfigured } from '@/lib/env';
import { failed, succeeded, type ActionResult } from '@/lib/result';
import { can, currentUserId } from '@/server/auth';
import { sendEmail } from '@/server/email';
import { getProject } from '@/server/queries/project';
import { getViewer } from '@/server/queries/viewer';
import { allowAttempt } from '@/server/rate-limit';

const testEmailLimit = 3;
const testEmailWindowMs = 10 * 60 * 1000;

const recipientAddress = async () => {
  if (!isAuthConfigured()) {
    return (await getProject()).contactEmail;
  }
  return (await getViewer()).email;
};

export const sendTestEmail = async (): Promise<ActionResult> => {
  const userId = await currentUserId();
  if (!userId) {
    return failed('Entre na sua conta para continuar.');
  }
  if (!(await can('settings.manage'))) {
    return failed('O seu papel não permite fazer isto.');
  }
  if (!allowAttempt(`test-email:${userId}`, testEmailLimit, testEmailWindowMs)) {
    return failed('Muitos testes seguidos. Aguarde alguns minutos.');
  }
  const to = await recipientAddress();
  if (!to) {
    return failed(
      'Preencha o e-mail de contato em Configurações ou entre com uma conta.',
    );
  }
  const result = await sendEmail({
    to,
    subject: (brand) => `Teste de e-mail de ${brand.name}`,
    template: (brand) =>
      createElement(MessageEmail, {
        brand,
        title: 'Seu e-mail está funcionando',
        body: 'Esta é uma mensagem de teste enviada pelo painel de configurações.',
      }),
  });
  if (!result.sent) {
    return failed(
      result.reason === 'not_configured'
        ? 'Configure a chave do Resend para enviar e-mails.'
        : 'O envio falhou. Confira a chave e o remetente no Resend.',
    );
  }
  return succeeded('E-mail de teste enviado para o seu endereço.');
};
