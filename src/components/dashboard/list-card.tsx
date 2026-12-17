import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight, type LucideIcon } from 'lucide-react';

import { EmptyState } from '@/components/empty-state';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { IconTile, type IconTileTone } from '@/components/ui/icon-tile';
import { cn } from '@/lib/utils';

export interface ListCardRow {
  key: string;
  title: string;
  /** Segunda linha, menor: categoria, data ou quem fez. */
  subtitle?: string;
  /** Ícone do bloco à esquerda. */
  icon?: LucideIcon;
  tone?: IconTileTone;
  /** Troca o bloco de ícone por outro elemento, como um avatar. */
  leading?: ReactNode;
  /** Valor à direita: um selo de situação, um prazo ou um número. */
  trailing?: ReactNode;
}

interface ListCardProps {
  title: string;
  description: string;
  /** Até cinco linhas, das mais importantes para as menos. */
  rows: ListCardRow[];
  /** O que aparece quando ainda não há linhas. */
  empty: { icon: LucideIcon; title: string; description: string };
  /** Atalho para a tela com a lista completa. */
  action?: { href: string; label: string };
  className?: string;
}

/** Lista curta da visão geral: últimos registros, próximos prazos, quem mais vendeu. */
export const ListCard = ({
  title,
  description,
  rows,
  empty,
  action,
  className,
}: ListCardProps) => (
  <Card className={cn('@5xl:col-span-4', className)}>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
      {action && (
        <CardAction>
          <Button asChild variant="ghost" size="sm" className="-mr-2">
            <Link href={action.href}>
              {action.label}
              <ArrowUpRight />
            </Link>
          </Button>
        </CardAction>
      )}
    </CardHeader>
    <CardContent>
      {rows.length === 0 ? (
        <EmptyState {...empty} className="py-4" />
      ) : (
        <ul className="divide-border divide-y">
          {rows.map((row) => (
            <li
              key={row.key}
              className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
            >
              {row.leading ??
                (row.icon && <IconTile icon={row.icon} tone={row.tone} />)}
              <span className="grid min-w-0 flex-1 gap-0.5">
                <span className="truncate text-sm font-medium">
                  {row.title}
                </span>
                {row.subtitle && (
                  <span className="text-muted-foreground truncate text-xs tabular-nums">
                    {row.subtitle}
                  </span>
                )}
              </span>
              {row.trailing && (
                <span className="text-muted-foreground shrink-0 text-xs font-medium">
                  {row.trailing}
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </CardContent>
  </Card>
);
