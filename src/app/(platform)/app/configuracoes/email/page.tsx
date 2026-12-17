import type { Metadata } from 'next';

import { EmailForm } from '@/components/settings/email-form';
import { EmailPreviews } from '@/components/settings/email-previews';
import { SendTestEmailButton } from '@/components/settings/send-test-email-button';
import { StatusPill } from '@/components/settings/services-list';
import { SettingsCard } from '@/components/settings/settings-card';
import { StorageNotice } from '@/components/settings/storage-notice';
import { env, isAccountConfirmationOn, isEmailConfigured } from '@/lib/env';
import { requirePermission } from '@/server/auth';
import { buildEmailPreviews } from '@/server/email-previews';
import { getProject } from '@/server/queries/project';

export const metadata: Metadata = { title: 'E-mail' };

export default async function EmailSettingsPage() {
  await requirePermission('settings.manage');
  const project = await getProject();
  const previews = await buildEmailPreviews(project);
  const canSend = isEmailConfigured();

  const status = [
    {
      label: 'Envio pelo Resend',
      ok: canSend,
      text: canSend
        ? 'O sistema consegue enviar e-mails.'
        : 'Nenhum e-mail é enviado até você conectar o Resend, em Serviços.',
    },
    {
      label: 'Remetente',
      ok: Boolean(env.EMAIL_FROM),
      text: env.EMAIL_FROM
        ? `Os e-mails saem de ${env.EMAIL_FROM}.`
        : 'Sem um domínio verificado no Resend, os e-mails só chegam ao seu próprio endereço.',
    },
    {
      label: 'Confirmação de conta',
      ok: isAccountConfirmationOn(),
      text: isAccountConfirmationOn()
        ? 'Cada conta nova confirma o e-mail antes de entrar.'
        : 'A conta nova entra direto. A confirmação liga sozinha quando o remetente estiver definido.',
    },
  ];

  return (
    <>
      <StorageNotice />
      <SettingsCard
        title="Situação do envio"
        description="O que já funciona. A chave e o remetente ficam no arquivo de chaves, não nesta tela."
        footer={
          canSend ? (
            <>
              <span>Envia uma mensagem para o seu e-mail.</span>
              <SendTestEmailButton />
            </>
          ) : undefined
        }
      >
        <ul className="grid gap-3">
          {status.map(({ label, ok, text }) => (
            <li key={label} className="grid gap-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium">{label}</p>
                <StatusPill ok={ok} okText="Pronto" />
              </div>
              <p className="text-muted-foreground text-sm text-pretty">{text}</p>
            </li>
          ))}
        </ul>
      </SettingsCard>
      <EmailForm initial={project.email} projectName={project.name} />
      <SettingsCard
        stacked
        title="E-mails do sistema"
        description="Mude o assunto e o texto de cada mensagem e veja ao lado como ela chega, com o nome, a cor e a assinatura salvos."
      >
        <EmailPreviews previews={previews} />
      </SettingsCard>
    </>
  );
}
