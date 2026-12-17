'use client';

import { AuthLink } from '@/components/auth/auth-link';
import { FormError } from '@/components/form-feedback';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';
import { useActionForm } from '@/hooks/use-action-form';
import { signInSchema } from '@/lib/auth';
import { signIn } from '@/server/actions/auth';

interface SignInFormProps {
  /** Mostra o link de senha nova. Depende do e-mail estar conectado. */
  canResetPassword: boolean;
}

export const SignInForm = ({ canResetPassword }: SignInFormProps) => {
  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: signInSchema,
    action: signIn,
  });

  return (
    <form method="post" onSubmit={handleSubmit} className="grid gap-6" noValidate>
      <FormError message={formError} />
      <FieldGroup className="gap-5">
        <Field data-invalid={Boolean(fieldErrors.email)}>
          <FieldLabel htmlFor="sign-in-email">E-mail</FieldLabel>
          <Input
            id="sign-in-email"
            name="email"
            type="email"
            autoComplete="email"
            autoFocus
            aria-invalid={Boolean(fieldErrors.email)}
            placeholder="voce@exemplo.com"
          />
          {fieldErrors.email && <FieldError>{fieldErrors.email}</FieldError>}
        </Field>
        <Field data-invalid={Boolean(fieldErrors.password)}>
          <div className="flex items-center justify-between gap-2">
            <FieldLabel htmlFor="sign-in-password">Senha</FieldLabel>
            {canResetPassword && (
              <span className="text-sm">
                <AuthLink href="/esqueci-a-senha">Esqueci a senha</AuthLink>
              </span>
            )}
          </div>
          <PasswordInput
            id="sign-in-password"
            name="password"
            autoComplete="current-password"
            aria-invalid={Boolean(fieldErrors.password)}
          />
          {fieldErrors.password && (
            <FieldError>{fieldErrors.password}</FieldError>
          )}
        </Field>
      </FieldGroup>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'Entrando…' : 'Entrar'}
      </Button>
    </form>
  );
};
