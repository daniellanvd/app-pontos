import type { ReactNode } from 'react';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface SettingsCardProps {
  title: string;
  description: ReactNode;
  children: ReactNode;
  /** Rodapé do cartão, com o botão de salvar à direita e um aviso à esquerda. */
  footer?: ReactNode;
  /** Mantém o título em cima, para conteúdo que precisa da largura inteira. */
  stacked?: boolean;
}

/**
 * Cartão padrão de uma parte das configurações: título, explicação, campos e
 * rodapé. Ocupa a largura que tiver: quando há espaço, o título e a explicação
 * ficam à esquerda e os campos à direita.
 */
export const SettingsCard = ({
  title,
  description,
  children,
  footer,
  stacked = false,
}: SettingsCardProps) => (
  <div className="@container">
    <Card
      className={cn(
        'gap-5',
        !stacked &&
          '@3xl:grid @3xl:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] @3xl:gap-x-4',
      )}
    >
      <CardHeader className={cn(!stacked && '@3xl:self-start')}>
        <CardTitle>{title}</CardTitle>
        <CardDescription className="text-pretty">{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid content-start gap-5">{children}</CardContent>
      {footer && (
        <CardFooter className="text-muted-foreground flex-wrap justify-between gap-3 border-t text-sm @3xl:col-span-2">
          {footer}
        </CardFooter>
      )}
    </Card>
  </div>
);
