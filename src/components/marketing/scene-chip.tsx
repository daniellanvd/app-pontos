import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

interface SceneChipProps {
  icon: ReactNode;
  title: string;
  detail: string;
  tone?: 'brand' | 'warning';
}

/** Cartão pequeno que flutua na frente da janela. */
export const SceneChip = ({
  icon,
  title,
  detail,
  tone = 'brand',
}: SceneChipProps) => (
  <div className="scene-float bg-popover flex items-center gap-3 rounded-2xl p-3 pr-5 text-left">
    <span
      className={cn(
        'grid size-9 shrink-0 place-items-center rounded-xl',
        tone === 'brand'
          ? 'brand-surface brand-glow'
          : 'bg-warning/15 text-warning',
      )}
    >
      {icon}
    </span>
    <span className="grid gap-0.5">
      <span className="max-w-44 truncate text-xs font-medium">{title}</span>
      <span className="text-muted-foreground text-xs">{detail}</span>
    </span>
  </div>
);
