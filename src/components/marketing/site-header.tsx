import Link from 'next/link';

import { BrandMark } from '@/components/brand-mark';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { landingContent } from '@/config/landing';
import { platformHome } from '@/config/navigation';

const sections = [
  { label: 'Benefícios', href: '#beneficios', visible: true },
  { label: 'Por dentro', href: '#por-dentro', visible: true },
  { label: 'Como funciona', href: '#como-funciona', visible: true },
  {
    label: 'Planos',
    href: '#planos',
    visible: landingContent.pricing.plans.length > 0,
  },
  { label: 'Perguntas', href: '#perguntas', visible: true },
].filter((section) => section.visible);

/** Cabeçalho da página inicial: links soltos, com fundo só depois que a página rola. */
export const SiteHeader = () => (
  <header className="site-header sticky top-0 z-30">
    <div className="mx-auto flex h-16 w-full max-w-6xl items-center gap-6 px-4 sm:px-6">
      <Link href="/" aria-label="Página inicial" className="min-w-0">
        <BrandMark />
      </Link>
      <nav
        aria-label="Seções da página"
        className="text-muted-foreground ml-auto hidden items-center gap-7 text-sm font-medium md:flex"
      >
        {sections.map((section) => (
          <a
            key={section.href}
            href={section.href}
            className="nav-link hover:text-foreground focus-visible:ring-ring/50 rounded-sm outline-none focus-visible:ring-[3px]"
          >
            {section.label}
          </a>
        ))}
      </nav>
      <div className="ml-auto flex shrink-0 items-center gap-1 md:ml-2">
        <ThemeToggle />
        <Button asChild className="rounded-full px-5">
          <Link href={platformHome}>Entrar</Link>
        </Button>
      </div>
    </div>
  </header>
);
