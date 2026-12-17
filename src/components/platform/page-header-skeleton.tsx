import { Skeleton } from '@/components/ui/skeleton';

/** Topo da página enquanto carrega, com as mesmas medidas do PageHeader. */
export const PageHeaderSkeleton = () => (
  <div className="grid gap-1.5">
    <Skeleton className="my-0.5 h-3 w-24" />
    <Skeleton className="my-1 h-6 w-44 sm:h-7" />
    <Skeleton className="my-1 h-4 w-96 max-w-full" />
  </div>
);
