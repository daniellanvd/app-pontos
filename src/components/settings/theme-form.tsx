'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import { FormError } from '@/components/form-feedback';
import { SettingsCard } from '@/components/settings/settings-card';
import {
  colorOptions,
  fontOptions,
  modeOptions,
  styleOptions,
} from '@/components/settings/theme-options';
import { useThemePreview } from '@/components/settings/use-theme-preview';
import { Button } from '@/components/ui/button';
import { ColorPicker } from '@/components/ui/color-picker';
import {
  FieldDescription,
  FieldError,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field';
import {
  OptionCard,
  OptionGroup,
  OptionSwatch,
} from '@/components/ui/option-group';
import { useActionForm } from '@/hooks/use-action-form';
import { projectThemeSchema, type ProjectTheme } from '@/lib/project';
import { saveProjectTheme } from '@/server/actions/project';

const isSameTheme = (first: ProjectTheme, second: ProjectTheme) =>
  first.color.toLowerCase() === second.color.toLowerCase() &&
  first.style === second.style &&
  first.mode === second.mode &&
  first.font === second.font;

export const ThemeForm = ({ initial }: { initial: ProjectTheme }) => {
  const [theme, setTheme] = useState(initial);
  useThemePreview(theme, initial);

  const { fieldErrors, formError, isPending, handleSubmit } = useActionForm({
    schema: projectThemeSchema,
    action: saveProjectTheme,
    extraValues: theme,
    onSuccess: toast.success,
  });

  const change = (changes: Partial<ProjectTheme>) => {
    setTheme((current) => ({ ...current, ...changes }));
  };

  const handleColorChange = (color: string) => {
    change({ color });
  };

  const hasChanges = !isSameTheme(theme, initial);

  return (
    <form method="post" onSubmit={handleSubmit} noValidate>
      <SettingsCard
        title="Aparência do projeto"
        description="Escolha e veja a tela mudar na hora. Só vale para todo mundo depois de salvar."
        footer={
          <>
            <span>
              {hasChanges
                ? 'Você está vendo uma prévia. Salve para manter.'
                : 'Este é o tema salvo.'}
            </span>
            <Button type="submit" disabled={isPending || !hasChanges}>
              {isPending ? 'Salvando…' : 'Salvar aparência'}
            </Button>
          </>
        }
      >
        <FormError message={formError} />
        <FieldSet className="gap-2.5">
          <FieldLegend variant="label">Cor principal</FieldLegend>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <OptionGroup
              aria-label="Cor principal"
              value={theme.color.toLowerCase()}
              onValueChange={handleColorChange}
              className="flex flex-wrap gap-2.5"
            >
              {colorOptions.map(({ name, value }) => (
                <OptionSwatch
                  key={value}
                  value={value}
                  aria-label={name}
                  title={name}
                  style={{ backgroundColor: value }}
                />
              ))}
            </OptionGroup>
            <ColorPicker
              id="theme-color"
              label="Escolher outra cor"
              value={theme.color}
              onValueChange={handleColorChange}
              aria-invalid={Boolean(fieldErrors.color)}
              className="w-34"
            />
          </div>
          {fieldErrors.color ? (
            <FieldError>{fieldErrors.color}</FieldError>
          ) : (
            <FieldDescription>
              Escolha uma sugestão ou abra o seletor para chegar na cor da sua
              marca.
            </FieldDescription>
          )}
        </FieldSet>

        <FieldSet className="gap-2.5">
          <FieldLegend variant="label">Estilo</FieldLegend>
          <OptionGroup
            aria-label="Estilo"
            value={theme.style}
            onValueChange={(style) => {
              change({ style: style as ProjectTheme['style'] });
            }}
            className="sm:grid-cols-3"
          >
            {styleOptions.map(({ value, title, text }) => (
              <OptionCard key={value} value={value}>
                <span className="font-medium">{title}</span>
                <span className="text-muted-foreground">{text}</span>
              </OptionCard>
            ))}
          </OptionGroup>
        </FieldSet>

        <FieldSet className="gap-2.5">
          <FieldLegend variant="label">Fonte</FieldLegend>
          <OptionGroup
            aria-label="Fonte"
            value={theme.font}
            onValueChange={(font) => {
              change({ font: font as ProjectTheme['font'] });
            }}
            className="sm:grid-cols-3"
          >
            {fontOptions.map(({ value, title, text, family }) => (
              <OptionCard key={value} value={value}>
                <span
                  aria-hidden
                  className="text-2xl leading-none font-semibold"
                  style={{ fontFamily: family }}
                >
                  Aa
                </span>
                <span className="font-medium">{title}</span>
                <span className="text-muted-foreground">{text}</span>
              </OptionCard>
            ))}
          </OptionGroup>
        </FieldSet>

        <FieldSet className="gap-2.5">
          <FieldLegend variant="label">Modo inicial</FieldLegend>
          <OptionGroup
            aria-label="Modo inicial"
            value={theme.mode}
            onValueChange={(mode) => {
              change({ mode: mode as ProjectTheme['mode'] });
            }}
            className="sm:grid-cols-2"
          >
            {modeOptions.map(({ value, title, text }) => (
              <OptionCard key={value} value={value}>
                <span className="font-medium">{title}</span>
                <span className="text-muted-foreground">{text}</span>
              </OptionCard>
            ))}
          </OptionGroup>
          <FieldDescription>
            É como o sistema abre na primeira visita. Cada pessoa pode alternar
            no botão de sol e lua, no topo.
          </FieldDescription>
        </FieldSet>
      </SettingsCard>
    </form>
  );
};
