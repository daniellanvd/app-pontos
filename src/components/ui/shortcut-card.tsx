import type { ComponentProps } from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

import { IconTile } from '@/components/ui/icon-tile';

interface ShortcutContentProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Usa a cor da marca no ícone. Reserve para um atalho por grupo. */
  isHighlighted?: boolean;
}

const shortcutClass =
  'surface surface-interactive focus-visible:ring-ring/50 flex items-center gap-4 p-4 text-left outline-none focus-visible:ring-[3px]';

const ShortcutContent = ({
  icon,
  title,
  description,
  isHighlighted = false,
}: ShortcutContentProps) => (
  <>
    <IconTile icon={icon} size="lg" tone={isHighlighted ? 'solid' : 'brand'} />
    <span className="grid gap-0.5">
      <span className="text-sm font-medium">{title}</span>
      <span className="text-muted-foreground text-xs">{description}</span>
    </span>
  </>
);

interface ShortcutLinkProps extends ShortcutContentProps {
  href: string;
}

export const ShortcutLink = ({ href, ...content }: ShortcutLinkProps) => (
  <Link href={href} className={shortcutClass}>
    <ShortcutContent {...content} />
  </Link>
);

type ShortcutButtonProps = ShortcutContentProps &
  Omit<ComponentProps<'button'>, 'title' | 'children' | 'className'>;

export const ShortcutButton = ({
  icon,
  title,
  description,
  isHighlighted,
  ...props
}: ShortcutButtonProps) => (
  <button type="button" className={shortcutClass} {...props}>
    <ShortcutContent
      icon={icon}
      title={title}
      description={description}
      isHighlighted={isHighlighted}
    />
  </button>
);
