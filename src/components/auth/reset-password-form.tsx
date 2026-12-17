'use client';

import { FormError } from '@/components/form-feedback';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from '@/components/ui/field';
import { PasswordInput } from '@/components/ui/password-input';
import { useActionForm } from '@/hooks/use-action-form';
import { passwordMinLength, resetPasswordSchema } from '@/lib/auth';
import { resetPassword } from '@/server/actions/auth';

interface ResetPasswordFormProps {
  /** Código que veio no link do e-mail. */
  token: string;
}

export const ResetPasswordForm = ({ token }: ResetPasswordFormProps) => {
  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: resetPasswordSchema,
    action: resetPassword,
    extraValues: { token },
  });

  return (
    <form method="post" onSubmit={handleSubmit} className="grid gap-6" noValidate>
      <FormError message={formError || fieldErrors.token || ''} />
      <Field data-invalid={Boolean(fieldErrors.password)}>
        <FieldLabel htmlFor="reset-password">Senha nova</FieldLabel>
        <PasswordInput
          id="reset-password"
          name="password"
          autoComplete="new-password"
          autoFocus
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby="reset-password-hint"
        />
        {fieldErrors.password ? (
          <FieldError>{fieldErrors.password}</FieldError>
        ) : (
          <FieldDescription id="reset-password-hint">
            Pelo menos {passwordMinLength} caracteres.
          </FieldDescription>
        )}
      </Field>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'Salvando…' : 'Salvar e entrar'}
      </Button>
    </form>
  );
};
