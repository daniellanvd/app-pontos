import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { AuthCard } from '@/components/auth/auth-card';
import { AuthLink } from '@/components/auth/auth-link';
import { ConfirmAccountForm } from '@/components/auth/confirm-account-form';
import { platformHome } from '@/config/navigation';
import { firstParam } from '@/lib/search-params';
import { currentUserId } from '@/server/auth';

export const metadata: Metadata = { title: 'Confirmar e-mail' };

export default async function ConfirmAccountPage({
  searchParams,
}: PageProps<'/confirmar-conta'>) {
  if (await currentUserId()) {
    redirect(platformHome);
  }
  const token = firstParam((await searchParams).codigo);

  if (!token) {
    return (
      <AuthCard
        title="Link incompleto"
        description="Abra o link do e-mail de novo ou crie a conta outra vez."
      >
        <p className="text-center text-sm">
          <AuthLink href="/criar-conta">Criar conta</AuthLink>
        </p>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Confirmar e-mail"
      description="Falta só este passo para a sua conta ficar pronta."
    >
      <ConfirmAccountForm token={token} />
    </AuthCard>
  );
}
