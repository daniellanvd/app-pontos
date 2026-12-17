import { z } from 'zod';

/*
  Textos dos e-mails que o sistema envia. A pessoa edita em Configurações >
  E-mail. Os trechos entre chaves, como {projeto}, são trocados na hora do
  envio pelo valor de verdade.
*/

export const emailTextIds = ['confirm', 'invite', 'reset', 'change'] as const;
export type EmailTextId = (typeof emailTextIds)[number];

const subjectMaxLength = 150;
const titleMaxLength = 100;
const bodyMaxLength = 800;
const buttonMaxLength = 40;

const line = (label: string, max: number) =>
  z
    .string()
    .trim()
    .min(1, `Escreva ${label}.`)
    .max(max, `Use até ${max} caracteres.`)
    .regex(/^[^\r\n]*$/, 'Use uma linha só.');

export const emailTextSchema = z.object({
  subject: line('o assunto', subjectMaxLength),
  title: line('o título', titleMaxLength),
  body: z
    .string()
    .trim()
    .min(1, 'Escreva o texto.')
    .max(bodyMaxLength, `Use até ${bodyMaxLength} caracteres.`),
  button: line('o texto do botão', buttonMaxLength),
});

export type EmailText = z.output<typeof emailTextSchema>;
export type EmailTexts = Record<EmailTextId, EmailText>;

export const emailTextLimits = {
  subject: subjectMaxLength,
  title: titleMaxLength,
  body: bodyMaxLength,
  button: buttonMaxLength,
};

export const emailTextIdSchema = z.object({
  id: z.enum(emailTextIds, 'Escolha um e-mail.'),
});
export const saveEmailTextSchema = emailTextSchema.extend(
  emailTextIdSchema.shape,
);

export const storedEmailTextsSchema = z.partialRecord(
  z.enum(emailTextIds),
  emailTextSchema,
);

export const emailTextDefaults: EmailTexts = {
  confirm: {
    subject: 'Confirme seu e-mail em {projeto}',
    title: 'Confirme seu e-mail',
    body: 'Olá, {nome}. Falta um passo para começar a usar {projeto}: confirmar que este e-mail é seu.',
    button: 'Confirmar e-mail',
  },
  invite: {
    subject: 'Seu convite para {projeto}',
    title: 'Seu convite para {projeto}',
    body: 'Olá, {nome}. Sua conta em {projeto} já está reservada, com o papel {papel}. Falta só criar a sua senha.',
    button: 'Aceitar convite',
  },
  reset: {
    subject: 'Crie uma senha nova em {projeto}',
    title: 'Crie uma senha nova',
    body: 'Recebemos um pedido para trocar a senha da sua conta em {projeto}. O link abaixo vale por uma hora e só pode ser usado uma vez.',
    button: 'Criar senha nova',
  },
  change: {
    subject: 'Confirme seu e-mail novo em {projeto}',
    title: 'Confirme seu e-mail novo',
    body: 'Recebemos um pedido para a sua conta em {projeto} passar a usar este e-mail. O link abaixo vale por uma hora. Enquanto você não confirmar, a conta continua com o e-mail antigo.',
    button: 'Confirmar e-mail novo',
  },
};

/** O que pode ir entre chaves em cada e-mail. */
export const emailTextVariables: Record<EmailTextId, string[]> = {
  confirm: ['projeto', 'nome'],
  invite: ['projeto', 'nome', 'papel'],
  reset: ['projeto'],
  change: ['projeto'],
};

/** Junta o que foi salvo com os textos originais. */
export const resolveEmailTexts = (
  stored: Partial<EmailTexts> | undefined,
): EmailTexts => ({ ...emailTextDefaults, ...stored });

export const isOriginalEmailText = (id: EmailTextId, text: EmailText) => {
  const original = emailTextDefaults[id];
  return (
    text.subject === original.subject &&
    text.title === original.title &&
    text.body === original.body &&
    text.button === original.button
  );
};

/**
 * Troca cada {trecho} pelo valor. Um valor vazio leva junto a vírgula e o
 * espaço que vinham antes, para "Olá, {nome}." virar "Olá." sem sobra.
 */
const fill = (text: string, values: Record<string, string>) =>
  text.replace(/(,?\s*)\{(\w+)\}/g, (match, before: string, key: string) => {
    if (!(key in values)) {
      return match;
    }
    return values[key] ? `${before}${values[key]}` : '';
  });

export const fillEmailText = (
  text: EmailText,
  values: Record<string, string>,
): EmailText => ({
  subject: fill(text.subject, values),
  title: fill(text.title, values),
  body: fill(text.body, values),
  button: fill(text.button, values),
});
