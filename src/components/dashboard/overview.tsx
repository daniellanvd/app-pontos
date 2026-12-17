'use client';

import { useMemo, useState } from 'react';

import {
  FlowCard,
  StatusCard,
  WeekdayCard,
} from '@/components/dashboard/overview-charts';
import {
  DeadlinesCard,
  RecentItemsCard,
} from '@/components/dashboard/overview-lists';
import { PanelGrid } from '@/components/dashboard/dashboard-grid';
import { DashboardHero } from '@/components/dashboard/dashboard-hero';
import { OverviewMetrics } from '@/components/dashboard/overview-metrics';
import { OverviewShortcuts } from '@/components/dashboard/overview-shortcuts';
import { NewItemDialog } from '@/components/items/new-item-dialog';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { formatLongDate, formatNumber } from '@/lib/format';
import {
  buildDailySeries,
  greetingFor,
  overdueCount,
  pendingItems,
  periodOptions,
  statusBreakdown,
  summarizePeriod,
  upcomingDeadlines,
  weekdayBreakdown,
  type PeriodDays,
} from '@/lib/insights';
import type { Item } from '@/lib/items';

const deadlineLimit = 5;

const describePending = (pending: number, overdue: number) => {
  if (pending === 0) {
    return 'Nenhum item pendente no momento.';
  }
  const total = `${formatNumber(pending)} ${pending === 1 ? 'item pendente' : 'itens pendentes'}`;
  return overdue > 0
    ? `${total}, ${formatNumber(overdue)} com prazo vencido.`
    : `${total}, nenhum com prazo vencido.`;
};

interface OverviewProps {
  items: Item[];
  /** Primeiro nome de quem está logado. Vazio no modo demonstração. */
  firstName: string;
  /** Momento da renderização no servidor, para o navegador calcular o mesmo resultado. */
  now: string;
}

export const Overview = ({ items, firstName, now }: OverviewProps) => {
  const [period, setPeriod] = useState<PeriodDays>(30);
  const today = useMemo(() => new Date(now), [now]);

  const summary = useMemo(
    () => summarizePeriod(items, period, today),
    [items, period, today],
  );
  const series = useMemo(
    () => buildDailySeries(items, period, today),
    [items, period, today],
  );
  const weekdays = useMemo(
    () => weekdayBreakdown(items, period, today),
    [items, period, today],
  );
  const breakdown = useMemo(() => statusBreakdown(items), [items]);
  const deadlines = useMemo(
    () => upcomingDeadlines(items, today, deadlineLimit),
    [items, today],
  );
  const pending = pendingItems(items).length;
  const overdue = overdueCount(items, today);
  const doneShare = items.length
    ? Math.round(((items.length - pending) / items.length) * 100)
    : 0;

  const handlePeriodChange = (value: string) => {
    setPeriod(Number(value) as PeriodDays);
  };

  return (
    <div className="@container grid gap-6">
      <DashboardHero
        eyebrow={formatLongDate(today)}
        title={
          <>
            {greetingFor(today)}
            {firstName && (
              <>
                , <span className="brand-text">{firstName}</span>
              </>
            )}
          </>
        }
        description={describePending(pending, overdue)}
        highlights={[
          { label: 'Itens no total', value: formatNumber(items.length) },
          { label: 'Concluídos', value: `${doneShare}%` },
          { label: 'Prazo vencido', value: formatNumber(overdue) },
        ]}
        actions={
          <>
            <NewItemDialog />
            <Tabs value={String(period)} onValueChange={handlePeriodChange}>
              <TabsList aria-label="Período dos números">
                {periodOptions.map((days) => (
                  <TabsTrigger key={days} value={String(days)} className="px-3">
                    {days} dias
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </>
        }
      />

      <OverviewMetrics
        summary={summary}
        series={series}
        period={period}
        pending={pending}
        overdue={overdue}
        total={items.length}
      />

      <PanelGrid>
        <FlowCard series={series} period={period} />
        <StatusCard breakdown={breakdown} />
        <WeekdayCard weekdays={weekdays} />
        <DeadlinesCard deadlines={deadlines} />
        <RecentItemsCard items={items} />
      </PanelGrid>

      <OverviewShortcuts />
    </div>
  );
};
