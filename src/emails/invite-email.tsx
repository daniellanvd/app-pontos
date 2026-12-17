import { emailCopy, type EmailBrand } from '@/emails/email-brand';
import {
  EmailBody,
  EmailButton,
  EmailLayout,
  EmailText,
} from '@/emails/email-layout';

interface InviteEmailProps {
  brand: EmailBrand;
  /** Nome de quem recebe. Vazio, a saudação fica sem nome. */
  name: string;
  roleName: string;
  acceptUrl: string;
}

export const InviteEmail = ({
  brand,
  name,
  roleName,
  acceptUrl,
}: InviteEmailProps) => {
  const copy = emailCopy(brand, 'invite', { nome: name, papel: roleName });
  return (
    <EmailLayout
      brand={brand}
      preview={copy.body}
      title={copy.title}
      footer="Se você não esperava este convite, ignore esta mensagem. Nenhuma conta fica ativa sem a sua senha."
    >
      <EmailBody text={copy.body} />
      <EmailButton brand={brand} href={acceptUrl}>
        {copy.button}
      </EmailButton>
      <EmailText>
        O link só pode ser usado uma vez e vale por pouco tempo. Se ele vencer,
        use “Esqueci a senha” na tela de entrar, com este e-mail.
      </EmailText>
    </EmailLayout>
  );
};
