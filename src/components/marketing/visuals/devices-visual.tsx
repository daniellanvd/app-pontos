import { ItemStatusBadge } from '@/components/items/item-status-badge';
import { tile } from '@/components/marketing/visuals/tile';
import type { LandingSample } from '@/lib/landing-sample';
import { cn } from '@/lib/utils';

/** A mesma lista no computador e no celular. */
export const DevicesVisual = ({ sample }: { sample: LandingSample }) => {
  const rows = sample.rows.slice(0, 3);

  return (
    <div className="relative w-full max-w-md pr-16 pb-12">
      <div className={cn(tile, 'grid gap-1 p-4')}>
        <div className="flex items-center gap-1.5 pb-2">
          <span className="bg-foreground/15 size-2 rounded-full" />
          <span className="bg-foreground/15 size-2 rounded-full" />
          <span className="bg-foreground/15 size-2 rounded-full" />
        </div>
        {rows.map((row) => (
          <div
            key={row.id}
            className="flex items-center justify-between gap-3 border-t py-2.5"
          >
            <span className="truncate text-sm font-medium">{row.title}</span>
            <ItemStatusBadge status={row.status} />
          </div>
        ))}
      </div>
      <div
        className={cn(
          tile,
          'float-a motion-loop absolute right-0 bottom-0 grid w-32 gap-2 rounded-2xl p-3',
        )}
      >
        <span className="bg-foreground/15 mx-auto h-1 w-8 rounded-full" />
        {rows.map((row) => (
          <span
            key={row.id}
            className="bg-muted grid gap-1 rounded-lg px-2 py-1.5"
          >
            <span className="truncate text-xs leading-tight font-medium">
              {row.title}
            </span>
            <span className="bg-primary/60 h-1 w-8 rounded-full" />
          </span>
        ))}
      </div>
    </div>
  );
};
