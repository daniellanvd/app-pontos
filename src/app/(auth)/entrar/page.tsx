import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { AuthCard } from '@/components/auth/auth-card';
import { AuthLink } from '@/components/auth/auth-link';
import { SignInForm } from '@/components/auth/sign-in-form';
import { platformHome } from '@/config/navigation';
import { isEmailConfigured } from '@/lib/env';
import { currentUserId } from '@/server/auth';
import { getProject } from '@/server/queries/project';

export const metadata: Metadata = { title: 'Entrar' };

export default async function SignInPage() {
  if (await currentUserId()) {
    redirect(platformHome);
  }
  const { name } = await getProject();

  return (
    <AuthCard
      title="Entrar"
      description={`Use seu e-mail e sua senha para acessar ${name}.`}
      footer={
        <>
          Ainda não tem conta?
          <AuthLink href="/criar-conta">Criar conta</AuthLink>
        </>
      }
    >
      <SignInForm canResetPassword={isEmailConfigured()} />
    </AuthCard>
  );
}
