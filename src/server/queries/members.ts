import 'server-only';

import { cache } from 'react';
import type { User } from '@supabase/supabase-js';
import { unstable_cache } from 'next/cache';

import { memberRoleId } from '@/lib/access';
import type { Member, MemberStatus } from '@/lib/users';
import { getAdminClient } from '@/server/supabase';

const pageSize = 200;
const maxPages = 10;
const membershipSeconds = 60;

const isBlocked = (user: User) =>
  Boolean(user.banned_until && new Date(user.banned_until) > new Date());

const statusOf = (user: User): MemberStatus => {
  if (isBlocked(user)) {
    return 'blocked';
  }
  return user.email_confirmed_at ? 'active' : 'pending';
};

const textOf = (value: unknown) =>
  typeof value === 'string' ? value.trim() : '';

export const toMember = (user: User): Member => ({
  id: user.id,
  name: textOf(user.user_metadata?.name),
  email: user.email ?? '',
  roleId: textOf(user.app_metadata?.role) || memberRoleId,
  status: statusOf(user),
  createdAt: user.created_at,
  lastSignInAt: user.last_sign_in_at ?? null,
});

/** Uma conta pelo id, ou null quando ela não existe mais. */
export const findMember = async (userId: string): Promise<Member | null> => {
  const { data, error } = await getAdminClient().getUserById(userId);
  if (error) {
    if (error.status === 404) {
      return null;
    }
    throw new Error('O Supabase não respondeu ao buscar a conta.');
  }
  return toMember(data.user);
};

export const memberCacheTag = (userId: string) => `member-${userId}`;

/**
 * Papel e situação de uma conta, lidos do Supabase e guardados por um minuto.
 * Mudanças feitas na tela de usuários valem na hora, porque apagam esta guarda.
 */
export const getMembership = cache((userId: string) =>
  unstable_cache(
    async () => {
      const member = await findMember(userId);
      return member && { roleId: member.roleId, status: member.status };
    },
    ['membership', userId],
    { tags: [memberCacheTag(userId)], revalidate: membershipSeconds },
  )(),
);

/** Todas as contas do projeto, da mais nova para a mais antiga. */
export const listMembers = cache(async (): Promise<Member[]> => {
  const admin = getAdminClient();
  const members: Member[] = [];
  for (let page = 1; page <= maxPages; page += 1) {
    const { data, error } = await admin.listUsers({ page, perPage: pageSize });
    if (error) {
      throw new Error('O Supabase não respondeu ao listar as contas.');
    }
    members.push(...data.users.map(toMember));
    if (data.users.length < pageSize) {
      break;
    }
  }
  return members.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
});

/** Diz se o projeto já tem alguma conta. A primeira vira administradora. */
export const hasAnyAccount = async () => {
  const { data } = await getAdminClient().listUsers({ page: 1, perPage: 1 });
  return data.users.length > 0;
};
