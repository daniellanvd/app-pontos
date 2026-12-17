import type { LucideIcon } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const iconTileVariants = cva(
  'grid shrink-0 place-items-center ring-1 ring-inset',
  {
    variants: {
      tone: {
        brand: 'bg-brand-soft text-brand-ink ring-primary/20',
        accent: 'bg-chart-2/14 text-chart-2 ring-chart-2/20',
        success: 'bg-success/12 text-success ring-success/20',
        warning: 'bg-warning/12 text-warning ring-warning/20',
        danger: 'bg-destructive/12 text-destructive ring-destructive/20',
        neutral: 'bg-muted text-muted-foreground ring-border',
        solid: 'brand-surface brand-glow ring-transparent',
      },
      size: {
        sm: 'size-8 rounded-lg [&>svg]:size-4',
        md: 'size-9 rounded-lg [&>svg]:size-[1.125rem]',
        lg: 'size-11 rounded-xl [&>svg]:size-5',
      },
    },
    defaultVariants: { tone: 'brand', size: 'md' },
  },
);

export type IconTileTone = NonNullable<
  VariantProps<typeof iconTileVariants>['tone']
>;

interface IconTileProps extends VariantProps<typeof iconTileVariants> {
  icon: LucideIcon;
  className?: string;
}

/**
 * Bloco de ícone padrão: o mesmo formato em cartões de número, listas,
 * atalhos e estados vazios. O ícone é decorativo: o texto fica ao lado.
 */
export const IconTile = ({
  icon: Icon,
  tone,
  size,
  className,
}: IconTileProps) => (
  <span
    aria-hidden
    data-slot="icon-tile"
    className={cn(iconTileVariants({ tone, size }), className)}
  >
    <Icon />
  </span>
);
