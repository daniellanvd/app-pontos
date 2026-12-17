import { Check, Pencil } from 'lucide-react';

import { DeleteRoleButton } from '@/components/roles/delete-role-button';
import { RoleDialog } from '@/components/roles/role-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  canGrant,
  permissionGroups,
  type Permission,
  type Role,
} from '@/lib/access';

const permissionLabels = permissionGroups.flatMap((group) =>
  group.permissions.map(({ id, label }) => ({ id, label })),
);

const holdersText = (holders: number) => {
  if (holders === 0) {
    return 'Ninguém com este papel';
  }
  return holders === 1 ? '1 pessoa' : `${holders} pessoas`;
};

interface RoleCardProps {
  role: Role;
  /** Quantas contas têm este papel. Sem login conectado, não aparece. */
  holders: number | null;
  /** Permissões de quem está na tela. */
  own: Permission[];
}

export const RoleCard = ({ role, holders, own }: RoleCardProps) => {
  const isEditable = role.kind !== 'admin' && canGrant(own, role.permissions);
  const granted = permissionLabels.filter(({ id }) =>
    role.permissions.includes(id),
  );

  return (
    <Card>
      <CardContent className="grid gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="grid min-w-0 gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-semibold">{role.name}</h2>
              {role.kind !== 'custom' && (
                <Badge variant="secondary">Do sistema</Badge>
              )}
            </div>
            {role.description && (
              <p className="text-muted-foreground text-sm text-pretty">
                {role.description}
              </p>
            )}
          </div>
          {isEditable && (
            <div className="flex shrink-0 gap-1">
              <RoleDialog role={role} own={own}>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Editar o papel ${role.name}`}
                >
                  <Pencil />
                </Button>
              </RoleDialog>
              {role.kind === 'custom' && <DeleteRoleButton role={role} />}
            </div>
          )}
        </div>
        {granted.length > 0 ? (
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {granted.map(({ id, label }) => (
              <li key={id} className="flex items-center gap-2 text-sm">
                <Check aria-hidden className="text-success size-4 shrink-0" />
                {label}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground text-sm">
            Sem permissões marcadas: só vê as telas.
          </p>
        )}
        <p className="text-muted-foreground border-t pt-3 text-xs">
          {role.kind === 'admin'
            ? 'Tem sempre todas as permissões e não pode ser alterado.'
            : 'Mudanças valem na hora para quem tem este papel.'}
          {holders !== null && ` ${holdersText(holders)}.`}
        </p>
      </CardContent>
    </Card>
  );
};
