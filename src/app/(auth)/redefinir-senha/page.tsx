import type { Metadata } from 'next';

import { AuthCard } from '@/components/auth/auth-card';
import { AuthLink } from '@/components/auth/auth-link';
import { ResetPasswordForm } from '@/components/auth/reset-password-form';
import { firstParam } from '@/lib/search-params';

export const metadata: Metadata = { title: 'Criar senha nova' };

export default async function ResetPasswordPage({
  searchParams,
}: PageProps<'/redefinir-senha'>) {
  const token = firstParam((await searchParams).codigo);

  if (!token) {
    return (
      <AuthCard
        title="Link incompleto"
        description="Abra o link do e-mail de novo ou peça outro."
      >
        <p className="text-center text-sm">
          <AuthLink href="/esqueci-a-senha">Pedir um link novo</AuthLink>
        </p>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Criar senha nova"
      description="Escolha a senha que você vai usar para entrar a partir de agora."
    >
      <ResetPasswordForm token={token} />
    </AuthCard>
  );
}
