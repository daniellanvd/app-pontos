import type { Metadata } from 'next';

import { LogoForm } from '@/components/settings/logo-form';
import { ProjectDetailsForm } from '@/components/settings/project-details-form';
import { ResetProjectButton } from '@/components/settings/reset-project-button';
import { SettingsCard } from '@/components/settings/settings-card';
import { SignUpAccessForm } from '@/components/settings/sign-up-access-form';
import { StorageNotice } from '@/components/settings/storage-notice';
import { isAuthConfigured } from '@/lib/env';
import { requirePermission } from '@/server/auth';
import { getProject } from '@/server/queries/project';
import { listRoles } from '@/server/queries/roles';

export const metadata: Metadata = { title: 'Configurações' };

export default async function ProjectSettingsPage() {
  await requirePermission('settings.manage');
  const hasAccounts = isAuthConfigured();
  const [{ name, tagline, contactEmail, logo, access }, roles] =
    await Promise.all([getProject(), hasAccounts ? listRoles() : []]);

  return (
    <>
      <StorageNotice />
      <ProjectDetailsForm initial={{ name, tagline, contactEmail }} />
      <LogoForm
        hasLogo={Boolean(logo)}
        isUploaded={Boolean(logo?.isUploaded)}
        showName={logo?.showName ?? true}
      />
      {hasAccounts && <SignUpAccessForm initial={access} roles={roles} />}
      <SettingsCard
        title="Valores iniciais"
        description="O que você salva nesta tela vale mais do que o arquivo src/config/app.ts. Use isto para apagar o que foi salvo e voltar ao que está no arquivo."
      >
        <ResetProjectButton />
      </SettingsCard>
    </>
  );
}
