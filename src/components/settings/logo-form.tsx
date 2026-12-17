'use client';

import { useRef, useTransition, type ChangeEvent } from 'react';
import { ImageUp, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { BrandMark } from '@/components/brand-mark';
import { SettingsCard } from '@/components/settings/settings-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { logoFileTypes } from '@/lib/logo';
import { prepareLogo } from '@/lib/logo-image';
import type { ActionResult } from '@/lib/result';
import {
  removeProjectLogo,
  saveLogoName,
  saveProjectLogo,
} from '@/server/actions/logo';

interface LogoFormProps {
  /** Existe uma imagem em uso, enviada pela tela ou vinda do arquivo. */
  hasLogo: boolean;
  /** A imagem em uso foi enviada pela tela. */
  isUploaded: boolean;
  showName: boolean;
}

export const LogoForm = ({ hasLogo, isUploaded, showName }: LogoFormProps) => {
  const fileRef = useRef<HTMLInputElement>(null);
  const [isPending, startTransition] = useTransition();

  const run = (work: () => Promise<ActionResult>) => {
    startTransition(async () => {
      const result = await work();
      if (result.ok) {
        toast.success(result.message);
        return;
      }
      toast.error(result.error);
    });
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const [file] = event.target.files ?? [];
    event.target.value = '';
    if (!file) {
      return;
    }
    run(async () => {
      const image = await prepareLogo(file);
      return image
        ? saveProjectLogo({ image })
        : {
            ok: false,
            error: 'Não foi possível ler a imagem. Tente outro arquivo.',
          };
    });
  };

  return (
    <SettingsCard
      title="Logomarca"
      description="Aparece no menu, na página inicial e nas telas de login. Sem imagem, o projeto mostra a inicial do nome na cor do tema."
    >
      <div className="bg-muted/40 flex min-h-16 items-center rounded-xl border p-4">
        <BrandMark className="text-base" />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          disabled={isPending}
          onClick={() => {
            fileRef.current?.click();
          }}
        >
          <ImageUp aria-hidden />
          {hasLogo ? 'Trocar imagem' : 'Enviar imagem'}
        </Button>
        {isUploaded && (
          <Button
            type="button"
            variant="ghost"
            disabled={isPending}
            onClick={() => {
              run(removeProjectLogo);
            }}
          >
            <Trash2 aria-hidden />
            Remover
          </Button>
        )}
        <Input
          ref={fileRef}
          type="file"
          accept={logoFileTypes}
          tabIndex={-1}
          aria-hidden
          className="sr-only"
          onChange={handleFileChange}
        />
        <p className="text-muted-foreground text-sm">
          PNG, JPG, WebP ou SVG, de preferência com fundo transparente.
        </p>
      </div>
      {isUploaded && (
        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="logo-show-name">
            Mostrar o nome do projeto ao lado da imagem
          </Label>
          <Switch
            id="logo-show-name"
            checked={showName}
            disabled={isPending}
            onCheckedChange={(checked) => {
              run(() => saveLogoName({ showName: checked }));
            }}
          />
        </div>
      )}
    </SettingsCard>
  );
};
