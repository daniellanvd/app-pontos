'use client';

import { ListChecks, Plus, Settings } from 'lucide-react';

import { useCan } from '@/components/access-provider';
import { NewItemDialog } from '@/components/items/new-item-dialog';
import { ShortcutButton, ShortcutLink } from '@/components/ui/shortcut-card';

const itemsShortcut = {
  title: 'Ver todos os itens',
  description: 'Busque, filtre e ordene a lista completa.',
  href: '/app/itens',
  icon: ListChecks,
};

const servicesShortcut = {
  title: 'Conectar serviços',
  description: 'Login, banco de dados e e-mail.',
  href: '/app/configuracoes/servicos',
  icon: Settings,
};

export const OverviewShortcuts = () => {
  const canManageSettings = useCan('settings.manage');
  const shortcuts = canManageSettings
    ? [itemsShortcut, servicesShortcut]
    : [itemsShortcut];

  return (
    <section aria-label="Atalhos" className="grid gap-4 @2xl:grid-cols-3">
      <NewItemDialog>
        <ShortcutButton
          icon={Plus}
          title="Novo item"
          description="Cadastre em poucos segundos."
          isHighlighted
        />
      </NewItemDialog>
      {shortcuts.map((shortcut) => (
        <ShortcutLink key={shortcut.href} {...shortcut} />
      ))}
    </section>
  );
};
