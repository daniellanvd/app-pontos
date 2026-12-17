import 'server-only';

import type { ReactElement } from 'react';
import { Resend } from 'resend';

import { emailBrandOf, type EmailBrand } from '@/emails/email-brand';
import { env } from '@/lib/env';
import { getProject } from '@/server/queries/project';

interface EmailMessage {
  to: string;
  /** Recebe a marca do projeto e devolve o assunto. */
  subject: (brand: EmailBrand) => string;
  /** Recebe a marca do projeto e devolve um modelo de src/emails. */
  template: (brand: EmailBrand) => ReactElement;
}

const defaultSender = 'onboarding@resend.dev';

/** Envia pelo Resend, com o nome, a assinatura e a cor salvos nas configurações. */
export const sendEmail = async ({ to, subject, template }: EmailMessage) => {
  if (!env.RESEND_API_KEY) {
    return { sent: false as const, reason: 'not_configured' as const };
  }
  const project = await getProject();
  const brand = emailBrandOf(project);
  const resend = new Resend(env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: `${brand.senderName} <${env.EMAIL_FROM ?? defaultSender}>`,
    replyTo: project.email.replyTo || project.contactEmail || undefined,
    to,
    subject: subject(brand),
    react: template(brand),
  });
  return error
    ? { sent: false as const, reason: 'failed' as const }
    : { sent: true as const };
};
