import type { CSSProperties } from 'react';
import Link from 'next/link';

import { BrandMark } from '@/components/brand-mark';
import { landingContent } from '@/config/landing';
import { platformHome } from '@/config/navigation';
import { getProject } from '@/server/queries/project';

interface FooterLink {
  label: string;
  href: string;
}

const pageLinks: FooterLink[] = [
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Por dentro', href: '#por-dentro' },
  { label: 'Como funciona', href: '#como-funciona' },
  ...(landingContent.pricing.plans.length > 0
    ? [{ label: 'Planos', href: '#planos' }]
    : []),
  { label: 'Perguntas', href: '#perguntas' },
];

const accessLinks: FooterLink[] = [
  { label: 'Entrar no painel', href: platformHome },
];

const FooterColumn = ({
  title,
  links,
}: {
  title: string;
  links: FooterLink[];
}) => (
  <div className="grid content-start gap-3">
    <p className="text-sm font-medium">{title}</p>
    <ul className="text-muted-foreground grid gap-2 text-sm">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="hover:text-foreground transition-colors"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export const SiteFooter = async () => {
  const project = await getProject();

  return (
    <footer className="overflow-hidden border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="grid content-start gap-3">
          <BrandMark />
          <p className="text-muted-foreground max-w-xs text-sm text-pretty">
            {project.tagline}
          </p>
        </div>
        <FooterColumn title="Nesta página" links={pageLinks} />
        <FooterColumn title="Acesso" links={accessLinks} />
        {project.contactEmail && (
          <div className="grid content-start gap-3">
            <p className="text-sm font-medium">Contato</p>
            <a
              href={`mailto:${project.contactEmail}`}
              className="text-muted-foreground hover:text-foreground text-sm break-all transition-colors"
            >
              {project.contactEmail}
            </a>
          </div>
        )}
      </div>
      <p
        aria-hidden
        data-pointer
        style={{ '--chars': project.name.length } as CSSProperties}
        className="wordmark font-heading px-4 pb-[0.16em] text-center font-semibold tracking-tighter whitespace-nowrap select-none"
      >
        {project.name}
      </p>
      <div className="border-t">
        <p className="text-muted-foreground mx-auto w-full max-w-6xl px-4 py-5 text-xs sm:px-6">
          © {new Date().getFullYear()} {project.name}. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
};
