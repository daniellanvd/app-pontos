import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

const rowKeys = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const nameWidths = ['w-48', 'w-36', 'w-56', 'w-40'];

/** Tabela padrão enquanto a página carrega: busca, filtros e linhas sem os dados. */
export const DataTableLoading = () => (
  <Card className="gap-0 overflow-hidden py-0">
    <div className="flex flex-col gap-2 border-b p-4 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-1 flex-wrap items-center gap-2">
        <Skeleton className="h-9 w-full md:max-w-xs" />
        <Skeleton className="h-9 w-full md:w-[190px]" />
        <Skeleton className="h-9 w-full md:w-[190px]" />
      </div>
      <Skeleton className="h-9 w-28" />
    </div>
    <div>
      <div className="bg-muted/50 flex h-10 items-center gap-6 border-b px-5">
        <Skeleton className="h-3 w-16" />
        <Skeleton className="ml-auto hidden h-3 w-16 sm:block" />
        <Skeleton className="hidden h-3 w-20 md:block" />
        <Skeleton className="h-3 w-12" />
      </div>
      {rowKeys.map((key, index) => (
        <div
          key={key}
          className="flex h-14 items-center gap-6 border-b px-5 last:border-b-0"
        >
          <Skeleton className="size-8 shrink-0 rounded-lg" />
          <Skeleton
            className={`-ml-3 h-4 max-w-[45%] ${nameWidths[index % nameWidths.length]}`}
          />
          <Skeleton className="ml-auto hidden h-5 w-24 rounded-full sm:block" />
          <Skeleton className="hidden h-4 w-20 md:block" />
          <Skeleton className="h-4 w-12" />
        </div>
      ))}
    </div>
  </Card>
);
