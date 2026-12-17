import 'server-only';

import { headers } from 'next/headers';

const attemptsByKey = new Map<string, number[]>();

/**
 * Limite simples em memória, por processo. Serve para frear repetição
 * acidental ou abuso leve. Em produção com várias instâncias, cada uma
 * conta separadamente.
 */
export const allowAttempt = (key: string, limit: number, windowMs: number) => {
  const now = Date.now();
  const recent = (attemptsByKey.get(key) ?? []).filter(
    (time) => now - time < windowMs,
  );
  if (recent.length >= limit) {
    attemptsByKey.set(key, recent);
    return false;
  }
  attemptsByKey.set(key, [...recent, now]);
  return true;
};

/** Endereço de quem fez o pedido, para contar tentativas de quem não entrou. */
export const visitorAddress = async () => {
  const forwarded = (await headers()).get('x-forwarded-for') ?? '';
  return forwarded.split(',')[0].trim() || 'local';
};
