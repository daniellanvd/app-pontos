'use client';

import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { HexColorPicker } from 'react-colorful';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

const isFullColor = (value: string) => /^#[0-9a-f]{6}$/i.test(value);

const toCode = (text: string) =>
  `#${text.replace(/[^0-9a-f]/gi, '').slice(0, 6)}`;

interface ColorPickerProps {
  id?: string;
  /** Cor em hexadecimal de seis dígitos, como a que sai de `onValueChange`. */
  value: string;
  onValueChange: (value: string) => void;
  /** Nome do campo para leitores de tela, lido antes da cor atual. */
  label?: string;
  'aria-invalid'?: boolean;
  className?: string;
}

/**
 * Escolha de uma cor qualquer: o botão mostra a cor atual e abre a área de
 * seleção, com o código hexadecimal embaixo para quem já tem o da marca.
 */
export const ColorPicker = ({
  id,
  value,
  onValueChange,
  label = 'Escolher cor',
  className,
  ...props
}: ColorPickerProps) => {
  const codeId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const color = value.toLowerCase();

  const handleCodeChange = (text: string) => {
    const code = toCode(text);
    setDraft(code);
    if (isFullColor(code)) {
      onValueChange(code.toLowerCase());
    }
  };

  return (
    <Popover
      onOpenChange={() => {
        setDraft(null);
      }}
    >
      <PopoverTrigger asChild>
        <Button
          id={id}
          type="button"
          variant="outline"
          aria-label={`${label}. Cor atual: ${color}`}
          className={cn(
            'justify-start gap-2.5 px-2.5 font-mono font-normal tabular-nums',
            className,
          )}
          {...props}
        >
          <span
            aria-hidden
            className="size-5 shrink-0 rounded-full border border-black/10"
            style={{ backgroundColor: color }}
          />
          {color}
          <ChevronDown aria-hidden className="text-muted-foreground ml-auto" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" className="grid w-62 gap-3 p-3">
        <HexColorPicker
          className="color-picker-area"
          color={color}
          onChange={onValueChange}
        />
        <div className="flex items-center gap-2.5">
          <Label htmlFor={codeId} className="text-muted-foreground text-xs">
            Código
          </Label>
          <Input
            id={codeId}
            value={draft ?? color}
            maxLength={7}
            spellCheck={false}
            autoComplete="off"
            className="h-8 font-mono tabular-nums"
            onChange={(event) => {
              handleCodeChange(event.target.value);
            }}
            onBlur={() => {
              setDraft(null);
            }}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
};
