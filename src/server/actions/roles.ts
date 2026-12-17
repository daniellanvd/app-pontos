'use server';

import { eq } from 'drizzle-orm';
import { updateTag } from 'next/cache';

import {
  adminRoleId,
  canGrant,
  deleteRoleSchema,
  memberRoleId,
  roleInputSchema,
  updateRoleSchema,
  type Role,
  type RoleInput,
} from '@/lib/access';
import { isAuthConfigured } from '@/lib/env';
import { failed, succeeded } from '@/lib/result';
import { ownerAction } from '@/server/action';
import { getAccess } from '@/server/auth';
import { getDb } from '@/server/db';
import { roles } from '@/server/db/schema';
import { demoStore } from '@/server/demo-store';
import { listMembers } from '@/server/queries/members';
import { getProject } from '@/server/queries/project';
import { listRoles, rolesCacheTag } from '@/server/queries/roles';

const beyondOwnAccess = failed(
  'Você só pode criar ou mudar papéis com permissões que você também tem.',
);

const saveRole = async (id: string, input: RoleInput) => {
  const db = getDb();
  if (!db) {
    const others = demoStore.readRoles().filter((role) => role.id !== id);
    demoStore.writeRoles([...others, { id, ...input }]);
    return;
  }
  await db
    .insert(roles)
    .values({ id, ...input })
    .onConflictDoUpdate({
      target: roles.id,
      set: { ...input, updatedAt: new Date() },
    });
};

const removeRole = async (id: string) => {
  const db = getDb();
  if (!db) {
    demoStore.writeRoles(
      demoStore.readRoles().filter((role) => role.id !== id),
    );
    return;
  }
  await db.delete(roles).where(eq(roles.id, id));
};

const ownPermissions = async () => (await getAccess()).permissions;

const findEditableRole = async (id: string): Promise<Role | undefined> =>
  (await listRoles()).find((role) => role.id === id && role.id !== adminRoleId);

export const createRole = ownerAction(
  roleInputSchema,
  async (input) => {
    if (!canGrant(await ownPermissions(), input.permissions)) {
      return beyondOwnAccess;
    }
    await saveRole(crypto.randomUUID(), input);
    updateTag(rolesCacheTag);
    return succeeded('Papel criado.');
  },
  { permission: 'users.manage' },
);

export const updateRole = ownerAction(
  updateRoleSchema,
  async ({ id, ...input }) => {
    const role = await findEditableRole(id);
    if (!role) {
      return failed('Este papel não pode ser alterado.');
    }
    const own = await ownPermissions();
    if (!canGrant(own, role.permissions) || !canGrant(own, input.permissions)) {
      return beyondOwnAccess;
    }
    await saveRole(id, input);
    updateTag(rolesCacheTag);
    return succeeded(
      'Papel salvo. Quem tem este papel já usa as permissões novas.',
    );
  },
  { permission: 'users.manage' },
);

export const deleteRole = ownerAction(
  deleteRoleSchema,
  async ({ id }) => {
    const role = await findEditableRole(id);
    if (!role || role.id === memberRoleId) {
      return failed('Este papel faz parte do sistema e não pode ser excluído.');
    }
    if (!canGrant(await ownPermissions(), role.permissions)) {
      return beyondOwnAccess;
    }
    if ((await getProject()).access.defaultRole === id) {
      return failed(
        'Contas novas começam com este papel. Escolha outro em Usuários antes de excluir.',
      );
    }
    const holders = isAuthConfigured()
      ? (await listMembers()).filter((member) => member.roleId === id).length
      : 0;
    if (holders > 0) {
      return failed(
        holders === 1
          ? 'Uma pessoa usa este papel. Troque o papel dela antes de excluir.'
          : `${holders} pessoas usam este papel. Troque o papel delas antes de excluir.`,
      );
    }
    await removeRole(id);
    updateTag(rolesCacheTag);
    return succeeded('Papel excluído.');
  },
  { permission: 'users.manage' },
);
