import { Lock } from 'lucide-react';

import { tile } from '@/components/marketing/visuals/tile';
import type { LandingSample } from '@/lib/landing-sample';
import { cycleIndex } from '@/lib/motion';
import { cn } from '@/lib/utils';

/** As contas da equipe, cada uma com o seu papel. O destaque passa de uma para outra. */
export const PeopleVisual = ({ sample }: { sample: LandingSample }) => (
  <div className="grid w-full max-w-sm gap-2.5">
    {sample.people.map((person, index) => (
      <div
        key={person.name}
        className={cn(tile, 'relative flex items-center gap-3 p-3')}
      >
        <span
          style={cycleIndex(index)}
          className="cycle-turn motion-loop border-primary shadow-glow absolute -inset-px rounded-xl border"
        />
        <span className="bg-brand-soft text-brand-ink grid size-9 shrink-0 place-items-center rounded-full text-sm font-semibold">
          {person.name.charAt(0)}
        </span>
        <span className="grid min-w-0 gap-0.5">
          <span className="truncate text-sm font-medium">{person.name}</span>
          <span className="text-muted-foreground text-xs">{person.role}</span>
        </span>
        <Lock className="text-muted-foreground ml-auto size-4 shrink-0" />
      </div>
    ))}
  </div>
);
