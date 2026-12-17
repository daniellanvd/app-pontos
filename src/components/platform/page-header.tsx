import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: ReactNode;
  /** Rótulo pequeno acima do título. */
  eyebrow?: string;
  description?: ReactNode;
  actions?: ReactNode;
}

export const PageHeader = ({
  title,
  eyebrow,
  description,
  actions,
}: PageHeaderProps) => (
  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
    <div className="grid gap-1.5">
      {eyebrow && <p className="page-eyebrow">{eyebrow}</p>}
      <h1 className="text-2xl font-semibold text-balance sm:text-3xl">
        {title}
      </h1>
      {description && (
        <p className="text-muted-foreground max-w-2xl text-pretty">
          {description}
        </p>
      )}
    </div>
    {actions && (
      <div className="flex flex-wrap items-center gap-2">{actions}</div>
    )}
  </div>
);
