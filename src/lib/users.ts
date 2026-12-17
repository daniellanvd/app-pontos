import { z } from 'zod';

import { signUpSchema } from '@/lib/auth';

export const memberStatuses = ['active', 'pending', 'blocked'] as const;
export type MemberStatus = (typeof memberStatuses)[number];

export const memberStatusLabels: Record<MemberStatus, string> = {
  active: 'Ativa',
  pending: 'Convite pendente',
  blocked: 'Desativada',
};

/** Uma conta do projeto, como aparece na tela de usuários. */
export interface Member {
  id: string;
  /** Vazio enquanto a pessoa não informou o nome. */
  name: string;
  email: string;
  roleId: string;
  status: MemberStatus;
  createdAt: string;
  lastSignInAt: string | null;
}

const userId = z.uuid('Conta não encontrada.');
const roleId = z.string().trim().min(1, 'Escolha um papel.').max(60);

export const inviteUserSchema = z.object({
  name: z.string().trim().max(80, 'O nome pode ter até 80 caracteres.'),
  email: signUpSchema.shape.email,
  roleId,
});

export const changeUserRoleSchema = z.object({ userId, roleId });
export const setUserActiveSchema = z.object({ userId, active: z.boolean() });
export const userTargetSchema = z.object({ userId });
