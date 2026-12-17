import type { Metadata } from 'next';

import { AcceptInviteForm } from '@/components/auth/accept-invite-form';
import { AuthCard } from '@/components/auth/auth-card';
import { AuthLink } from '@/components/auth/auth-link';
import { firstParam } from '@/lib/search-params';
import { getProject } from '@/server/queries/project';

export const metadata: Metadata = { title: 'Aceitar convite' };

export default async function AcceptInvitePage({
  searchParams,
}: PageProps<'/aceitar-convite'>) {
  const token = firstParam((await searchParams).codigo);

  if (!token) {
    return (
      <AuthCard
        title="Convite incompleto"
        description="Abra o link do convite de novo ou peça outro a quem convidou você."
      >
        <p className="text-center text-sm">
          <AuthLink href="/entrar">Ir para a tela de entrar</AuthLink>
        </p>
      </AuthCard>
    );
  }

  const { name } = await getProject();

  return (
    <AuthCard
      title="Aceitar convite"
      description={`Diga como quer ser chamado e crie a senha para entrar em ${name}.`}
    >
      <AcceptInviteForm token={token} />
    </AuthCard>
  );
}
