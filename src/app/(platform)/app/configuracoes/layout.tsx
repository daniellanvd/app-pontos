import type { ReactNode } from 'react';

import { PageHeader } from '@/components/platform/page-header';
import { SettingsNav } from '@/components/settings/settings-nav';
import { getAccess } from '@/server/auth';

export default async function SettingsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { permissions } = await getAccess();
  const managesProject =
    permissions.includes('settings.manage') ||
    permissions.includes('users.manage');

  return (
    <>
      <PageHeader
        eyebrow="Projeto"
        title="Configurações"
        description={
          managesProject
            ? 'Personalize o projeto, cuide das pessoas e dos papéis, e ajuste a sua conta.'
            : 'Cuide dos seus dados e da sua senha.'
        }
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[13rem_minmax(0,1fr)]">
        <div className="min-w-0 lg:sticky lg:top-20 lg:self-start">
          <SettingsNav />
        </div>
        <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] content-start gap-4">
          {children}
        </div>
      </div>
    </>
  );
}
