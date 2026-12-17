import { emailCopy, type EmailBrand } from '@/emails/email-brand';
import { EmailBody, EmailButton, EmailLayout } from '@/emails/email-layout';

interface ConfirmAccountEmailProps {
  brand: EmailBrand;
  name: string;
  confirmUrl: string;
}

export const ConfirmAccountEmail = ({
  brand,
  name,
  confirmUrl,
}: ConfirmAccountEmailProps) => {
  const copy = emailCopy(brand, 'confirm', { nome: name });
  return (
    <EmailLayout
      brand={brand}
      preview={copy.body}
      title={copy.title}
      footer="Se você não criou esta conta, pode ignorar esta mensagem."
    >
      <EmailBody text={copy.body} />
      <EmailButton brand={brand} href={confirmUrl}>
        {copy.button}
      </EmailButton>
    </EmailLayout>
  );
};
