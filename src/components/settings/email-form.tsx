'use client';

import { toast } from 'sonner';

import { FormError } from '@/components/form-feedback';
import { SettingsCard } from '@/components/settings/settings-card';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useActionForm } from '@/hooks/use-action-form';
import {
  emailSignatureMaxLength,
  projectEmailSchema,
  projectNameMaxLength,
  type ProjectEmail,
} from '@/lib/project';
import { saveProjectEmail } from '@/server/actions/project';

interface EmailFormProps {
  initial: ProjectEmail;
  /** Nome do projeto, usado quando o nome do remetente fica em branco. */
  projectName: string;
}

export const EmailForm = ({ initial, projectName }: EmailFormProps) => {
  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: projectEmailSchema,
    action: saveProjectEmail,
    onSuccess: toast.success,
  });

  return (
    <form method="post" onSubmit={handleSubmit} noValidate>
      <SettingsCard
        title="Como os e-mails chegam"
        description="Vale para todos os e-mails que o sistema envia: confirmação de conta, senha nova e os que você criar."
        footer={
          <>
            <span>A prévia abaixo mostra o resultado depois de salvar.</span>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Salvando…' : 'Salvar'}
            </Button>
          </>
        }
      >
        <FormError message={formError} />
        <FieldGroup className="gap-5">
          <Field data-invalid={Boolean(fieldErrors.senderName)}>
            <FieldLabel htmlFor="email-sender">Nome do remetente</FieldLabel>
            <Input
              id="email-sender"
              name="senderName"
              defaultValue={initial.senderName}
              placeholder={projectName}
              maxLength={projectNameMaxLength}
              aria-invalid={Boolean(fieldErrors.senderName)}
            />
            {fieldErrors.senderName ? (
              <FieldError>{fieldErrors.senderName}</FieldError>
            ) : (
              <FieldDescription>
                É quem aparece como remetente na caixa de entrada. Em branco,
                usa o nome do projeto.
              </FieldDescription>
            )}
          </Field>
          <Field data-invalid={Boolean(fieldErrors.replyTo)}>
            <FieldLabel htmlFor="email-reply-to">Responder para</FieldLabel>
            <Input
              id="email-reply-to"
              name="replyTo"
              type="email"
              defaultValue={initial.replyTo}
              placeholder="atendimento@seudominio.com"
              aria-invalid={Boolean(fieldErrors.replyTo)}
            />
            {fieldErrors.replyTo ? (
              <FieldError>{fieldErrors.replyTo}</FieldError>
            ) : (
              <FieldDescription>
                Para onde vai a resposta de quem recebe. Em branco, usa o
                e-mail de contato do projeto.
              </FieldDescription>
            )}
          </Field>
          <Field data-invalid={Boolean(fieldErrors.signature)}>
            <FieldLabel htmlFor="email-signature">Assinatura</FieldLabel>
            <Textarea
              id="email-signature"
              name="signature"
              defaultValue={initial.signature}
              maxLength={emailSignatureMaxLength}
              rows={2}
              placeholder={`Um abraço,\nEquipe ${projectName}`}
              aria-invalid={Boolean(fieldErrors.signature)}
            />
            {fieldErrors.signature ? (
              <FieldError>{fieldErrors.signature}</FieldError>
            ) : (
              <FieldDescription>
                Opcional. Entra no fim de cada mensagem.
              </FieldDescription>
            )}
          </Field>
        </FieldGroup>
      </SettingsCard>
    </form>
  );
};
