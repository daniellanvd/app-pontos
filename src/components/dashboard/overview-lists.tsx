import { CalendarClock, Inbox } from 'lucide-react';

import { ListCard } from '@/components/dashboard/list-card';
import { ItemCategoryTile } from '@/components/items/item-category-tile';
import { ItemStatusBadge } from '@/components/items/item-status-badge';
import { formatDate } from '@/lib/format';
import { describeDeadline, type Deadline } from '@/lib/insights';
import type { Item } from '@/lib/items';

const recentLimit = 5;

export const DeadlinesCard = ({ deadlines }: { deadlines: Deadline[] }) => (
  <ListCard
    title="Próximos prazos"
    description="Itens pendentes, do mais urgente."
    empty={{
      icon: CalendarClock,
      title: 'Nenhum prazo pendente',
      description: 'Itens com prazo aparecem aqui até serem concluídos.',
    }}
    rows={deadlines.map(({ item, daysLeft }) => ({
      key: item.id,
      title: item.title,
      subtitle: item.category,
      icon: CalendarClock,
      tone: daysLeft < 0 ? 'danger' : 'brand',
      trailing: (
        <span className={daysLeft < 0 ? 'text-destructive' : undefined}>
          {describeDeadline(daysLeft)}
        </span>
      ),
    }))}
  />
);

export const RecentItemsCard = ({ items }: { items: Item[] }) => (
  <ListCard
    title="Atividade recente"
    description="Os últimos itens cadastrados."
    action={{ href: '/app/itens', label: 'Ver todos' }}
    empty={{
      icon: Inbox,
      title: 'Nenhum item ainda',
      description: 'Crie o primeiro item para ver a atividade aqui.',
    }}
    rows={items.slice(0, recentLimit).map((item) => ({
      key: item.id,
      title: item.title,
      subtitle: `${item.category} · ${formatDate(item.createdAt)}`,
      leading: <ItemCategoryTile category={item.category} size="md" />,
      trailing: <ItemStatusBadge status={item.status} />,
    }))}
  />
);
