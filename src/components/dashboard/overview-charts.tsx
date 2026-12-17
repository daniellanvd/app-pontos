import { chartColors } from '@/components/charts/chart-theme';
import {
  BarsCard,
  BreakdownCard,
  TrendCard,
  type TrendSeries,
} from '@/components/dashboard/chart-cards';
import type {
  DailyPoint,
  PeriodDays,
  StatusSlice,
  WeekdayBar,
} from '@/lib/insights';
import type { ItemStatus } from '@/lib/items';

const statusColors: Record<ItemStatus, string> = {
  open: chartColors.open,
  in_progress: chartColors.progress,
  done: chartColors.done,
};

const flowSeries: TrendSeries[] = [
  { key: 'created', label: 'Criados', color: chartColors.primary },
  { key: 'done', label: 'Concluídos', color: chartColors.done },
];

interface FlowCardProps {
  series: DailyPoint[];
  period: PeriodDays;
}

export const FlowCard = ({ series, period }: FlowCardProps) => (
  <TrendCard
    title="Movimento"
    description={`Itens criados e concluídos por dia, nos últimos ${period} dias.`}
    series={flowSeries}
    data={series.map(({ label, created, done }) => ({ label, created, done }))}
  />
);

export const StatusCard = ({ breakdown }: { breakdown: StatusSlice[] }) => (
  <BreakdownCard
    title="Situação"
    description="Todos os itens, por situação."
    unit="itens"
    slices={breakdown.map((slice) => ({
      key: slice.status,
      label: slice.label,
      value: slice.count,
      color: statusColors[slice.status],
    }))}
  />
);

export const WeekdayCard = ({ weekdays }: { weekdays: WeekdayBar[] }) => (
  <BarsCard
    title="Dias mais movimentados"
    description="Itens criados por dia da semana no período."
    label="Itens criados"
    data={weekdays.map((bar) => ({ label: bar.weekday, value: bar.count }))}
  />
);
