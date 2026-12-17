'use client';

import { FormError, FormNotice } from '@/components/form-feedback';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useActionForm } from '@/hooks/use-action-form';
import { forgotPasswordSchema } from '@/lib/auth';
import { requestPasswordReset } from '@/server/actions/auth';

export const ForgotPasswordForm = () => {
  const { fieldErrors, formError, notice, isPending, handleSubmit } =
    useActionForm({ schema: forgotPasswordSchema, action: requestPasswordReset });

  if (notice) {
    return <FormNotice title="Confira seu e-mail" message={notice} />;
  }

  return (
    <form method="post" onSubmit={handleSubmit} className="grid gap-6" noValidate>
      <FormError message={formError} />
      <Field data-invalid={Boolean(fieldErrors.email)}>
        <FieldLabel htmlFor="forgot-email">E-mail</FieldLabel>
        <Input
          id="forgot-email"
          name="email"
          type="email"
          autoComplete="email"
          autoFocus
          aria-invalid={Boolean(fieldErrors.email)}
          placeholder="voce@exemplo.com"
        />
        {fieldErrors.email && <FieldError>{fieldErrors.email}</FieldError>}
      </Field>
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'Enviando…' : 'Enviar link'}
      </Button>
    </form>
  );
};
