'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Mail,
  Palette,
  Plug,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
  Users,
  type LucideIcon,
} from 'lucide-react';

import { usePermissions } from '@/components/access-provider';
import type { Permission } from '@/lib/access';
import { cn } from '@/lib/utils';

interface SettingsLink {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Só aparece para quem tem esta permissão. Sem ela, aparece para todos. */
  permission?: Permission;
}

const settingsLinks: SettingsLink[] = [
  {
    title: 'Projeto',
    href: '/app/configuracoes',
    icon: SlidersHorizontal,
    permission: 'settings.manage',
  },
  {
    title: 'Aparência',
    href: '/app/configuracoes/aparencia',
    icon: Palette,
    permission: 'settings.manage',
  },
  {
    title: 'E-mail',
    href: '/app/configuracoes/email',
    icon: Mail,
    permission: 'settings.manage',
  },
  {
    title: 'Serviços',
    href: '/app/configuracoes/servicos',
    icon: Plug,
    permission: 'settings.manage',
  },
  {
    title: 'Usuários',
    href: '/app/configuracoes/usuarios',
    icon: Users,
    permission: 'users.manage',
  },
  {
    title: 'Papéis',
    href: '/app/configuracoes/papeis',
    icon: ShieldCheck,
    permission: 'users.manage',
  },
  {
    title: 'Minha conta',
    href: '/app/configuracoes/conta',
    icon: UserRound,
  },
];

/** Submenu das configurações: lista à esquerda no computador, faixa rolável no celular. */
export const SettingsNav = () => {
  const pathname = usePathname();
  const permissions = usePermissions();
  const currentRef = useRef<HTMLAnchorElement>(null);

  // No celular a lista rola para o lado. A seção aberta precisa ficar à vista.
  useEffect(() => {
    currentRef.current?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [pathname]);

  const links = settingsLinks.filter(
    ({ permission }) => !permission || permissions.includes(permission),
  );

  return (
    <nav
      aria-label="Seções das configurações"
      className="-mx-1 overflow-x-auto px-1"
    >
      <ul className="flex gap-1 lg:flex-col">
        {links.map(({ title, href, icon: Icon }) => {
          const isCurrent = pathname === href;
          return (
            <li key={href} className="shrink-0">
              <Link
                href={href}
                ref={isCurrent ? currentRef : undefined}
                aria-current={isCurrent ? 'page' : undefined}
                className={cn(
                  'flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition-colors outline-none',
                  'focus-visible:ring-ring/50 focus-visible:ring-[3px]',
                  isCurrent
                    ? 'bg-active-soft text-brand-ink'
                    : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
                )}
              >
                <Icon aria-hidden className="size-4" />
                {title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
