import type { Metadata } from 'next';

import { SettingsCard } from '@/components/settings/settings-card';
import { StorageNotice } from '@/components/settings/storage-notice';
import { UsersTable } from '@/components/users/users-table';
import { isAuthConfigured, isEmailConfigured } from '@/lib/env';
import { getAccess, requirePermission } from '@/server/auth';
import { listMembers } from '@/server/queries/members';
import { getProject } from '@/server/queries/project';
import { listRoles } from '@/server/queries/roles';

export const metadata: Metadata = { title: 'Usuários' };

export default async function UsersSettingsPage() {
  await requirePermission('users.manage');

  if (!isAuthConfigured()) {
    return (
      <SettingsCard
        title="Usuários"
        description="No modo demonstração ninguém precisa entrar, então ainda não há contas para gerenciar."
      >
        <p className="text-sm text-pretty">
          Para cada pessoa ter a própria conta e o próprio papel, peça à sua IA:{' '}
          <span className="text-brand-ink font-medium">
            “Conecte o login do Supabase seguindo o README.”
          </span>{' '}
          A primeira conta criada depois disso entra como administradora.
        </p>
      </SettingsCard>
    );
  }

  const [members, roles, { userId, permissions }, { access }] =
    await Promise.all([listMembers(), listRoles(), getAccess(), getProject()]);

  return (
    <>
      <StorageNotice />
      <UsersTable
        members={members}
        roles={roles}
        permissions={permissions}
        viewerId={userId ?? ''}
        defaultRoleId={access.defaultRole}
        sendsEmail={isEmailConfigured()}
      />
    </>
  );
}
