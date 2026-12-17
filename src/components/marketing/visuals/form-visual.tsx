import { CalendarDays, Check } from 'lucide-react';

import { ItemStatusBadge } from '@/components/items/item-status-badge';
import { tile } from '@/components/marketing/visuals/tile';
import type { LandingSample } from '@/lib/landing-sample';
import { cn } from '@/lib/utils';

/** Um item sendo cadastrado: o nome é digitado, a categoria entra e ele aparece na lista. */
export const FormVisual = ({ sample }: { sample: LandingSample }) => {
  const item = sample.queue[0] ?? sample.rows[0];

  return (
    <div className="grid w-full max-w-sm gap-3">
      <div className={cn(tile, 'grid gap-4 p-5')}>
        <p className="text-sm font-semibold">Novo item</p>
        <div className="grid gap-1.5">
          <span className="text-muted-foreground text-xs font-medium">
            Nome
          </span>
          <div className="border-input flex h-10 items-center rounded-md border px-3 text-sm">
            <span className="type-text motion-loop truncate">{item.title}</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="phase-1 motion-loop bg-brand-soft text-brand-ink rounded-full px-3 py-1 text-xs font-medium">
            {item.category}
          </span>
          <span className="phase-2 motion-loop bg-muted text-muted-foreground inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium">
            <CalendarDays className="size-3" />
            Com prazo
          </span>
        </div>
        <span className="phase-press motion-loop brand-surface grid h-9 place-items-center rounded-md text-sm font-medium">
          Salvar item
        </span>
      </div>
      <div
        className={cn(tile, 'phase-4 motion-loop flex items-center gap-3 p-3')}
      >
        <span className="brand-surface grid size-7 shrink-0 place-items-center rounded-full">
          <Check className="size-3.5" strokeWidth={3} />
        </span>
        <span className="truncate text-sm font-medium">{item.title}</span>
        <span className="ml-auto">
          <ItemStatusBadge status="open" />
        </span>
      </div>
    </div>
  );
};
