import type { Metadata } from 'next';

import { AccountEmailForm } from '@/components/settings/account-email-form';
import { AccountNameForm } from '@/components/settings/account-name-form';
import { AppearanceSwitch } from '@/components/settings/appearance-switch';
import { ChangePasswordForm } from '@/components/settings/change-password-form';
import { SettingsCard } from '@/components/settings/settings-card';
import { Label } from '@/components/ui/label';
import { isAccountConfirmationOn, isAuthConfigured } from '@/lib/env';
import { getAccess } from '@/server/auth';
import { getViewer } from '@/server/queries/viewer';

export const metadata: Metadata = { title: 'Minha conta' };

export default async function AccountSettingsPage() {
  const [viewer, { role }] = await Promise.all([getViewer(), getAccess()]);
  const hasAccount = isAuthConfigured();

  return (
    <>
      {hasAccount ? (
        <>
          <AccountNameForm
            name={viewer.name === viewer.email ? '' : viewer.name}
          />
          <AccountEmailForm
            email={viewer.email}
            needsConfirmation={isAccountConfirmationOn()}
          />
          <ChangePasswordForm />
        </>
      ) : (
        <SettingsCard
          title="Sua conta"
          description="No modo demonstração ninguém precisa entrar, então não há conta para editar."
        >
          <p className="text-sm text-pretty">
            Para cada pessoa ter a própria conta, peça à sua IA:{' '}
            <span className="text-brand-ink font-medium">
              “Conecte o login do Supabase seguindo o README.”
            </span>
          </p>
        </SettingsCard>
      )}
      <SettingsCard
        title="Neste navegador"
        description="Preferência só sua, que não muda o tema do projeto."
      >
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="dark-mode">Modo escuro</Label>
          <AppearanceSwitch id="dark-mode" />
        </div>
      </SettingsCard>
      {hasAccount && role && (
        <SettingsCard
          title="Seu papel"
          description="Define o que você pode fazer no sistema. Quem cuida dos usuários é quem troca."
        >
          <div className="grid gap-1">
            <p className="text-sm font-medium">{role.name}</p>
            <p className="text-muted-foreground text-sm text-pretty">
              {role.description}
            </p>
          </div>
        </SettingsCard>
      )}
    </>
  );
}
