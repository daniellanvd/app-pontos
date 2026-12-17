import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { IconTile, type IconTileTone } from '@/components/ui/icon-tile';
import { Progress } from '@/components/ui/progress';

interface MetricCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  /** Cor do ícone. Use uma por número da mesma fileira. */
  tone?: IconTileTone;
  /** Um pouco mais de cor no canto. Use só no primeiro número da fileira. */
  featured?: boolean;
  /** Linha abaixo do número: um `Trend` com a comparação, ou uma observação curta. */
  detail: ReactNode;
  /** Rodapé do card: um `Sparkline` ou um `MetricProgress`. Nunca fica sem. */
  visual: ReactNode;
}

export const MetricCard = ({
  label,
  value,
  icon,
  tone = 'brand',
  featured = false,
  detail,
  visual,
}: MetricCardProps) => (
  <Card
    data-metric
    data-tone={tone}
    data-featured={featured || undefined}
    className="gap-0 overflow-hidden py-0"
  >
    <div className="grid gap-4 p-5 pb-3">
      <div className="flex items-center gap-3">
        <IconTile icon={icon} tone={tone} />
        <p className="text-muted-foreground text-sm font-medium">{label}</p>
      </div>
      <div className="grid gap-2.5">
        <p className="text-3xl leading-none font-semibold tracking-tight tabular-nums">
          {value}
        </p>
        <div className="text-muted-foreground flex min-h-5 flex-wrap items-center gap-x-2 gap-y-1 text-xs">
          {detail}
        </div>
      </div>
    </div>
    <div className="mt-auto flex h-14 flex-col justify-end">{visual}</div>
  </Card>
);

interface MetricProgressProps {
  /** O que a barra compara, em poucas palavras. */
  label: string;
  /** De 0 a 100. */
  value: number;
}

/** Barra com legenda para o rodapé do `MetricCard`, quando não há série no tempo. */
export const MetricProgress = ({ label, value }: MetricProgressProps) => (
  <div className="grid gap-2 px-5 pb-5">
    <div className="text-muted-foreground flex items-center justify-between gap-3 text-xs">
      <span className="truncate">{label}</span>
      <span className="text-foreground font-medium tabular-nums">
        {Math.round(value)}%
      </span>
    </div>
    <Progress value={value} aria-label={label} className="h-1.5" />
  </div>
);
