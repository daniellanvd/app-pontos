import 'server-only';

import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

import { sessionCookieOptions } from '@/lib/auth';
import { env } from '@/lib/env';

/*
  O Supabase cuida só do login. Dados continuam indo pelo Drizzle, em
  src/server/db. Não use estes clientes para ler ou gravar tabelas.
*/

const loginSettings = () => {
  const url = env.NEXT_PUBLIC_SUPABASE_URL;
  const publishableKey = env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const secretKey = env.SUPABASE_SECRET_KEY;
  if (!url || !publishableKey || !secretKey) {
    throw new Error('O login do Supabase não está configurado.');
  }
  return { url, publishableKey, secretKey };
};

/** Cliente da sessão de quem está navegando, guardada em cookies. */
export const getSessionClient = async () => {
  const { url, publishableKey } = loginSettings();
  const cookieStore = await cookies();
  return createServerClient(url, publishableKey, {
    cookieOptions: sessionCookieOptions,
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (cookiesToSet) => {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Em páginas os cookies são só de leitura. O proxy renova a sessão.
        }
      },
    },
  });
};

/** Cliente com a chave secreta, para criar contas e gerar links de e-mail. */
export const getAdminClient = () => {
  const { url, secretKey } = loginSettings();
  return createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  }).auth.admin;
};
