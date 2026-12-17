'use client';

import { useState, useTransition, type FormEvent } from 'react';
import type { z } from 'zod';

import type { ActionResult } from '@/lib/result';

interface ActionFormOptions<Schema extends z.ZodType> {
  schema: Schema;
  action: (input: unknown) => Promise<ActionResult>;
  /** Valores que não vêm de um campo, como o código de um link ou uma escolha guardada em estado. */
  extraValues?: Record<string, unknown>;
  /** Chamado com a mensagem da ação quando ela dá certo. */
  onSuccess?: (message: string) => void;
  /** Chamado quando a ação devolve um endereço para copiar, como um convite. */
  onLink?: (link: string) => void;
}

/**
 * Estado comum de um formulário que chama uma ação do servidor: valida no
 * navegador, chama a ação e guarda o erro de cada campo, o erro geral e o
 * aviso de sucesso.
 */
export const useActionForm = <Schema extends z.ZodType>({
  schema,
  action,
  extraValues,
  onSuccess,
  onLink,
}: ActionFormOptions<Schema>) => {
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState('');
  const [notice, setNotice] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = {
      ...Object.fromEntries(new FormData(event.currentTarget)),
      ...extraValues,
    };
    const parsed = schema.safeParse(values);
    setFormError('');
    if (!parsed.success) {
      const firstByField = parsed.error.issues
        .toReversed()
        .map((issue) => [String(issue.path[0]), issue.message]);
      setFieldErrors(Object.fromEntries(firstByField));
      return;
    }
    setFieldErrors({});
    startTransition(async () => {
      // Quando a ação leva para a área logada, a página muda e não há resultado.
      const result: ActionResult | undefined = await action(parsed.data);
      if (!result) {
        return;
      }
      if (result.ok) {
        setNotice(result.message);
        onSuccess?.(result.message);
        if (result.link) {
          onLink?.(result.link);
        }
        return;
      }
      setFormError(result.error);
    });
  };

  return { fieldErrors, formError, notice, isPending, handleSubmit };
};
