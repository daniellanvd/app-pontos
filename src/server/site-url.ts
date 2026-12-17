import 'server-only';

import { headers } from 'next/headers';

import { env } from '@/lib/env';

/**
 * Endereço do site para montar links de e-mail. Publicado na Vercel, usa o
 * endereço oficial do projeto; no computador, o endereço de quem fez o pedido.
 */
export const siteUrl = async () => {
  if (env.VERCEL_ENV === 'production' && env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  const requestHeaders = await headers();
  const host =
    requestHeaders.get('x-forwarded-host') ??
    requestHeaders.get('host') ??
    'localhost:3000';
  const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  return `${isLocal ? 'http' : 'https'}://${host}`;
};
