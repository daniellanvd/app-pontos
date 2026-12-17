import { z } from 'zod';

/*
  Papéis e permissões. Uma permissão é algo que a pessoa pode fazer. Um papel
  é um conjunto de permissões com nome, e cada conta tem um papel.

  Ao criar um cadastro novo, acrescente as permissões dele em
  `permissionGroups`. Elas aparecem sozinhas na tela de papéis.
*/

export const permissionGroups = [
  {
    title: 'Itens',
    permissions: [
      {
        id: 'items.write',
        label: 'Criar e alterar itens',
        description: 'Cadastrar itens novos e mudar a situação deles.',
      },
      {
        id: 'items.delete',
        label: 'Excluir itens',
        description: 'Apagar itens de vez.',
      },
    ],
  },
  {
    title: 'Administração',
    permissions: [
      {
        id: 'settings.manage',
        label: 'Configurações do projeto',
        description:
          'Mudar nome, aparência, e-mails e quem pode criar conta, e ver os serviços conectados.',
      },
      {
        id: 'users.manage',
        label: 'Usuários e papéis',
        description:
          'Convidar pessoas, trocar papéis, desativar contas e editar os papéis.',
      },
    ],
  },
] as const;

export type Permission =
  (typeof permissionGroups)[number]['permissions'][number]['id'];

export const allPermissions: Permission[] = permissionGroups.flatMap((group) =>
  group.permissions.map((permission) => permission.id),
);

const isPermission = (value: string): value is Permission =>
  (allPermissions as string[]).includes(value);

export const adminRoleId = 'admin';
export const memberRoleId = 'member';

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  /** O papel de administrador é fixo. O de membro pode ser editado, mas não excluído. */
  kind: 'admin' | 'member' | 'custom';
}

export const adminRole: Role = {
  id: adminRoleId,
  name: 'Administrador',
  description: 'Acesso completo, inclusive a pessoas, papéis e configurações.',
  permissions: allPermissions,
  kind: 'admin',
};

const memberRole: Role = {
  id: memberRoleId,
  name: 'Membro',
  description: 'Usa o sistema no dia a dia, sem mexer nas configurações.',
  permissions: ['items.write', 'items.delete'],
  kind: 'member',
};

export const roleNameMaxLength = 40;
export const roleDescriptionMaxLength = 120;

const roleId = z.string().trim().min(1).max(60);

export const roleInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Digite o nome do papel.')
    .max(
      roleNameMaxLength,
      `O nome pode ter até ${roleNameMaxLength} caracteres.`,
    ),
  description: z
    .string()
    .trim()
    .max(
      roleDescriptionMaxLength,
      `A descrição pode ter até ${roleDescriptionMaxLength} caracteres.`,
    ),
  permissions: z.array(z.string().refine(isPermission)).max(100),
});

export const updateRoleSchema = roleInputSchema.extend({ id: roleId });
export const deleteRoleSchema = z.object({ id: roleId });

export type RoleInput = z.output<typeof roleInputSchema>;

/** Como um papel fica guardado. Permissão que saiu do sistema é ignorada na leitura. */
export interface StoredRole {
  id: string;
  name: string;
  description: string;
  permissions: string[];
}

const toRole = (stored: StoredRole, kind: Role['kind']): Role => ({
  id: stored.id,
  name: stored.name,
  description: stored.description,
  permissions: stored.permissions.filter(isPermission),
  kind,
});

/** Junta os papéis do sistema com os que foram criados ou editados na tela. */
export const buildRoles = (stored: StoredRole[]): Role[] => {
  const savedMember = stored.find((role) => role.id === memberRoleId);
  const custom = stored.filter(
    (role) => role.id !== memberRoleId && role.id !== adminRoleId,
  );
  return [
    adminRole,
    savedMember ? toRole(savedMember, 'member') : memberRole,
    ...custom.map((role) => toRole(role, 'custom')),
  ];
};

/** Papel de uma conta. Papel apagado ou desconhecido vale como membro. */
export const roleOf = (roles: Role[], id: string): Role =>
  roles.find((role) => role.id === id) ??
  roles.find((role) => role.id === memberRoleId) ??
  memberRole;

/**
 * Ninguém entrega mais poder do que tem: só dá, tira ou edita um papel quem
 * tem todas as permissões dele.
 */
export const canGrant = (own: Permission[], permissions: Permission[]) =>
  permissions.every((permission) => own.includes(permission));
