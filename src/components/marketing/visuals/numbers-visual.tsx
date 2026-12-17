import { Trend } from '@/components/dashboard/trend';
import { tile } from '@/components/marketing/visuals/tile';
import { formatNumber } from '@/lib/format';
import type { LandingSample } from '@/lib/landing-sample';
import { cycleIndex } from '@/lib/motion';
import { cn } from '@/lib/utils';

/** O número do período com a variação e um gráfico de barras que cresce. */
export const NumbersVisual = ({ sample }: { sample: LandingSample }) => {
  const highest = Math.max(...sample.bars, 1);

  return (
    <div className={cn(tile, 'grid w-full max-w-sm gap-5 p-5')}>
      <div className="grid gap-2">
        <p className="text-muted-foreground text-sm font-medium">
          Concluídos no período
        </p>
        <div className="flex items-end justify-between gap-3">
          <p className="text-4xl leading-none font-semibold tabular-nums">
            {formatNumber(sample.done)}
          </p>
          <Trend change={sample.doneChange} />
        </div>
      </div>
      <div className="flex h-32 items-end gap-1.5">
        {sample.bars.map((bar, index) => (
          <span
            key={index}
            style={{ height: `${Math.max((bar / highest) * 100, 6)}%` }}
            className="flex flex-1"
          >
            <span
              style={cycleIndex(index)}
              className={cn(
                'bar-grow motion-loop flex-1 rounded-sm',
                index === sample.bars.length - 1
                  ? 'brand-surface'
                  : 'bg-primary/35',
              )}
            />
          </span>
        ))}
      </div>
    </div>
  );
};
