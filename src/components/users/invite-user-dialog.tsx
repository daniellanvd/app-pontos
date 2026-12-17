'use client';

import { useState } from 'react';
import { UserPlus } from 'lucide-react';
import { toast } from 'sonner';

import { FormError } from '@/components/form-feedback';
import { InviteLink } from '@/components/users/invite-link';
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
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useActionForm } from '@/hooks/use-action-form';
import type { Role } from '@/lib/access';
import { inviteUserSchema } from '@/lib/users';
import { inviteUser } from '@/server/actions/users';

interface InviteUserDialogProps {
  /** Papéis que quem convida pode dar. */
  roles: Role[];
  defaultRoleId: string;
  /** Com o e-mail conectado o convite vai sozinho. Sem ele, aparece o link. */
  sendsEmail: boolean;
}

export const InviteUserDialog = ({
  roles,
  defaultRoleId,
  sendsEmail,
}: InviteUserDialogProps) => {
  const [open, setOpen] = useState(false);
  const [roleId, setRoleId] = useState(defaultRoleId);
  const [link, setLink] = useState('');

  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: inviteUserSchema,
    action: inviteUser,
    extraValues: { roleId },
    onSuccess: (message) => {
      toast.success(message);
      setOpen(false);
    },
    onLink: (created) => {
      setLink(created);
      setOpen(true);
    },
  });

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setLink('');
      setRoleId(defaultRoleId);
    }
  };

  const selectedRole = roles.find((role) => role.id === roleId);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <UserPlus />
          Convidar pessoa
        </Button>
      </DialogTrigger>
      <DialogContent>
        {link ? (
          <div className="grid gap-6">
            <DialogHeader>
              <DialogTitle>Convite criado</DialogTitle>
              <DialogDescription>
                A conta já aparece na lista como convite pendente.
              </DialogDescription>
            </DialogHeader>
            <InviteLink
              link={link}
              reason={
                sendsEmail
                  ? 'O e-mail não saiu, então envie este link você.'
                  : 'Sem o e-mail conectado, é você quem envia este link.'
              }
            />
            <DialogFooter>
              <Button
                type="button"
                onClick={() => {
                  handleOpenChange(false);
                }}
              >
                Concluir
              </Button>
            </DialogFooter>
          </div>
        ) : (
          <form
            method="post"
            onSubmit={handleSubmit}
            className="grid gap-6"
            noValidate
          >
            <DialogHeader>
              <DialogTitle>Convidar pessoa</DialogTitle>
              <DialogDescription>
                {sendsEmail
                  ? 'Ela recebe um e-mail com o link para criar a senha e entrar.'
                  : 'Você recebe um link para enviar. Por ele a pessoa cria a senha e entra.'}
              </DialogDescription>
            </DialogHeader>
            <FormError message={formError} />
            <FieldGroup className="gap-5">
              <Field data-invalid={Boolean(fieldErrors.email)}>
                <FieldLabel htmlFor="invite-email">E-mail</FieldLabel>
                <Input
                  id="invite-email"
                  name="email"
                  type="email"
                  autoComplete="off"
                  autoFocus
                  placeholder="pessoa@exemplo.com"
                  aria-invalid={Boolean(fieldErrors.email)}
                />
                {fieldErrors.email && (
                  <FieldError>{fieldErrors.email}</FieldError>
                )}
              </Field>
              <Field data-invalid={Boolean(fieldErrors.name)}>
                <FieldLabel htmlFor="invite-name">Nome (opcional)</FieldLabel>
                <Input
                  id="invite-name"
                  name="name"
                  autoComplete="off"
                  aria-invalid={Boolean(fieldErrors.name)}
                />
                {fieldErrors.name && (
                  <FieldError>{fieldErrors.name}</FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel htmlFor="invite-role">Papel</FieldLabel>
                <Select value={roleId} onValueChange={setRoleId}>
                  <SelectTrigger id="invite-role" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.id} value={role.id}>
                        {role.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedRole?.description && (
                  <FieldDescription>
                    {selectedRole.description}
                  </FieldDescription>
                )}
              </Field>
            </FieldGroup>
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
                {isPending ? 'Convidando…' : 'Convidar'}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};
