'use client';

import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

interface InviteLinkProps {
  link: string;
  /** Por que o link apareceu: o e-mail não está conectado ou o envio falhou. */
  reason: string;
}

/** Link do convite para a pessoa copiar e enviar por onde preferir. */
export const InviteLink = ({ link, reason }: InviteLinkProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      toast.success('Link copiado.');
    } catch {
      toast.error('Não foi possível copiar. Selecione o link e copie.');
    }
  };

  return (
    <Field>
      <FieldLabel htmlFor="invite-link">Link do convite</FieldLabel>
      <div className="flex gap-2">
        <Input
          id="invite-link"
          value={link}
          readOnly
          className="min-w-0 font-mono text-xs"
          onFocus={(event) => {
            event.currentTarget.select();
          }}
        />
        <Button type="button" variant="outline" onClick={handleCopy}>
          {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
          {copied ? 'Copiado' : 'Copiar'}
        </Button>
      </div>
      <FieldDescription>
        {reason} Só pode ser usado uma vez e vale por pouco tempo. Quem abrir o
        link cria a senha e entra, então envie só para a pessoa convidada.
      </FieldDescription>
    </Field>
  );
};
