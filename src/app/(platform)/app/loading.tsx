import { OverviewSkeleton } from '@/components/dashboard/overview-skeleton';

export default function PlatformLoading() {
  return (
    <div role="status" aria-label="Carregando">
      <OverviewSkeleton />
    </div>
  );
}
