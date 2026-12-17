import 'server-only';

import { createElement } from 'react';
import { updateTag } from 'next/cache';

import { emailCopy } from '@/emails/email-brand';
import { InviteEmail } from '@/emails/invite-email';
import type { Role } from '@/lib/access';
import { isEmailConfigured } from '@/lib/env';
import { failed, succeeded } from '@/lib/result';
import { sendEmail } from '@/server/email';
import { memberCacheTag } from '@/server/queries/members';
import { siteUrl } from '@/server/site-url';
import { getAdminClient } from '@/server/supabase';

/**
 * Reserva a conta, grava o papel e entrega o convite. Com o e-mail conectado
 * a pessoa recebe o link. Sem ele, ou se o envio falhar, o link volta para
 * quem convidou. Chame só de dentro de uma ação do servidor.
 */
export const sendInvite = async (email: string, name: string, role: Role) => {
  const admin = getAdminClient();
  const { data, error } = await admin.generateLink({
    type: 'invite',
    email,
    options: { data: name ? { name } : undefined },
  });
  if (error) {
    return failed(
      error.code === 'email_exists' || error.code === 'user_already_exists'
        ? 'Já existe uma conta com esse e-mail.'
        : 'Não foi possível criar o convite. Tente de novo.',
    );
  }
  await admin.updateUserById(data.user.id, {
    app_metadata: { role: role.id },
  });
  updateTag(memberCacheTag(data.user.id));
  const acceptUrl = `${await siteUrl()}/aceitar-convite?codigo=${data.properties.hashed_token}`;
  if (!isEmailConfigured()) {
    return succeeded(
      'Convite criado. Copie o link e envie para a pessoa.',
      acceptUrl,
    );
  }
  const sending = await sendEmail({
    to: email,
    subject: (brand) =>
      emailCopy(brand, 'invite', { nome: name, papel: role.name }).subject,
    template: (brand) =>
      createElement(InviteEmail, {
        brand,
        name,
        roleName: role.name,
        acceptUrl,
      }),
  });
  return sending.sent
    ? succeeded(`Convite enviado para ${email}.`)
    : succeeded(
        'O e-mail não saiu. Copie o link e envie você para a pessoa.',
        acceptUrl,
      );
};
