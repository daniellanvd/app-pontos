import 'server-only';

import { cache } from 'react';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import {
  adminRole,
  allPermissions,
  roleOf,
  type Permission,
  type Role,
} from '@/lib/access';
import { isAuthConfigured } from '@/lib/env';
import { getMembership } from '@/server/queries/members';
import { listRoles } from '@/server/queries/roles';
import { getSessionClient } from '@/server/supabase';

export const demoUserId = 'demo';

/** Dados da sessão já conferidos pelo Supabase. Sem sessão válida, devolve null. */
export const sessionClaims = cache(async () => {
  const supabase = await getSessionClient();
  const { data } = await supabase.auth.getClaims();
  return data?.claims ?? null;
});

/**
 * Conta de quem está navegando. Conta desativada ou removida deixa de valer
 * na hora, mesmo que o navegador ainda guarde a sessão.
 */
const currentAccount = cache(async () => {
  const claims = await sessionClaims();
  if (!claims?.sub) {
    return null;
  }
  const membership = await getMembership(claims.sub);
  if (!membership || membership.status === 'blocked') {
    return null;
  }
  return { id: claims.sub, roleId: membership.roleId };
});

export const currentUserId = async () => {
  if (!isAuthConfigured()) {
    await connection();
    return demoUserId;
  }
  return (await currentAccount())?.id ?? null;
};

export interface Access {
  userId: string | null;
  role: Role | null;
  permissions: Permission[];
}

/**
 * Papel e permissões de quem está navegando. Sem login conectado, qualquer
 * pessoa pode tudo, como no resto do modo demonstração.
 */
export const getAccess = cache(async (): Promise<Access> => {
  if (!isAuthConfigured()) {
    await connection();
    return { userId: demoUserId, role: adminRole, permissions: allPermissions };
  }
  const account = await currentAccount();
  if (!account) {
    return { userId: null, role: null, permissions: [] };
  }
  const role = roleOf(await listRoles(), account.roleId);
  return { userId: account.id, role, permissions: role.permissions };
});

/** Diz se quem está navegando tem a permissão. Use no servidor, nunca só na tela. */
export const can = async (permission: Permission) =>
  (await getAccess()).permissions.includes(permission);

/** Para páginas que pedem uma permissão. Quem não tem vai para a própria conta. */
export const requirePermission = async (permission: Permission) => {
  if (!(await can(permission))) {
    redirect('/app/configuracoes/conta');
  }
};

export const requireUser = async () => {
  const userId = await currentUserId();
  if (!userId) {
    redirect('/entrar');
  }
  return userId;
};
