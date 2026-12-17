import { EnvironmentBadge } from '@/components/platform/environment-badge';
import { HeaderSearch } from '@/components/platform/header-search';
import { NotificationsMenu } from '@/components/platform/notifications-menu';
import { ThemeToggle } from '@/components/theme-toggle';
import { SidebarTrigger } from '@/components/ui/sidebar';

export const PlatformHeader = () => (
  <header className="page-gutter border-sidebar-border bg-background/70 sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b backdrop-blur-xl">
    <SidebarTrigger aria-label="Abrir ou fechar o menu" className="-ml-1.5" />
    <HeaderSearch />
    <EnvironmentBadge />
    <div className="ml-auto flex items-center gap-1">
      <NotificationsMenu />
      <ThemeToggle />
    </div>
  </header>
);
