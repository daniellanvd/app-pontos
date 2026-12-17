'use server';

import { updateTag } from 'next/cache';
import type { z } from 'zod';

import { adminRoleId, canGrant, roleOf, type Role } from '@/lib/access';
import { isAuthConfigured } from '@/lib/env';
import { failed, succeeded, type ActionResult } from '@/lib/result';
import {
  changeUserRoleSchema,
  inviteUserSchema,
  setUserActiveSchema,
  userTargetSchema,
  type Member,
} from '@/lib/users';
import { ownerAction } from '@/server/action';
import { getAccess } from '@/server/auth';
import { sendInvite } from '@/server/invites';
import {
  findMember,
  listMembers,
  memberCacheTag,
} from '@/server/queries/members';
import { listRoles } from '@/server/queries/roles';
import { getAdminClient } from '@/server/supabase';

/** Duração que o Supabase entende como bloqueio sem fim: cem anos. */
const blockedForever = '876000h';

const beyondOwnAccess = failed(
  'Você só pode cuidar de contas e papéis com permissões que você também tem.',
);
const notFound = failed('Conta não encontrada. Atualize a página.');

interface Actor {
  id: string;
  /** Diz se quem está agindo tem todas as permissões do papel. */
  covers: (role: Role) => boolean;
  roles: Role[];
}

/** Caminho único das ações de usuários: exige login conectado e a permissão. */
const usersAction = <Schema extends z.ZodType>(
  schema: Schema,
  handler: (input: z.output<Schema>, actor: Actor) => Promise<ActionResult>,
) =>
  ownerAction(
    schema,
    async (input, actorId) => {
      if (!isAuthConfigured()) {
        return failed('Conecte o login para gerenciar as pessoas do projeto.');
      }
      const [{ permissions }, roles] = await Promise.all([
        getAccess(),
        listRoles(),
      ]);
      return handler(input, {
        id: actorId,
        covers: (role) => canGrant(permissions, role.permissions),
        roles,
      });
    },
    { permission: 'users.manage' },
  );

/** O projeto nunca fica sem uma conta administradora ativa. */
const isLastAdmin = async (target: Member) => {
  if (target.roleId !== adminRoleId || target.status !== 'active') {
    return false;
  }
  const others = (await listMembers()).filter(
    (member) =>
      member.id !== target.id &&
      member.roleId === adminRoleId &&
      member.status === 'active',
  );
  return others.length === 0;
};

const lastAdmin = failed(
  'Esta é a única conta administradora ativa. Dê o papel de administrador a outra pessoa antes.',
);

/** Conta sobre a qual a ação vai agir, já com as travas comuns conferidas. */
const loadTarget = async (userId: string, actor: Actor) => {
  if (userId === actor.id) {
    return failed(
      'Você não pode fazer isto com a sua própria conta. Peça a outra pessoa que administra.',
    );
  }
  const member = await findMember(userId);
  if (!member) {
    return notFound;
  }
  return actor.covers(roleOf(actor.roles, member.roleId))
    ? member
    : beyondOwnAccess;
};

const isRefusal = (value: Member | ActionResult): value is ActionResult =>
  'ok' in value;

export const inviteUser = usersAction(
  inviteUserSchema,
  async ({ name, email, roleId }, actor) => {
    const role = actor.roles.find((entry) => entry.id === roleId);
    if (!role) {
      return failed('Esse papel não existe mais. Escolha outro.');
    }
    return actor.covers(role) ? sendInvite(email, name, role) : beyondOwnAccess;
  },
);

export const resendInvite = usersAction(
  userTargetSchema,
  async ({ userId }, actor) => {
    const target = await loadTarget(userId, actor);
    if (isRefusal(target)) {
      return target;
    }
    if (target.status !== 'pending') {
      return failed('Esta pessoa já aceitou o convite.');
    }
    return sendInvite(
      target.email,
      target.name,
      roleOf(actor.roles, target.roleId),
    );
  },
);

export const changeUserRole = usersAction(
  changeUserRoleSchema,
  async ({ userId, roleId }, actor) => {
    const role = actor.roles.find((entry) => entry.id === roleId);
    if (!role) {
      return failed('Esse papel não existe mais. Escolha outro.');
    }
    const target = await loadTarget(userId, actor);
    if (isRefusal(target)) {
      return target;
    }
    if (!actor.covers(role)) {
      return beyondOwnAccess;
    }
    if (role.id !== adminRoleId && (await isLastAdmin(target))) {
      return lastAdmin;
    }
    const { error } = await getAdminClient().updateUserById(userId, {
      app_metadata: { role: role.id },
    });
    if (error) {
      return failed('Não foi possível trocar o papel. Tente de novo.');
    }
    updateTag(memberCacheTag(userId));
    return succeeded(`Papel trocado para ${role.name}.`);
  },
);

export const setUserActive = usersAction(
  setUserActiveSchema,
  async ({ userId, active }, actor) => {
    const target = await loadTarget(userId, actor);
    if (isRefusal(target)) {
      return target;
    }
    if (!active && (await isLastAdmin(target))) {
      return lastAdmin;
    }
    const { error } = await getAdminClient().updateUserById(userId, {
      ban_duration: active ? 'none' : blockedForever,
    });
    if (error) {
      return failed('Não foi possível mudar a conta. Tente de novo.');
    }
    updateTag(memberCacheTag(userId));
    return succeeded(
      active
        ? 'Conta reativada. A pessoa já pode entrar.'
        : 'Conta desativada. A pessoa não entra mais.',
    );
  },
);

export const removeUser = usersAction(
  userTargetSchema,
  async ({ userId }, actor) => {
    const target = await loadTarget(userId, actor);
    if (isRefusal(target)) {
      return target;
    }
    if (await isLastAdmin(target)) {
      return lastAdmin;
    }
    const { error } = await getAdminClient().deleteUser(userId);
    if (error) {
      return failed('Não foi possível remover a conta. Tente de novo.');
    }
    updateTag(memberCacheTag(userId));
    return succeeded('Conta removida.');
  },
);
