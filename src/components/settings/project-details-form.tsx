'use client';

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
import { Input } from '@/components/ui/input';
import { useActionForm } from '@/hooks/use-action-form';
import {
  projectDetailsSchema,
  projectNameMaxLength,
  projectTaglineMaxLength,
  type ProjectDetails,
} from '@/lib/project';
import { saveProjectDetails } from '@/server/actions/project';

export const ProjectDetailsForm = ({ initial }: { initial: ProjectDetails }) => {
  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: projectDetailsSchema,
    action: saveProjectDetails,
    onSuccess: toast.success,
  });

  return (
    <form method="post" onSubmit={handleSubmit} noValidate>
      <SettingsCard
        title="Dados do projeto"
        description="Aparecem no menu, na página inicial, na aba do navegador, nas telas de login e nos e-mails."
        footer={
          <>
            <span>Vale para todas as pessoas que usam o sistema.</span>
            <Button type="submit" disabled={isPending}>
              {isPending ? 'Salvando…' : 'Salvar'}
            </Button>
          </>
        }
      >
        <FormError message={formError} />
        <FieldGroup className="gap-5">
          <Field data-invalid={Boolean(fieldErrors.name)}>
            <FieldLabel htmlFor="project-name">Nome</FieldLabel>
            <Input
              id="project-name"
              name="name"
              defaultValue={initial.name}
              maxLength={projectNameMaxLength}
              aria-invalid={Boolean(fieldErrors.name)}
            />
            {fieldErrors.name && <FieldError>{fieldErrors.name}</FieldError>}
          </Field>
          <Field data-invalid={Boolean(fieldErrors.tagline)}>
            <FieldLabel htmlFor="project-tagline">Frase</FieldLabel>
            <Input
              id="project-tagline"
              name="tagline"
              defaultValue={initial.tagline}
              maxLength={projectTaglineMaxLength}
              aria-invalid={Boolean(fieldErrors.tagline)}
            />
            {fieldErrors.tagline ? (
              <FieldError>{fieldErrors.tagline}</FieldError>
            ) : (
              <FieldDescription>
                Uma linha que diz o que o projeto faz. Aparece no rodapé e
                quando o link é compartilhado.
              </FieldDescription>
            )}
          </Field>
          <Field data-invalid={Boolean(fieldErrors.contactEmail)}>
            <FieldLabel htmlFor="project-contact">E-mail de contato</FieldLabel>
            <Input
              id="project-contact"
              name="contactEmail"
              type="email"
              defaultValue={initial.contactEmail}
              placeholder="contato@seudominio.com"
              aria-invalid={Boolean(fieldErrors.contactEmail)}
            />
            {fieldErrors.contactEmail ? (
              <FieldError>{fieldErrors.contactEmail}</FieldError>
            ) : (
              <FieldDescription>
                Opcional. Fica visível na página inicial para quem quiser falar
                com você.
              </FieldDescription>
            )}
          </Field>
        </FieldGroup>
      </SettingsCard>
    </form>
  );
};
