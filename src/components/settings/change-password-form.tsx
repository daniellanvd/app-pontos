'use client';

import { useRef } from 'react';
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
import { PasswordInput } from '@/components/ui/password-input';
import { useActionForm } from '@/hooks/use-action-form';
import { changePasswordSchema, passwordMinLength } from '@/lib/auth';
import { changePassword } from '@/server/actions/account';

export const ChangePasswordForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: changePasswordSchema,
    action: changePassword,
    onSuccess: (message) => {
      toast.success(message);
      formRef.current?.reset();
    },
  });

  return (
    <form ref={formRef} method="post" onSubmit={handleSubmit} noValidate>
      <SettingsCard
        title="Senha"
        description="Para trocar, confirme a senha atual e escolha a nova."
        footer={
          <>
            <span>Você continua conectado neste navegador.</span>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Trocando…' : 'Trocar senha'}
            </Button>
          </>
        }
      >
        <FormError message={formError} />
        <FieldGroup className="gap-5">
          <Field data-invalid={Boolean(fieldErrors.currentPassword)}>
            <FieldLabel htmlFor="current-password">Senha atual</FieldLabel>
            <PasswordInput
              id="current-password"
              name="currentPassword"
              autoComplete="current-password"
              aria-invalid={Boolean(fieldErrors.currentPassword)}
            />
            {fieldErrors.currentPassword && (
              <FieldError>{fieldErrors.currentPassword}</FieldError>
            )}
          </Field>
          <Field data-invalid={Boolean(fieldErrors.password)}>
            <FieldLabel htmlFor="new-password">Senha nova</FieldLabel>
            <PasswordInput
              id="new-password"
              name="password"
              autoComplete="new-password"
              aria-invalid={Boolean(fieldErrors.password)}
            />
            {fieldErrors.password ? (
              <FieldError>{fieldErrors.password}</FieldError>
            ) : (
              <FieldDescription>
                Pelo menos {passwordMinLength} caracteres.
              </FieldDescription>
            )}
          </Field>
        </FieldGroup>
      </SettingsCard>
    </form>
  );
};
