import { ListChecks, Timer } from 'lucide-react';
import { AreaChart } from '@/components/charts/area-chart';
import { BarChart } from '@/components/charts/bar-chart';
import { chartColors } from '@/components/charts/chart-theme';
import { DonutChart } from '@/components/charts/donut-chart';
import { Sparkline } from '@/components/charts/sparkline';
import { DashboardHero } from '@/components/dashboard/dashboard-hero';
import { MetricCard } from '@/components/dashboard/metric-card';
import { Button } from '@/components/ui/button';
import { Trend } from '@/components/dashboard/trend';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Section } from '@/components/design-system/section';

const sampleWeek = [
  { label: 'Seg', criados: 4, concluidos: 2 },
  { label: 'Ter', criados: 6, concluidos: 5 },
  { label: 'Qua', criados: 5, concluidos: 4 },
  { label: 'Qui', criados: 8, concluidos: 6 },
  { label: 'Sex', criados: 7, concluidos: 8 },
  { label: 'Sáb', criados: 3, concluidos: 4 },
  { label: 'Dom', criados: 2, concluidos: 2 },
];

const sampleSeries = [
  { key: 'criados', label: 'Criados', color: chartColors.primary },
  { key: 'concluidos', label: 'Concluídos', color: chartColors.accent },
];

const sampleSlices = [
  { key: 'open', label: 'Abertos', value: 9, color: chartColors.open },
  {
    key: 'progress',
    label: 'Em andamento',
    value: 6,
    color: chartColors.progress,
  },
  { key: 'done', label: 'Concluídos', value: 20, color: chartColors.done },
];

const sampleTotal = sampleSlices.reduce((sum, slice) => sum + slice.value, 0);

export const DataDisplay = () => (
  <>
    <Section
      id="ds-superficies"
      title="Superfícies"
      description="Quatro classes resolvem quase toda tela e se adaptam sozinhas ao estilo limpo, degradê ou vidro."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface grid gap-1 rounded-2xl p-5">
          <p className="font-medium">surface</p>
          <p className="text-muted-foreground text-sm">
            Painel com a aparência de card.
          </p>
        </div>
        <div className="surface surface-interactive grid gap-1 rounded-2xl p-5">
          <p className="font-medium">surface-interactive</p>
          <p className="text-muted-foreground text-sm">
            Painel clicável. Passe o cursor.
          </p>
        </div>
        <div className="brand-surface brand-glow grid gap-1 rounded-2xl p-5">
          <p className="font-medium">brand-surface</p>
          <p className="text-sm opacity-85">Destaque com a cor da marca.</p>
        </div>
        <div className="surface grid gap-1 rounded-2xl p-5">
          <p className="brand-text text-2xl font-semibold">brand-text</p>
          <p className="text-muted-foreground text-sm">
            Trecho de título em destaque.
          </p>
        </div>
      </div>
    </Section>

    <Section
      id="ds-numeros"
      title="Números e gráficos"
      description="Os valores abaixo são de exemplo. Nas telas, todo número vem de um cálculo sobre os dados."
    >
      <div className="@container">
        <DashboardHero
          eyebrow="Faixa de destaque"
          title="Bom dia, Ana"
          description="3 itens pendentes, nenhum com prazo vencido."
          highlights={[
            { label: 'Itens no total', value: '84' },
            { label: 'Concluídos', value: '85%' },
            { label: 'Prazo vencido', value: '0' },
          ]}
          actions={<Button>Ação principal</Button>}
        />
      </div>
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-12">
          <MetricCard
            label="Itens concluídos"
            value="27"
            icon={ListChecks}
            featured
            detail={
              <>
                <Trend change={12} />
                <span>contra a semana anterior</span>
              </>
            }
            visual={
              <Sparkline
                values={sampleWeek.map((day) => day.concluidos)}
                className="h-14"
              />
            }
          />
          <MetricCard
            label="Tempo médio"
            value="2,4 dias"
            icon={Timer}
            tone="accent"
            detail={
              <>
                <Trend change={-9} lowerIsBetter />
                <span>contra a semana anterior</span>
              </>
            }
            visual={
              <Sparkline
                values={sampleWeek.map((day) => day.criados)}
                className="text-chart-2 h-14"
              />
            }
          />
        </div>
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Área</CardTitle>
            <CardDescription>Evolução ao longo do tempo.</CardDescription>
          </CardHeader>
          <CardContent>
            <AreaChart data={sampleWeek} series={sampleSeries} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Rosca</CardTitle>
            <CardDescription>Partes de um total.</CardDescription>
          </CardHeader>
          <CardContent>
            <DonutChart slices={sampleSlices}>
              <span className="text-3xl font-semibold tabular-nums">
                {sampleTotal}
              </span>
              <span className="text-muted-foreground text-xs">itens</span>
            </DonutChart>
          </CardContent>
        </Card>
        <Card className="lg:col-span-12">
          <CardHeader>
            <CardTitle>Barras</CardTitle>
            <CardDescription>
              Comparação entre categorias. A maior fica em destaque.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <BarChart
              label="Criados"
              data={sampleWeek.map((day) => ({
                label: day.label,
                value: day.criados,
              }))}
            />
          </CardContent>
        </Card>
      </div>
    </Section>
  </>
);
