'use client';

import { AuthLink } from '@/components/auth/auth-link';
import { FormError, FormNotice } from '@/components/form-feedback';
import { Button } from '@/components/ui/button';
import { useActionForm } from '@/hooks/use-action-form';
import { confirmEmailChangeSchema } from '@/lib/auth';
import { confirmEmailChange } from '@/server/actions/account-email';

interface ConfirmEmailFormProps {
  /** Código que veio no link do e-mail. */
  token: string;
}

export const ConfirmEmailForm = ({ token }: ConfirmEmailFormProps) => {
  const { fieldErrors, formError, notice, isPending, handleSubmit } =
    useActionForm({
      schema: confirmEmailChangeSchema,
      action: confirmEmailChange,
      extraValues: { token },
    });

  if (notice) {
    return (
      <div className="grid gap-6">
        <FormNotice title="Tudo certo" message={notice} />
        <p className="text-center text-sm">
          <AuthLink href="/app/configuracoes/conta">Ir para a conta</AuthLink>
        </p>
      </div>
    );
  }

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      className="grid gap-6"
      noValidate
    >
      <FormError message={formError || fieldErrors.token || ''} />
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'Confirmando…' : 'Confirmar e-mail novo'}
      </Button>
    </form>
  );
};
