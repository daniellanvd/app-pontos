import { emailCopy, type EmailBrand } from '@/emails/email-brand';
import { EmailBody, EmailButton, EmailLayout } from '@/emails/email-layout';

interface ResetPasswordEmailProps {
  brand: EmailBrand;
  resetUrl: string;
}

export const ResetPasswordEmail = ({
  brand,
  resetUrl,
}: ResetPasswordEmailProps) => {
  const copy = emailCopy(brand, 'reset');
  return (
    <EmailLayout
      brand={brand}
      preview={copy.body}
      title={copy.title}
      footer="Se você não pediu uma senha nova, ignore esta mensagem. Sua senha continua a mesma."
    >
      <EmailBody text={copy.body} />
      <EmailButton brand={brand} href={resetUrl}>
        {copy.button}
      </EmailButton>
    </EmailLayout>
  );
};
