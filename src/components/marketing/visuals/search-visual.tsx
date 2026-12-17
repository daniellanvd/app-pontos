import { Search } from 'lucide-react';

import { ItemStatusBadge } from '@/components/items/item-status-badge';
import { tile } from '@/components/marketing/visuals/tile';
import type { LandingSample } from '@/lib/landing-sample';
import { cn } from '@/lib/utils';

/** Uma busca sendo digitada: o que combina fica em destaque e o resto recua. */
export const SearchVisual = ({ sample }: { sample: LandingSample }) => (
  <div className="grid w-full max-w-sm gap-2.5">
    <div
      className={cn(tile, 'flex h-11 items-center gap-2.5 rounded-full px-4')}
    >
      <Search className="text-muted-foreground size-4 shrink-0" />
      <span className="type-text motion-loop text-sm font-medium">
        {sample.search.query}
      </span>
    </div>
    {sample.search.rows.map((row) => (
      <div
        key={row.id}
        className={cn(
          tile,
          'relative flex items-center gap-3 p-3',
          !row.isMatch && 'phase-dim motion-loop',
        )}
      >
        {row.isMatch && (
          <span className="phase-1 motion-loop border-primary shadow-glow absolute -inset-px rounded-xl border" />
        )}
        <span className="truncate text-sm font-medium">{row.title}</span>
        <span className="ml-auto">
          <ItemStatusBadge status={row.status} />
        </span>
      </div>
    ))}
  </div>
);
