import {
  fillEmailText,
  type EmailText,
  type EmailTextId,
  type EmailTexts,
} from '@/lib/email-texts';
import type { Project } from '@/lib/project';
import { buildThemeVariables } from '@/lib/theme';

/** O que os modelos de e-mail precisam saber do projeto. */
export interface EmailBrand {
  /** Nome do projeto, usado no texto das mensagens. */
  name: string;
  /** Nome que aparece como remetente na caixa de entrada. */
  senderName: string;
  /** Linha de despedida no fim da mensagem. Vazia, não aparece. */
  signature: string;
  /** Assunto, título, texto e botão de cada e-mail do sistema. */
  texts: EmailTexts;
  colors: {
    page: string;
    card: string;
    border: string;
    text: string;
    muted: string;
    button: string;
    onButton: string;
  };
  font: string;
}

/*
  Programas de e-mail não entendem os tokens do tema, então as cores vão
  escritas. A cor do botão sai da cor do projeto.
*/
export const emailBrandOf = (project: Project): EmailBrand => {
  const theme = buildThemeVariables(project.theme) as Record<string, string>;
  return {
    name: project.name,
    senderName: project.email.senderName || project.name,
    signature: project.email.signature,
    texts: project.emailTexts,
    colors: {
      page: '#f4f5f7',
      card: '#ffffff',
      border: '#e5e7eb',
      text: '#111827',
      muted: '#6b7280',
      button: theme['--brand-primary-light'],
      onButton: theme['--brand-on-primary-light'],
    },
    font: 'Helvetica, Arial, sans-serif',
  };
};

/**
 * Textos de um e-mail do sistema prontos para envio, com {projeto} e os
 * outros trechos entre chaves já trocados pelos valores.
 */
export const emailCopy = (
  brand: EmailBrand,
  id: EmailTextId,
  values: Record<string, string> = {},
): EmailText =>
  fillEmailText(brand.texts[id], { projeto: brand.name, ...values });
