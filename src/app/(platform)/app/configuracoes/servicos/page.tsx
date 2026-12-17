import type { Metadata } from 'next';

import {
  connectedServicesCount,
  ServicesList,
  servicesTotal,
} from '@/components/settings/services-list';
import { SettingsCard } from '@/components/settings/settings-card';
import { requirePermission } from '@/server/auth';

export const metadata: Metadata = { title: 'Serviços' };

export default async function ServicesSettingsPage() {
  await requirePermission('settings.manage');

  return (
    <SettingsCard
      title="Serviços conectados"
      description={`${connectedServicesCount()} de ${servicesTotal} conectados. O painel funciona em modo demonstração até você conectar cada serviço.`}
    >
      <ServicesList />
    </SettingsCard>
  );
}
