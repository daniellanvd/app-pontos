import type { Metadata } from 'next';
import { Plus } from 'lucide-react';

import { RoleCard } from '@/components/roles/role-card';
import { RoleDialog } from '@/components/roles/role-dialog';
import { SettingsCard } from '@/components/settings/settings-card';
import { StorageNotice } from '@/components/settings/storage-notice';
import { Button } from '@/components/ui/button';
import { roleOf } from '@/lib/access';
import { isAuthConfigured } from '@/lib/env';
import { getAccess, requirePermission } from '@/server/auth';
import { listMembers } from '@/server/queries/members';
import { listRoles } from '@/server/queries/roles';

export const metadata: Metadata = { title: 'Papéis' };

export default async function RolesSettingsPage() {
  await requirePermission('users.manage');
  const [roles, { permissions }, members] = await Promise.all([
    listRoles(),
    getAccess(),
    isAuthConfigured() ? listMembers() : null,
  ]);
  const holdersOf = (roleId: string) =>
    members
      ? members.filter((member) => roleOf(roles, member.roleId).id === roleId)
          .length
      : null;

  return (
    <>
      <StorageNotice />
      <SettingsCard
        title="Papéis e permissões"
        description="Um papel junta o que a pessoa pode fazer. Cada conta tem um papel, que você escolhe em Usuários."
        footer={
          <>
            <span>Crie um papel para cada tipo de pessoa da sua equipe.</span>
            <RoleDialog own={permissions}>
              <Button>
                <Plus />
                Novo papel
              </Button>
            </RoleDialog>
          </>
        }
      >
        <p className="text-sm text-pretty">
          Para um cadastro novo ganhar as próprias permissões, peça à sua IA:{' '}
          <span className="text-brand-ink font-medium">
            “Crie permissões para o cadastro de clientes.”
          </span>
        </p>
      </SettingsCard>
      {roles.map((role) => (
        <RoleCard
          key={role.id}
          role={role}
          holders={holdersOf(role.id)}
          own={permissions}
        />
      ))}
    </>
  );
}
