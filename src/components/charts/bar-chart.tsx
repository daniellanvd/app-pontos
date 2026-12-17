'use client';

import { useId } from 'react';
import { Bar, BarChart as BarChartRoot, Cell, XAxis } from 'recharts';

import { singleSeriesConfig } from '@/components/charts/chart-theme';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { useReducedMotion } from '@/lib/use-reduced-motion';
import { cn } from '@/lib/utils';

interface BarChartProps {
  data: { label: string; value: number }[];
  label: string;
  className?: string;
}

/** Barras verticais. A barra de maior valor fica em destaque. */
export const BarChart = ({ data, label, className }: BarChartProps) => {
  const reducedMotion = useReducedMotion();
  const highest = Math.max(...data.map((point) => point.value));
  const gradientId = useId();

  return (
    <ChartContainer
      config={singleSeriesConfig(label)}
      className={cn('aspect-auto h-44 w-full', className)}
    >
      <BarChartRoot
        data={data}
        margin={{ top: 8, right: 0, bottom: 0, left: 0 }}
      >
        <defs>
          <linearGradient id={`${gradientId}-top`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--grad-warm)" />
            <stop offset="100%" stopColor="var(--color-value)" />
          </linearGradient>
          <linearGradient id={`${gradientId}-rest`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor="var(--color-value)"
              stopOpacity={0.5}
            />
            <stop
              offset="100%"
              stopColor="var(--color-value)"
              stopOpacity={0.12}
            />
          </linearGradient>
        </defs>
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideIndicator />}
        />
        <Bar
          dataKey="value"
          radius={[7, 7, 2, 2]}
          maxBarSize={36}
          isAnimationActive={!reducedMotion}
          animationDuration={700}
          animationEasing="ease-out"
        >
          {data.map((point) => (
            <Cell
              key={point.label}
              fill={`url(#${gradientId}-${point.value === highest && highest > 0 ? 'top' : 'rest'})`}
            />
          ))}
        </Bar>
      </BarChartRoot>
    </ChartContainer>
  );
};
