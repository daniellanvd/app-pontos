'use client';

import { FormError } from '@/components/form-feedback';
import { Button } from '@/components/ui/button';
import { useActionForm } from '@/hooks/use-action-form';
import { confirmAccountSchema } from '@/lib/auth';
import { confirmAccount } from '@/server/actions/auth';

interface ConfirmAccountFormProps {
  /** Código que veio no link do e-mail. */
  token: string;
}

export const ConfirmAccountForm = ({ token }: ConfirmAccountFormProps) => {
  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: confirmAccountSchema,
    action: confirmAccount,
    extraValues: { token },
  });

  return (
    <form method="post" onSubmit={handleSubmit} className="grid gap-6" noValidate>
      <FormError message={formError || fieldErrors.token || ''} />
      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? 'Confirmando…' : 'Confirmar e entrar'}
      </Button>
    </form>
  );
};
