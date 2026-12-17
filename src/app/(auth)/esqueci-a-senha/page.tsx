import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import { AuthCard } from '@/components/auth/auth-card';
import { AuthLink } from '@/components/auth/auth-link';
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';
import { isEmailConfigured } from '@/lib/env';

export const metadata: Metadata = { title: 'Esqueci a senha' };

export default async function ForgotPasswordPage() {
  // Lê as chaves a cada visita, e não só na hora de publicar.
  await connection();
  if (!isEmailConfigured()) {
    redirect('/entrar');
  }

  return (
    <AuthCard
      title="Esqueci a senha"
      description="Digite o e-mail da sua conta. Enviamos um link para você criar uma senha nova."
      footer={
        <>
          Lembrou a senha?
          <AuthLink href="/entrar">Entrar</AuthLink>
        </>
      }
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
