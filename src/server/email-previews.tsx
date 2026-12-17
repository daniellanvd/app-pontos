import 'server-only';

import { render } from 'react-email';

import { ChangeEmailEmail } from '@/emails/change-email-email';
import { ConfirmAccountEmail } from '@/emails/confirm-account-email';
import { InviteEmail } from '@/emails/invite-email';
import { MessageEmail } from '@/emails/message-email';
import { ResetPasswordEmail } from '@/emails/reset-password-email';
import { emailBrandOf, emailCopy, type EmailBrand } from '@/emails/email-brand';
import {
  emailTextVariables,
  isOriginalEmailText,
  type EmailText,
  type EmailTextId,
} from '@/lib/email-texts';
import type { Project } from '@/lib/project';

export interface EmailPreview {
  id: string;
  label: string;
  /** Quando este e-mail é enviado. */
  when: string;
  html: string;
  /** Só nos e-mails com texto editável. */
  editable?: {
    id: EmailTextId;
    /** O texto como está salvo, com os trechos entre chaves. */
    text: EmailText;
    /** O assunto como chega, já com os valores de exemplo. */
    subject: string;
    variables: string[];
    isOriginal: boolean;
  };
}

const exampleValues = { nome: 'Ana', papel: 'Membro' };

const editableOf = (brand: EmailBrand, id: EmailTextId) => ({
  id,
  text: brand.texts[id],
  subject: emailCopy(brand, id, exampleValues).subject,
  variables: emailTextVariables[id],
  isOriginal: isOriginalEmailText(id, brand.texts[id]),
});

const exampleUrl = 'https://exemplo.com';

/** Os e-mails do sistema já montados com o nome, a cor e a assinatura do projeto. */
export const buildEmailPreviews = async (
  project: Project,
): Promise<EmailPreview[]> => {
  const brand = emailBrandOf(project);
  const [confirm, invite, reset, change, message] = await Promise.all([
    render(
      <ConfirmAccountEmail
        brand={brand}
        name={exampleValues.nome}
        confirmUrl={exampleUrl}
      />,
    ),
    render(
      <InviteEmail
        brand={brand}
        name={exampleValues.nome}
        roleName={exampleValues.papel}
        acceptUrl={exampleUrl}
      />,
    ),
    render(<ResetPasswordEmail brand={brand} resetUrl={exampleUrl} />),
    render(<ChangeEmailEmail brand={brand} confirmUrl={exampleUrl} />),
    render(
      <MessageEmail
        brand={brand}
        title="Seu e-mail está funcionando"
        body="Esta é uma mensagem de teste enviada pelo painel de configurações."
      />,
    ),
  ]);

  return [
    {
      id: 'confirm',
      label: 'Confirmar conta',
      when: 'Enviado quando alguém cria uma conta e a confirmação de e-mail está ligada.',
      html: confirm,
      editable: editableOf(brand, 'confirm'),
    },
    {
      id: 'invite',
      label: 'Convite',
      when: 'Enviado quando você convida alguém em Usuários.',
      html: invite,
      editable: editableOf(brand, 'invite'),
    },
    {
      id: 'reset',
      label: 'Senha nova',
      when: 'Enviado quando alguém usa o "Esqueci a senha".',
      html: reset,
      editable: editableOf(brand, 'reset'),
    },
    {
      id: 'change',
      label: 'E-mail novo',
      when: 'Enviado quando alguém troca o e-mail da própria conta, em Minha conta.',
      html: change,
      editable: editableOf(brand, 'change'),
    },
    {
      id: 'message',
      label: 'Mensagem simples',
      when: 'Modelo de título e texto, usado no e-mail de teste e como ponto de partida para os seus.',
      html: message,
    },
  ];
};
