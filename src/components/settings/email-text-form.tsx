'use client';

import { useTransition } from 'react';
import { RotateCcw } from 'lucide-react';
import { toast } from 'sonner';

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
import { Textarea } from '@/components/ui/textarea';
import { useActionForm } from '@/hooks/use-action-form';
import { emailTextLimits, saveEmailTextSchema } from '@/lib/email-texts';
import { resetEmailText, saveEmailText } from '@/server/actions/email-texts';
import type { EmailPreview } from '@/server/email-previews';

type Editable = NonNullable<EmailPreview['editable']>;

/** Campos de assunto, título, texto e botão de um e-mail do sistema. */
export const EmailTextForm = ({ editable }: { editable: Editable }) => {
  const { id, text, variables, isOriginal } = editable;
  const [isResetting, startReset] = useTransition();
  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: saveEmailTextSchema,
    action: saveEmailText,
    extraValues: { id },
    onSuccess: toast.success,
  });

  const handleReset = () => {
    startReset(async () => {
      const result = await resetEmailText({ id });
      if (result.ok) {
        toast.success(result.message);
        return;
      }
      toast.error(result.error);
    });
  };

  const field = (name: keyof typeof emailTextLimits) => `email-${id}-${name}`;

  return (
    <form
      method="post"
      onSubmit={handleSubmit}
      className="grid gap-5"
      noValidate
    >
      <FormError message={formError} />
      <FieldGroup className="gap-5">
        <Field data-invalid={Boolean(fieldErrors.subject)}>
          <FieldLabel htmlFor={field('subject')}>Assunto</FieldLabel>
          <Input
            id={field('subject')}
            name="subject"
            defaultValue={text.subject}
            maxLength={emailTextLimits.subject}
            aria-invalid={Boolean(fieldErrors.subject)}
          />
          {fieldErrors.subject && (
            <FieldError>{fieldErrors.subject}</FieldError>
          )}
        </Field>
        <Field data-invalid={Boolean(fieldErrors.title)}>
          <FieldLabel htmlFor={field('title')}>Título</FieldLabel>
          <Input
            id={field('title')}
            name="title"
            defaultValue={text.title}
            maxLength={emailTextLimits.title}
            aria-invalid={Boolean(fieldErrors.title)}
          />
          {fieldErrors.title && <FieldError>{fieldErrors.title}</FieldError>}
        </Field>
        <Field data-invalid={Boolean(fieldErrors.body)}>
          <FieldLabel htmlFor={field('body')}>Texto</FieldLabel>
          <Textarea
            id={field('body')}
            name="body"
            defaultValue={text.body}
            maxLength={emailTextLimits.body}
            rows={5}
            aria-invalid={Boolean(fieldErrors.body)}
          />
          {fieldErrors.body ? (
            <FieldError>{fieldErrors.body}</FieldError>
          ) : (
            <FieldDescription>
              O sistema troca na hora do envio:{' '}
              {variables.map((name) => `{${name}}`).join(', ')}.
            </FieldDescription>
          )}
        </Field>
        <Field data-invalid={Boolean(fieldErrors.button)}>
          <FieldLabel htmlFor={field('button')}>Texto do botão</FieldLabel>
          <Input
            id={field('button')}
            name="button"
            defaultValue={text.button}
            maxLength={emailTextLimits.button}
            aria-invalid={Boolean(fieldErrors.button)}
          />
          {fieldErrors.button && <FieldError>{fieldErrors.button}</FieldError>}
        </Field>
      </FieldGroup>
      <div className="flex flex-wrap items-center justify-end gap-2">
        {!isOriginal && (
          <Button
            type="button"
            variant="ghost"
            disabled={isResetting || isPending}
            onClick={handleReset}
          >
            <RotateCcw aria-hidden />
            {isResetting ? 'Voltando…' : 'Voltar ao texto original'}
          </Button>
        )}
        <Button type="submit" disabled={isPending || isResetting}>
          {isPending ? 'Salvando…' : 'Salvar texto'}
        </Button>
      </div>
    </form>
  );
};
