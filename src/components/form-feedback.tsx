import { CircleAlert, MailCheck } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

/** Erro geral do formulário, lido em voz alta por leitores de tela. */
export const FormError = ({ message }: { message: string }) =>
  message ? (
    <Alert variant="destructive" role="alert">
      <CircleAlert aria-hidden />
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  ) : null;

interface FormNoticeProps {
  title: string;
  message: string;
}

/** Aviso que substitui o formulário depois que um e-mail foi enviado. */
export const FormNotice = ({ title, message }: FormNoticeProps) => (
  <Alert role="status">
    <MailCheck aria-hidden className="text-success" />
    <AlertTitle>{title}</AlertTitle>
    <AlertDescription>{message}</AlertDescription>
  </Alert>
);
