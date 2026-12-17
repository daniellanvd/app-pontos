import type { Metadata } from 'next';
import { redirect } from 'next/navigation';

import { AuthCard } from '@/components/auth/auth-card';
import { AuthLink } from '@/components/auth/auth-link';
import { SignUpForm } from '@/components/auth/sign-up-form';
import { platformHome } from '@/config/navigation';
import { currentUserId } from '@/server/auth';
import { hasAnyAccount } from '@/server/queries/members';
import { getProject } from '@/server/queries/project';

export const metadata: Metadata = { title: 'Criar conta' };

export default async function SignUpPage() {
  if (await currentUserId()) {
    redirect(platformHome);
  }
  const { name, access } = await getProject();

  if (access.signUp === 'invite' && (await hasAnyAccount())) {
    return (
      <AuthCard
        title="Cadastro por convite"
        description={`Novas contas em ${name} são criadas por convite. Peça o seu a quem administra.`}
        footer={
          <>
            Já tem conta?
            <AuthLink href="/entrar">Entrar</AuthLink>
          </>
        }
      >
        <p className="text-muted-foreground text-center text-sm text-pretty">
          Recebeu um convite? Abra o link que veio no e-mail.
        </p>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Criar conta"
      description={`Leva um minuto para começar a usar ${name}.`}
      footer={
        <>
          Já tem conta?
          <AuthLink href="/entrar">Entrar</AuthLink>
        </>
      }
    >
      <SignUpForm />
    </AuthCard>
  );
}
