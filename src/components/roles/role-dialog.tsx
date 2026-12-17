'use client';

import { useState, type ReactNode } from 'react';
import { toast } from 'sonner';

import { FormError } from '@/components/form-feedback';
import { RolePermissionsField } from '@/components/roles/role-permissions-field';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useActionForm } from '@/hooks/use-action-form';
import {
  roleDescriptionMaxLength,
  roleInputSchema,
  roleNameMaxLength,
  updateRoleSchema,
  type Permission,
  type Role,
} from '@/lib/access';
import { createRole, updateRole } from '@/server/actions/roles';

interface RoleDialogProps {
  /** Papel em edição. Sem ele, o diálogo cria um papel novo. */
  role?: Role;
  /** Permissões de quem está editando. */
  own: Permission[];
  /** Botão que abre o diálogo. */
  children: ReactNode;
}

export const RoleDialog = ({ role, own, children }: RoleDialogProps) => {
  const [open, setOpen] = useState(false);
  const [permissions, setPermissions] = useState<Permission[]>(
    role?.permissions ?? [],
  );

  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: role ? updateRoleSchema : roleInputSchema,
    action: role ? updateRole : createRole,
    extraValues: role ? { id: role.id, permissions } : { permissions },
    onSuccess: (message) => {
      toast.success(message);
      setOpen(false);
    },
  });

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setPermissions(role?.permissions ?? []);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <form
          method="post"
          onSubmit={handleSubmit}
          className="grid gap-6"
          noValidate
        >
          <DialogHeader>
            <DialogTitle>{role ? 'Editar papel' : 'Novo papel'}</DialogTitle>
            <DialogDescription>
              Dê um nome e marque o que as pessoas com este papel podem fazer.
            </DialogDescription>
          </DialogHeader>
          <FormError message={formError} />
          <FieldGroup className="gap-5">
            <Field data-invalid={Boolean(fieldErrors.name)}>
              <FieldLabel htmlFor="role-name">Nome</FieldLabel>
              <Input
                id="role-name"
                name="name"
                defaultValue={role?.name}
                maxLength={roleNameMaxLength}
                autoFocus={!role}
                placeholder="Ex.: Atendimento"
                aria-invalid={Boolean(fieldErrors.name)}
              />
              {fieldErrors.name && <FieldError>{fieldErrors.name}</FieldError>}
            </Field>
            <Field data-invalid={Boolean(fieldErrors.description)}>
              <FieldLabel htmlFor="role-description">
                Descrição (opcional)
              </FieldLabel>
              <Input
                id="role-description"
                name="description"
                defaultValue={role?.description}
                maxLength={roleDescriptionMaxLength}
                placeholder="Para quem é este papel"
                aria-invalid={Boolean(fieldErrors.description)}
              />
              {fieldErrors.description && (
                <FieldError>{fieldErrors.description}</FieldError>
              )}
            </Field>
          </FieldGroup>
          <RolePermissionsField
            value={permissions}
            onChange={setPermissions}
            own={own}
          />
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                handleOpenChange(false);
              }}
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Salvando…' : 'Salvar papel'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
