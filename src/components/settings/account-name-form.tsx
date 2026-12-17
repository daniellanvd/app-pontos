'use client';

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
import { useActionForm } from '@/hooks/use-action-form';
import { accountNameSchema } from '@/lib/auth';
import { updateAccountName } from '@/server/actions/account';

export const AccountNameForm = ({ name }: { name: string }) => {
  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: accountNameSchema,
    action: updateAccountName,
    onSuccess: toast.success,
  });

  return (
    <form method="post" onSubmit={handleSubmit} noValidate>
      <SettingsCard
        title="Seus dados"
        description="Como você aparece no menu e nos e-mails que recebe."
        footer={
          <>
            <span>Só você vê e altera estes dados.</span>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Salvando…' : 'Salvar'}
            </Button>
          </>
        }
      >
        <FormError message={formError} />
        <FieldGroup className="gap-5">
          <Field data-invalid={Boolean(fieldErrors.name)}>
            <FieldLabel htmlFor="account-name">Nome</FieldLabel>
            <Input
              id="account-name"
              name="name"
              defaultValue={name}
              autoComplete="name"
              aria-invalid={Boolean(fieldErrors.name)}
            />
            {fieldErrors.name && <FieldError>{fieldErrors.name}</FieldError>}
          </Field>
        </FieldGroup>
      </SettingsCard>
    </form>
  );
};
