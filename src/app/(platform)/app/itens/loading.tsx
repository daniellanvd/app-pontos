import { DataTableLoading } from '@/components/data-table/data-table-loading';
import { PageHeaderSkeleton } from '@/components/platform/page-header-skeleton';

export default function ItemsLoading() {
  return (
    <div role="status" aria-label="Carregando" className="grid gap-6">
      <PageHeaderSkeleton />
      <DataTableLoading />
    </div>
  );
}
