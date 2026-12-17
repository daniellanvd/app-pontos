'use client';

import { createContext, useContext, type ReactNode } from 'react';

import type { Permission } from '@/lib/access';

const AccessContext = createContext<Permission[]>([]);

interface AccessProviderProps {
  permissions: Permission[];
  children: ReactNode;
}

/** Entrega às telas da área logada as permissões de quem está navegando. */
export const AccessProvider = ({
  permissions,
  children,
}: AccessProviderProps) => (
  <AccessContext.Provider value={permissions}>
    {children}
  </AccessContext.Provider>
);

/**
 * Diz se a pessoa tem a permissão, para esconder o que ela não pode usar.
 * Isto só arruma a tela. Quem barra de verdade é o servidor, com
 * `requirePermission` nas páginas e `permission` nas ações.
 */
export const useCan = (permission: Permission) =>
  useContext(AccessContext).includes(permission);

/** Todas as permissões de quem está navegando. */
export const usePermissions = () => useContext(AccessContext);
