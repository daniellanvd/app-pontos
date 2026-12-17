'use client';

import { useRef } from 'react';
import { toast } from 'sonner';

import { FormError } from '@/components/form-feedback';
import { SettingsCard } from '@/components/settings/settings-card';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';
import { useActionForm } from '@/hooks/use-action-form';
import { changeEmailSchema } from '@/lib/auth';
import { requestEmailChange } from '@/server/actions/account-email';

interface AccountEmailFormProps {
  /** E-mail em uso hoje. */
  email: string;
  /** A troca passa por um link enviado ao e-mail novo. */
  needsConfirmation: boolean;
}

export const AccountEmailForm = ({
  email,
  needsConfirmation,
}: AccountEmailFormProps) => {
  const formRef = useRef<HTMLFormElement>(null);
  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: changeEmailSchema,
    action: requestEmailChange,
    onSuccess: (message) => {
      toast.success(message);
      formRef.current?.reset();
    },
  });

  return (
    <form ref={formRef} method="post" onSubmit={handleSubmit} noValidate>
      <SettingsCard
        title="E-mail"
        description={
          <>
            Você entra com{' '}
            <span className="text-foreground font-medium break-all">
              {email}
            </span>
            . Para trocar, informe o e-mail novo e confirme a senha.
          </>
        }
        footer={
          <>
            <span>
              {needsConfirmation
                ? 'A troca só vale depois que você abrir o link enviado ao e-mail novo.'
                : 'A troca vale na hora.'}
            </span>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Trocando…' : 'Trocar e-mail'}
            </Button>
          </>
        }
      >
        <FormError message={formError} />
        <FieldGroup className="gap-5">
          <Field data-invalid={Boolean(fieldErrors.email)}>
            <FieldLabel htmlFor="new-email">E-mail novo</FieldLabel>
            <Input
              id="new-email"
              name="email"
              type="email"
              autoComplete="email"
              aria-invalid={Boolean(fieldErrors.email)}
            />
            {fieldErrors.email && <FieldError>{fieldErrors.email}</FieldError>}
          </Field>
          <Field data-invalid={Boolean(fieldErrors.currentPassword)}>
            <FieldLabel htmlFor="email-current-password">
              Senha atual
            </FieldLabel>
            <PasswordInput
              id="email-current-password"
              name="currentPassword"
              autoComplete="current-password"
              aria-invalid={Boolean(fieldErrors.currentPassword)}
            />
            {fieldErrors.currentPassword && (
              <FieldError>{fieldErrors.currentPassword}</FieldError>
            )}
          </Field>
        </FieldGroup>
      </SettingsCard>
    </form>
  );
};
