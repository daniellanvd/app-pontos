'use client';

import { useMemo } from 'react';
import { SearchX } from 'lucide-react';

import { DataTable } from '@/components/data-table/data-table';
import { DataTableColumnHeader } from '@/components/data-table/data-table-column-header';
import type { DataTableColumnDef } from '@/components/data-table/types';
import { EmptyState } from '@/components/empty-state';
import { InviteUserDialog } from '@/components/users/invite-user-dialog';
import { MemberStatusBadge } from '@/components/users/member-status-badge';
import { UserRowActions } from '@/components/users/user-row-actions';
import { useDataTable } from '@/hooks/use-data-table';
import { canGrant, roleOf, type Permission, type Role } from '@/lib/access';
import { formatDate } from '@/lib/format';
import { memberStatusLabels, memberStatuses, type Member } from '@/lib/users';

interface TableContext {
  roles: Role[];
  /** Papéis que quem está na tela pode dar ou tirar. */
  grantable: Role[];
  viewerId: string;
}

const PersonCell = ({
  member,
  isViewer,
}: {
  member: Member;
  isViewer: boolean;
}) => (
  <div className="grid max-w-64 gap-0.5 py-1.5">
    <span className="truncate font-medium">
      {member.name || member.email}
      {isViewer && (
        <span className="text-muted-foreground font-normal"> (você)</span>
      )}
    </span>
    {member.name && (
      <span className="text-muted-foreground truncate text-xs">
        {member.email}
      </span>
    )}
  </div>
);

const buildColumns = ({
  roles,
  grantable,
  viewerId,
}: TableContext): DataTableColumnDef<Member>[] => [
  {
    id: 'person',
    accessorFn: (member) => `${member.name} ${member.email}`,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Pessoa" />
    ),
    cell: ({ row }) => (
      <PersonCell
        member={row.original}
        isViewer={row.original.id === viewerId}
      />
    ),
    filterFn: 'includesString',
    sortFn: 'text',
    enableHiding: false,
    meta: {
      label: 'Pessoa',
      variant: 'text',
      placeholder: 'Buscar por nome ou e-mail',
    },
  },
  {
    id: 'role',
    accessorFn: (member) => roleOf(roles, member.roleId).id,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Papel" />
    ),
    cell: ({ row }) => roleOf(roles, row.original.roleId).name,
    filterFn: 'equals',
    sortFn: 'text',
    meta: {
      label: 'Papel',
      variant: 'select',
      options: roles.map((role) => ({ label: role.name, value: role.id })),
    },
  },
  {
    accessorKey: 'status',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Situação" />
    ),
    cell: ({ row }) => <MemberStatusBadge status={row.original.status} />,
    filterFn: 'equals',
    sortFn: 'text',
    meta: {
      label: 'Situação',
      variant: 'select',
      options: memberStatuses.map((status) => ({
        label: memberStatusLabels[status],
        value: status,
      })),
    },
  },
  {
    accessorKey: 'lastSignInAt',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Último acesso" />
    ),
    cell: ({ row }) => (
      <span className="text-muted-foreground tabular-nums">
        {row.original.lastSignInAt
          ? formatDate(row.original.lastSignInAt)
          : 'Nunca entrou'}
      </span>
    ),
    enableColumnFilter: false,
    sortFn: 'alphanumeric',
    sortUndefined: 'last',
    meta: { label: 'Último acesso' },
  },
  {
    id: 'actions',
    header: () => <span className="sr-only">Ações</span>,
    cell: ({ row }) => {
      const member = row.original;
      const isManageable =
        member.id !== viewerId &&
        grantable.includes(roleOf(roles, member.roleId));
      return (
        <div className="flex justify-end">
          {isManageable && <UserRowActions member={member} roles={grantable} />}
        </div>
      );
    },
    enableSorting: false,
    enableHiding: false,
    enableColumnFilter: false,
  },
];

interface UsersTableProps {
  members: Member[];
  roles: Role[];
  /** Permissões de quem está na tela, que limitam os papéis que ela pode dar. */
  permissions: Permission[];
  viewerId: string;
  defaultRoleId: string;
  sendsEmail: boolean;
}

export const UsersTable = ({
  members,
  roles,
  permissions,
  viewerId,
  defaultRoleId,
  sendsEmail,
}: UsersTableProps) => {
  const grantable = useMemo(
    () => roles.filter((role) => canGrant(permissions, role.permissions)),
    [roles, permissions],
  );
  const columns = useMemo(
    () => buildColumns({ roles, grantable, viewerId }),
    [roles, grantable, viewerId],
  );
  const table = useDataTable({
    data: members,
    columns,
    getRowId: (member) => member.id,
  });
  const inviteRoleId = grantable.some((role) => role.id === defaultRoleId)
    ? defaultRoleId
    : (grantable[0]?.id ?? '');

  return (
    <DataTable
      table={table}
      toolbarActions={
        grantable.length > 0 && (
          <InviteUserDialog
            roles={grantable}
            defaultRoleId={inviteRoleId}
            sendsEmail={sendsEmail}
          />
        )
      }
      emptyState={
        <EmptyState
          icon={SearchX}
          title="Nenhuma pessoa encontrada"
          description="Ajuste a busca ou os filtros, ou convide alguém."
        />
      }
    />
  );
};
