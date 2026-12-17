import 'server-only';

import { createHmac, timingSafeEqual } from 'node:crypto';
import { z } from 'zod';

import { env } from '@/lib/env';

/*
  Código do link que confirma a troca de e-mail. Ele carrega a conta, o e-mail
  antigo e o novo, e vai assinado com a chave secreta do projeto: ninguém
  consegue montar um código válido sem ela. Vale por uma hora e deixa de
  funcionar assim que o e-mail da conta muda.
*/

const lifetimeMs = 60 * 60 * 1000;

const changeSchema = z.object({
  sub: z.string().min(1),
  from: z.string().min(1),
  to: z.string().min(1),
  exp: z.number(),
});

export type EmailChange = Omit<z.output<typeof changeSchema>, 'exp'>;

const sign = (payload: string) => {
  if (!env.SUPABASE_SECRET_KEY) {
    throw new Error('O login do Supabase não está configurado.');
  }
  return createHmac('sha256', env.SUPABASE_SECRET_KEY)
    .update(`troca-de-email:${payload}`)
    .digest();
};

export const createEmailChangeToken = (change: EmailChange) => {
  const payload = Buffer.from(
    JSON.stringify({ ...change, exp: Date.now() + lifetimeMs }),
  ).toString('base64url');
  return `${payload}.${sign(payload).toString('base64url')}`;
};

const parsePayload = (payload: string) => {
  try {
    const value: unknown = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf8'),
    );
    return changeSchema.safeParse(value).data ?? null;
  } catch {
    return null;
  }
};

/** Devolve a troca pedida, ou null quando o código é falso ou venceu. */
export const readEmailChangeToken = (token: string): EmailChange | null => {
  const [payload, signature, ...rest] = token.split('.');
  if (!payload || !signature || rest.length > 0) {
    return null;
  }
  const expected = sign(payload);
  const received = Buffer.from(signature, 'base64url');
  const isSigned =
    received.length === expected.length && timingSafeEqual(received, expected);
  const change = isSigned ? parsePayload(payload) : null;
  if (!change || change.exp < Date.now()) {
    return null;
  }
  return { sub: change.sub, from: change.from, to: change.to };
};
