import { Bell } from 'lucide-react';

import { tile } from '@/components/marketing/visuals/tile';
import type { LandingSample } from '@/lib/landing-sample';
import { cn } from '@/lib/utils';

/** Os próximos prazos em ordem, com um aviso chegando para o que vence primeiro. */
export const DeadlinesVisual = ({ sample }: { sample: LandingSample }) => {
  const [first] = sample.deadlines;

  return (
    <div className="grid w-full max-w-sm gap-3">
      {first && (
        <div
          className={cn(
            tile,
            'slide-note motion-loop flex items-center gap-3 p-3',
          )}
        >
          <span className="brand-surface brand-glow grid size-9 shrink-0 place-items-center rounded-xl">
            <Bell className="bell-ring motion-loop size-4" />
          </span>
          <span className="grid min-w-0 gap-0.5">
            <span className="truncate text-sm font-medium">{first.title}</span>
            <span className="text-muted-foreground text-xs">{first.label}</span>
          </span>
        </div>
      )}
      <div className={cn(tile, 'grid gap-1 p-4')}>
        <p className="pb-2 text-sm font-semibold">Próximos prazos</p>
        {sample.deadlines.map((deadline) => (
          <div
            key={deadline.title}
            className="flex items-center justify-between gap-3 border-t py-2.5"
          >
            <span className="truncate text-sm">{deadline.title}</span>
            <span
              className={cn(
                'shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium',
                deadline.isToday
                  ? 'bg-warning/10 text-warning'
                  : 'bg-muted text-muted-foreground',
              )}
            >
              {deadline.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
