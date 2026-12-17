'use client';

import { FormError } from '@/components/form-feedback';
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
import { acceptInviteSchema, passwordMinLength } from '@/lib/auth';
import { acceptInvite } from '@/server/actions/auth';

interface AcceptInviteFormProps {
  /** Código que veio no link do convite. */
  token: string;
}

export const AcceptInviteForm = ({ token }: AcceptInviteFormProps) => {
  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: acceptInviteSchema,
    action: acceptInvite,
    extraValues: { token },
  });

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      className="grid gap-6"
      noValidate
    >
      <FormError message={formError || fieldErrors.token || ''} />
      <FieldGroup className="gap-5">
        <Field data-invalid={Boolean(fieldErrors.name)}>
          <FieldLabel htmlFor="invite-accept-name">Nome</FieldLabel>
          <Input
            id="invite-accept-name"
            name="name"
            autoComplete="name"
            autoFocus
            aria-invalid={Boolean(fieldErrors.name)}
            placeholder="Como você quer ser chamado"
          />
          {fieldErrors.name && <FieldError>{fieldErrors.name}</FieldError>}
        </Field>
        <Field data-invalid={Boolean(fieldErrors.password)}>
          <FieldLabel htmlFor="invite-accept-password">Senha</FieldLabel>
          <PasswordInput
            id="invite-accept-password"
            name="password"
            autoComplete="new-password"
            aria-invalid={Boolean(fieldErrors.password)}
            aria-describedby="invite-accept-password-hint"
          />
          {fieldErrors.password ? (
            <FieldError>{fieldErrors.password}</FieldError>
          ) : (
            <FieldDescription id="invite-accept-password-hint">
              Pelo menos {passwordMinLength} caracteres.
            </FieldDescription>
          )}
        </Field>
      </FieldGroup>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'Entrando…' : 'Criar senha e entrar'}
      </Button>
    </form>
  );
};
