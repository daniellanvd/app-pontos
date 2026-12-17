import 'server-only';

import { cache } from 'react';

import { isAuthConfigured } from '@/lib/env';
import { sessionClaims } from '@/server/auth';

export interface Viewer {
  name: string;
  firstName: string;
  email: string;
  imageUrl: string | null;
}

const demoViewer: Viewer = {
  name: 'Visitante',
  firstName: '',
  email: 'Modo demonstração',
  imageUrl: null,
};

const textOf = (value: unknown) =>
  typeof value === 'string' ? value.trim() : '';

/** Dados de exibição de quem está usando o painel. */
export const getViewer = cache(async (): Promise<Viewer> => {
  if (!isAuthConfigured()) {
    return demoViewer;
  }
  const claims = await sessionClaims();
  if (!claims) {
    return demoViewer;
  }
  const email = textOf(claims.email);
  const fullName = textOf(claims.user_metadata?.name);
  return {
    name: fullName || email,
    firstName: fullName.split(/\s+/)[0] ?? '',
    email,
    imageUrl: null,
  };
});
