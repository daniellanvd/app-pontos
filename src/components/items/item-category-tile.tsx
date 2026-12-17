import {
  Headset,
  ShoppingBag,
  Tag,
  Truck,
  Wallet,
  type LucideIcon,
} from 'lucide-react';

import { IconTile, type IconTileTone } from '@/components/ui/icon-tile';

const categoryIcons: Record<string, LucideIcon> = {
  Atendimento: Headset,
  Financeiro: Wallet,
  Operação: Truck,
  Vendas: ShoppingBag,
};

interface ItemCategoryTileProps {
  category: string;
  tone?: IconTileTone;
  size?: 'sm' | 'md';
}

/** Ícone da categoria de um item. Categoria sem ícone próprio usa a etiqueta. */
export const ItemCategoryTile = ({
  category,
  tone = 'neutral',
  size = 'sm',
}: ItemCategoryTileProps) => (
  <IconTile icon={categoryIcons[category] ?? Tag} tone={tone} size={size} />
);
