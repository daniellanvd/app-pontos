'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import { FormError } from '@/components/form-feedback';
import { SettingsCard } from '@/components/settings/settings-card';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field';
import { OptionCard, OptionGroup } from '@/components/ui/option-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useActionForm } from '@/hooks/use-action-form';
import { adminRoleId, type Role } from '@/lib/access';
import {
  projectAccessSchema,
  type ProjectAccess,
  type SignUpMode,
} from '@/lib/project';
import { saveProjectAccess } from '@/server/actions/project';

const signUpOptions: { value: SignUpMode; label: string; hint: string }[] = [
  {
    value: 'open',
    label: 'Qualquer pessoa',
    hint: 'Quem abrir a tela de criar conta consegue entrar.',
  },
  {
    value: 'invite',
    label: 'Só por convite',
    hint: 'A tela de criar conta fica fechada. Você convida cada pessoa.',
  },
];

interface SignUpAccessFormProps {
  initial: ProjectAccess;
  roles: Role[];
}

export const SignUpAccessForm = ({ initial, roles }: SignUpAccessFormProps) => {
  const [access, setAccess] = useState(initial);
  const { formError, isPending, handleSubmit } = useActionForm({
    schema: projectAccessSchema,
    action: saveProjectAccess,
    extraValues: access,
    onSuccess: toast.success,
  });
  const startingRoles = roles.filter((role) => role.id !== adminRoleId);

  return (
    <form method="post" onSubmit={handleSubmit} noValidate>
      <SettingsCard
        title="Quem pode criar conta"
        description="A primeira conta do projeto sempre entra como administradora. Esta regra vale para as seguintes."
        footer={
          <>
            <span>Convites funcionam nas duas opções.</span>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Salvando…' : 'Salvar'}
            </Button>
          </>
        }
      >
        <FormError message={formError} />
        <FieldSet>
          <FieldLegend variant="label">Cadastro</FieldLegend>
          <OptionGroup
            value={access.signUp}
            onValueChange={(signUp) => {
              setAccess({ ...access, signUp: signUp as SignUpMode });
            }}
            className="sm:grid-cols-2"
          >
            {signUpOptions.map(({ value, label, hint }) => (
              <OptionCard key={value} value={value}>
                <span className="font-medium">{label}</span>
                <span className="text-muted-foreground text-pretty">
                  {hint}
                </span>
              </OptionCard>
            ))}
          </OptionGroup>
        </FieldSet>
        {access.signUp === 'open' && (
          <Field>
            <FieldLabel htmlFor="default-role">
              Papel de quem cria a própria conta
            </FieldLabel>
            <Select
              value={access.defaultRole}
              onValueChange={(defaultRole) => {
                setAccess({ ...access, defaultRole });
              }}
            >
              <SelectTrigger id="default-role" className="w-full sm:w-72">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {startingRoles.map((role) => (
                  <SelectItem key={role.id} value={role.id}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FieldDescription>
              Você pode trocar o papel de cada pessoa depois, em Usuários.
            </FieldDescription>
          </Field>
        )}
      </SettingsCard>
    </form>
  );
};
