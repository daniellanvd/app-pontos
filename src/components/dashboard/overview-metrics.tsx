import { CircleCheck, Inbox, Sparkles, Timer } from 'lucide-react';

import { Sparkline } from '@/components/charts/sparkline';
import { MetricGrid } from '@/components/dashboard/dashboard-grid';
import { MetricCard, MetricProgress } from '@/components/dashboard/metric-card';
import { Trend } from '@/components/dashboard/trend';
import { formatNumber } from '@/lib/format';
import type { DailyPoint, PeriodDays, PeriodSummary } from '@/lib/insights';

const formatDays = (days: number | null) => {
  if (days === null) {
    return 'Sem dados';
  }
  return `${days.toLocaleString('pt-BR')} ${days === 1 ? 'dia' : 'dias'}`;
};

interface OverviewMetricsProps {
  summary: PeriodSummary;
  series: DailyPoint[];
  period: PeriodDays;
  pending: number;
  overdue: number;
  total: number;
}

export const OverviewMetrics = ({
  summary,
  series,
  period,
  pending,
  overdue,
  total,
}: OverviewMetricsProps) => {
  const comparison = `vs. ${period} dias anteriores`;
  const { created, done, averageDaysToFinish } = summary.current;
  const flowRate = created ? Math.min(100, (done / created) * 100) : 0;

  return (
    <MetricGrid>
      <MetricCard
        label="Novos itens"
        value={formatNumber(created)}
        icon={Sparkles}
        featured
        detail={
          <>
            <Trend change={summary.createdChange} />
            {summary.createdChange !== null && comparison}
          </>
        }
        visual={
          <Sparkline
            values={series.map((point) => point.created)}
            className="h-14"
          />
        }
      />
      <MetricCard
        label="Concluídos"
        value={formatNumber(done)}
        icon={CircleCheck}
        tone="success"
        detail={
          <>
            <Trend change={summary.doneChange} />
            {summary.doneChange !== null && comparison}
          </>
        }
        visual={
          <Sparkline
            values={series.map((point) => point.done)}
            className="text-status-done h-14"
          />
        }
      />
      <MetricCard
        label="Tempo médio para concluir"
        value={formatDays(averageDaysToFinish)}
        icon={Timer}
        tone="accent"
        detail={
          <>
            <Trend change={summary.averageDaysToFinishChange} lowerIsBetter />
            {summary.averageDaysToFinishChange !== null && comparison}
          </>
        }
        visual={
          <MetricProgress
            label="Concluídos sobre os criados"
            value={flowRate}
          />
        }
      />
      <MetricCard
        label="Pendentes agora"
        value={formatNumber(pending)}
        icon={Inbox}
        tone="warning"
        detail={
          overdue > 0 ? (
            <span className="text-destructive font-medium">
              {formatNumber(overdue)} com prazo vencido
            </span>
          ) : (
            'Nenhum prazo vencido'
          )
        }
        visual={
          <MetricProgress
            label="Pendentes sobre o total"
            value={total ? (pending / total) * 100 : 0}
          />
        }
      />
    </MetricGrid>
  );
};
