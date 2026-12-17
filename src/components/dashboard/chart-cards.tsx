import {
  AreaChart,
  ChartLegend,
  type ChartSeries,
} from '@/components/charts/area-chart';
import { BarChart } from '@/components/charts/bar-chart';
import { chartColors } from '@/components/charts/chart-theme';
import { DonutChart } from '@/components/charts/donut-chart';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { formatNumber } from '@/lib/format';
import { cn } from '@/lib/utils';

/*
  Cards de gráfico da visão geral. Servem para qualquer assunto: passe os
  números já calculados e o card cuida do título, da legenda e do gráfico.
*/

const palette = [chartColors.primary, chartColors.done, chartColors.accent];

const colorAt = (index: number, color?: string) =>
  color ?? palette[index % palette.length];

export interface TrendSeries {
  /** Nome do campo em cada ponto de `data`. */
  key: string;
  label: string;
  /** Sem cor, usa a sequência padrão dos gráficos. */
  color?: string;
}

export type TrendPoint = { label: string } & Record<string, number | string>;

interface TrendCardProps {
  title: string;
  /** O que o gráfico mede e em qual período. */
  description: string;
  /** Até duas séries. */
  series: TrendSeries[];
  /** Um ponto por dia, semana ou mês, do mais antigo para o mais novo. */
  data: TrendPoint[];
  className?: string;
}

const totalOf = (data: TrendPoint[], key: string) =>
  data.reduce((total, point) => total + (Number(point[key]) || 0), 0);

/** Evolução no tempo, em área, com o total de cada série na legenda. */
export const TrendCard = ({
  title,
  description,
  series,
  data,
  className,
}: TrendCardProps) => {
  const colored: ChartSeries[] = series.map(({ key, label, color }, index) => ({
    key,
    label,
    color: colorAt(index, color),
  }));

  return (
    <Card className={cn('@2xl:col-span-2 @5xl:col-span-8', className)}>
      <CardHeader>
        <CardTitle className="col-start-1">{title}</CardTitle>
        <CardDescription className="col-start-1">{description}</CardDescription>
        <CardAction className="col-start-1 row-span-1 row-start-3 justify-self-start pt-1.5 @md/card-header:col-start-2 @md/card-header:row-span-2 @md/card-header:row-start-1 @md/card-header:self-center @md/card-header:justify-self-end @md/card-header:pt-0">
          <ChartLegend
            series={colored}
            totals={Object.fromEntries(
              colored.map(({ key }) => [key, formatNumber(totalOf(data, key))]),
            )}
          />
        </CardAction>
      </CardHeader>
      <CardContent className="px-3 sm:px-4">
        <AreaChart series={colored} data={data} />
      </CardContent>
    </Card>
  );
};

export interface BreakdownSlice {
  key: string;
  label: string;
  value: number;
  /** Sem cor, usa a sequência padrão dos gráficos. */
  color?: string;
}

interface BreakdownCardProps {
  title: string;
  description: string;
  /** De duas a cinco partes de um mesmo total. */
  slices: BreakdownSlice[];
  /** Palavra abaixo do total, no centro da rosca. Exemplo: "pedidos". */
  unit: string;
  className?: string;
}

/** Divisão de um total em partes: rosca com o total no centro e a lista ao lado. */
export const BreakdownCard = ({
  title,
  description,
  slices,
  unit,
  className,
}: BreakdownCardProps) => {
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const parts = slices.map((slice, index) => ({
    ...slice,
    color: colorAt(index, slice.color),
    share: total ? Math.round((slice.value / total) * 100) : 0,
  }));

  return (
    <Card className={cn('@5xl:col-span-4', className)}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <DonutChart slices={parts}>
          <p className="text-3xl leading-none font-semibold tabular-nums">
            {formatNumber(total)}
          </p>
          <p className="text-muted-foreground mt-1 text-xs">{unit}</p>
        </DonutChart>
        <ul className="grid gap-3 text-sm">
          {parts.map((part) => (
            <li key={part.key} className="grid gap-1.5">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="size-2 rounded-full"
                  style={{ backgroundColor: part.color }}
                />
                {part.label}
                <span className="ml-auto font-medium tabular-nums">
                  {formatNumber(part.value)}
                </span>
                <span className="text-muted-foreground w-10 text-right text-xs tabular-nums">
                  {part.share}%
                </span>
              </div>
              <div
                aria-hidden
                className="bg-muted h-1 overflow-hidden rounded-full"
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${part.share}%`,
                    backgroundColor: part.color,
                  }}
                />
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

interface BarsCardProps {
  title: string;
  description: string;
  /** Nome do que as barras contam, lido ao passar o cursor. */
  label: string;
  data: { label: string; value: number }[];
  className?: string;
}

/** Comparação entre poucas categorias, como dias da semana ou canais. */
export const BarsCard = ({
  title,
  description,
  label,
  data,
  className,
}: BarsCardProps) => (
  <Card className={cn('@5xl:col-span-4', className)}>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardHeader>
    <CardContent className="flex flex-1 flex-col px-4">
      <BarChart className="min-h-44 flex-1" label={label} data={data} />
    </CardContent>
  </Card>
);
