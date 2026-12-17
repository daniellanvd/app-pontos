import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
}

export const Section = ({ id, title, description, children }: SectionProps) => (
  <section aria-labelledby={id} className="grid gap-4">
    <div className="grid gap-1">
      <h2 id={id} className="text-xl font-semibold">
        {title}
      </h2>
      <p className="text-muted-foreground max-w-2xl text-sm">{description}</p>
    </div>
    {children}
  </section>
);

interface SampleProps {
  label: string;
  children: ReactNode;
}

export const Sample = ({ label, children }: SampleProps) => (
  <div className="grid gap-2">
    <p className="text-muted-foreground text-xs font-medium">{label}</p>
    <div className="flex flex-wrap items-center gap-2">{children}</div>
  </div>
);
