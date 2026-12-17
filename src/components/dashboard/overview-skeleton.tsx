import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

const metricKeys = ['new', 'done', 'time', 'pending'];

const panels = [
  { key: 'flow', isList: false, className: '@2xl:col-span-2 @5xl:col-span-8' },
  { key: 'status', isList: false, className: '@5xl:col-span-4' },
  { key: 'weekday', isList: false, className: '@5xl:col-span-4' },
  { key: 'deadlines', isList: true, className: '@5xl:col-span-4' },
  { key: 'recent', isList: true, className: '@5xl:col-span-4' },
];

const listRowKeys = ['a', 'b', 'c', 'd', 'e'];

const MetricSkeleton = () => (
  <Card className="gap-0 overflow-hidden py-0">
    <CardContent className="grid gap-4 p-5 pb-3">
      <div className="flex items-center gap-3">
        <Skeleton className="size-9 rounded-lg" />
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="grid gap-2.5">
        <Skeleton className="h-[1.875rem] w-20" />
        <Skeleton className="h-5 w-36" />
      </div>
    </CardContent>
    <div className="flex h-14 flex-col justify-end px-5 pb-5">
      <Skeleton className="h-6 w-full" />
    </div>
  </Card>
);

const ListRowsSkeleton = () => (
  <div className="grid h-56 content-between">
    {listRowKeys.map((key) => (
      <div key={key} className="flex items-center gap-3">
        <Skeleton className="size-9 shrink-0 rounded-lg" />
        <div className="grid flex-1 gap-1.5">
          <Skeleton className="h-3.5 w-2/3" />
          <Skeleton className="h-3 w-1/3" />
        </div>
      </div>
    ))}
  </div>
);

interface PanelSkeletonProps {
  className: string;
  /** Linhas de lista no lugar da área de gráfico. */
  isList: boolean;
}

const PanelSkeleton = ({ className, isList }: PanelSkeletonProps) => (
  <Card className={cn('gap-4', className)}>
    <CardHeader className="gap-2">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-4 w-56 max-w-full" />
    </CardHeader>
    <CardContent>
      {isList ? (
        <ListRowsSkeleton />
      ) : (
        <Skeleton className="h-56 w-full rounded-lg" />
      )}
    </CardContent>
  </Card>
);

/** Visão geral enquanto carrega: os mesmos cartões, na mesma grade, sem os dados. */
export const OverviewSkeleton = () => (
  <div className="@container grid gap-6">
    <div className="surface grid gap-5 rounded-2xl p-6 @3xl:p-8">
      <div className="grid gap-2">
        <Skeleton className="h-3 w-40" />
        <Skeleton className="my-1 h-8 w-64 max-w-full" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Skeleton className="h-9 w-28" />
        <Skeleton className="h-9 w-52" />
      </div>
    </div>
    <div className="grid gap-4 @md:grid-cols-2 @5xl:grid-cols-4">
      {metricKeys.map((key) => (
        <MetricSkeleton key={key} />
      ))}
    </div>
    <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-12">
      {panels.map(({ key, className, isList }) => (
        <PanelSkeleton key={key} className={className} isList={isList} />
      ))}
    </div>
  </div>
);
