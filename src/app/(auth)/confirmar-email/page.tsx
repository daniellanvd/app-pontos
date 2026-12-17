import type { Metadata } from 'next';

import { AuthCard } from '@/components/auth/auth-card';
import { AuthLink } from '@/components/auth/auth-link';
import { ConfirmEmailForm } from '@/components/auth/confirm-email-form';
import { firstParam } from '@/lib/search-params';

export const metadata: Metadata = { title: 'Confirmar e-mail novo' };

export default async function ConfirmEmailPage({
  searchParams,
}: PageProps<'/confirmar-email'>) {
  const token = firstParam((await searchParams).codigo);

  if (!token) {
    return (
      <AuthCard
        title="Link incompleto"
        description="Abra o link do e-mail de novo ou peça a troca outra vez em Minha conta."
      >
        <p className="text-center text-sm">
          <AuthLink href="/app/configuracoes/conta">Ir para a conta</AuthLink>
        </p>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Confirmar e-mail novo"
      description="Depois de confirmar, você passa a entrar com este e-mail."
    >
      <ConfirmEmailForm token={token} />
    </AuthCard>
  );
}
