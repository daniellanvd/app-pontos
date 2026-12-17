import 'server-only';

import type { z } from 'zod';

import { isAuthConfigured } from '@/lib/env';
import { failed, type ActionResult } from '@/lib/result';
import { currentUserId, sessionClaims } from '@/server/auth';
import { allowAttempt } from '@/server/rate-limit';

const attemptLimit = 6;
const attemptWindowMs = 10 * 60 * 1000;

export interface Account {
  id: string;
  email: string;
}

/**
 * Caminho único das ações da própria conta: exige login, freia repetição,
 * valida a entrada e esconde erros inesperados.
 */
export const accountAction =
  <Schema extends z.ZodType>(
    schema: Schema,
    handler: (
      input: z.output<Schema>,
      account: Account,
    ) => Promise<ActionResult>,
  ) =>
  async (input: unknown): Promise<ActionResult> => {
    if (!isAuthConfigured()) {
      return failed('Conecte o login para ter uma conta.');
    }
    const [claims, userId] = await Promise.all([
      sessionClaims(),
      currentUserId(),
    ]);
    if (!userId || !claims?.sub || typeof claims.email !== 'string') {
      return failed('Entre na sua conta para continuar.');
    }
    if (!allowAttempt(`conta:${claims.sub}`, attemptLimit, attemptWindowMs)) {
      return failed('Muitas tentativas seguidas. Aguarde alguns minutos.');
    }
    const parsed = schema.safeParse(input);
    if (!parsed.success) {
      return failed(parsed.error.issues[0].message);
    }
    try {
      return await handler(parsed.data, {
        id: claims.sub,
        email: claims.email,
      });
    } catch (error) {
      console.error(
        'Ação da conta falhou:',
        error instanceof Error ? error.name : 'erro desconhecido',
      );
      return failed('Não foi possível concluir agora. Tente novamente.');
    }
  };
