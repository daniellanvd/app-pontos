'use client';

import { useState, useTransition } from 'react';
import { Ban, MoreHorizontal, RotateCcw, Send, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { InviteLink } from '@/components/users/invite-link';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { Role } from '@/lib/access';
import type { ActionResult } from '@/lib/result';
import type { Member } from '@/lib/users';
import {
  changeUserRole,
  removeUser,
  resendInvite,
  setUserActive,
} from '@/server/actions/users';

interface UserRowActionsProps {
  member: Member;
  /** Papéis que quem está na tela pode dar. */
  roles: Role[];
}

export const UserRowActions = ({ member, roles }: UserRowActionsProps) => {
  const [confirmingRemoval, setConfirmingRemoval] = useState(false);
  const [inviteLink, setInviteLink] = useState('');
  const [isPending, startTransition] = useTransition();
  const label = member.name || member.email;

  const run = (action: () => Promise<ActionResult>) => {
    startTransition(async () => {
      const result = await action();
      if (!result.ok) {
        toast.error(result.error);
        return;
      }
      toast.success(result.message);
      if (result.link) {
        setInviteLink(result.link);
      }
    });
  };

  const handleRoleChange = (roleId: string) => {
    run(() => changeUserRole({ userId: member.id, roleId }));
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon-sm"
            disabled={isPending}
            aria-label={`Ações de ${label}`}
          >
            <MoreHorizontal />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel>Papel</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={member.roleId}
            onValueChange={handleRoleChange}
          >
            {roles.map((role) => (
              <DropdownMenuRadioItem key={role.id} value={role.id}>
                {role.name}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
          <DropdownMenuSeparator />
          {member.status === 'pending' && (
            <DropdownMenuItem
              onSelect={() => {
                run(() => resendInvite({ userId: member.id }));
              }}
            >
              <Send />
              Reenviar convite
            </DropdownMenuItem>
          )}
          {member.status === 'active' && (
            <DropdownMenuItem
              onSelect={() => {
                run(() => setUserActive({ userId: member.id, active: false }));
              }}
            >
              <Ban />
              Desativar conta
            </DropdownMenuItem>
          )}
          {member.status === 'blocked' && (
            <DropdownMenuItem
              onSelect={() => {
                run(() => setUserActive({ userId: member.id, active: true }));
              }}
            >
              <RotateCcw />
              Reativar conta
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            variant="destructive"
            onSelect={() => {
              setConfirmingRemoval(true);
            }}
          >
            <Trash2 />
            Remover
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialog open={confirmingRemoval} onOpenChange={setConfirmingRemoval}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remover esta conta?</AlertDialogTitle>
            <AlertDialogDescription>
              {label} perde o acesso e a conta é apagada, sem volta. O que ela
              cadastrou continua guardado no banco. Para só impedir a entrada,
              prefira desativar.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={() => {
                run(() => removeUser({ userId: member.id }));
              }}
            >
              Remover
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <Dialog
        open={Boolean(inviteLink)}
        onOpenChange={() => {
          setInviteLink('');
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Convite novo</DialogTitle>
            <DialogDescription>
              O link anterior deixou de valer.
            </DialogDescription>
          </DialogHeader>
          <InviteLink
            link={inviteLink}
            reason="O e-mail não foi enviado, então envie este link você."
          />
        </DialogContent>
      </Dialog>
    </>
  );
};
