import type { EmailBrand } from '@/emails/email-brand';
import { EmailLayout, EmailText } from '@/emails/email-layout';

interface MessageEmailProps {
  brand: EmailBrand;
  title: string;
  body: string;
}

/** E-mail simples, de título e texto. Copie este arquivo para criar outro modelo. */
export const MessageEmail = ({ brand, title, body }: MessageEmailProps) => (
  <EmailLayout brand={brand} preview={body} title={title}>
    <EmailText>{body}</EmailText>
  </EmailLayout>
);
