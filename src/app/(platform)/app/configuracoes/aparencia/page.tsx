import type { Metadata } from 'next';
import Link from 'next/link';
import { Palette } from 'lucide-react';

import { SettingsCard } from '@/components/settings/settings-card';
import { StorageNotice } from '@/components/settings/storage-notice';
import { ThemeForm } from '@/components/settings/theme-form';
import { Button } from '@/components/ui/button';
import { requirePermission } from '@/server/auth';
import { getProject } from '@/server/queries/project';

export const metadata: Metadata = { title: 'Aparência' };

export default async function AppearanceSettingsPage() {
  await requirePermission('settings.manage');
  const { color, style, mode, font } = (await getProject()).theme;

  return (
    <>
      <StorageNotice />
      <ThemeForm initial={{ color, style, mode, font }} />
      <SettingsCard
        title="Design system"
        description="Cores, tipografia e componentes do projeto funcionando com o tema escolhido."
      >
        <Button asChild variant="outline" className="w-fit">
          <Link href="/app/design-system">
            <Palette aria-hidden />
            Ver o design system
          </Link>
        </Button>
      </SettingsCard>
    </>
  );
}
