'use client';

import { FormError, FormNotice } from '@/components/form-feedback';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { PasswordInput } from '@/components/ui/password-input';
import { useActionForm } from '@/hooks/use-action-form';
import { passwordMinLength, signUpSchema } from '@/lib/auth';
import { signUp } from '@/server/actions/auth';

export const SignUpForm = () => {
  const { fieldErrors, formError, notice, isPending, handleSubmit } =
    useActionForm({ schema: signUpSchema, action: signUp });

  if (notice) {
    return <FormNotice title="Confira seu e-mail" message={notice} />;
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="grid gap-6" noValidate>
      <FormError message={formError} />
      <FieldGroup className="gap-5">
        <Field data-invalid={Boolean(fieldErrors.name)}>
          <FieldLabel htmlFor="sign-up-name">Nome</FieldLabel>
          <Input
            id="sign-up-name"
            name="name"
            autoComplete="name"
            autoFocus
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder="Como você quer ser chamado"
          />
          {fieldErrors.name && <FieldError>{fieldErrors.name}</FieldError>}
        </Field>
        <Field data-invalid={Boolean(fieldErrors.email)}>
          <FieldLabel htmlFor="sign-up-email">E-mail</FieldLabel>
          <Input
            id="sign-up-email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            placeholder="voce@exemplo.com"
          />
          {fieldErrors.email && <FieldError>{fieldErrors.email}</FieldError>}
        </Field>
        <Field data-invalid={Boolean(fieldErrors.password)}>
          <FieldLabel htmlFor="sign-up-password">Senha</FieldLabel>
          <PasswordInput
            id="sign-up-password"
            name="password"
            autoComplete="new-password"
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby="sign-up-password-hint"
          />
          {fieldErrors.password ? (
            <FieldError>{fieldErrors.password}</FieldError>
          ) : (
            <FieldDescription id="sign-up-password-hint">
              Pelo menos {passwordMinLength} caracteres.
            </FieldDescription>
          )}
        </Field>
      </FieldGroup>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'Criando conta…' : 'Criar conta'}
      </Button>
    </form>
  );
};
