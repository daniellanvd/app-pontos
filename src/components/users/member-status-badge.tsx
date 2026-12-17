import { memberStatusLabels, type MemberStatus } from '@/lib/users';
import { cn } from '@/lib/utils';

const statusStyles: Record<MemberStatus, string> = {
  active: 'border-status-done/25 bg-status-done/10 text-status-done',
  pending:
    'border-status-progress/25 bg-status-progress/10 text-status-progress',
  blocked: 'border-border bg-muted text-muted-foreground',
};

export const MemberStatusBadge = ({ status }: { status: MemberStatus }) => (
  <span
    className={cn(
      'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
      statusStyles[status],
    )}
  >
    <span aria-hidden className="size-1.5 rounded-full bg-current" />
    {memberStatusLabels[status]}
  </span>
);
