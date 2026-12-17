import { emailCopy, type EmailBrand } from '@/emails/email-brand';
import { EmailBody, EmailButton, EmailLayout } from '@/emails/email-layout';

interface ChangeEmailEmailProps {
  brand: EmailBrand;
  confirmUrl: string;
}

export const ChangeEmailEmail = ({
  brand,
  confirmUrl,
}: ChangeEmailEmailProps) => {
  const copy = emailCopy(brand, 'change');
  return (
    <EmailLayout
      brand={brand}
      preview={copy.body}
      title={copy.title}
      footer="Se você não pediu esta troca, ignore esta mensagem. Nada muda na conta."
    >
      <EmailBody text={copy.body} />
      <EmailButton brand={brand} href={confirmUrl}>
        {copy.button}
      </EmailButton>
    </EmailLayout>
  );
};
