import type { ReactNode } from 'react';

export interface HeroHighlight {
  label: string;
  value: string;
}

interface DashboardHeroProps {
  /** Linha pequena acima do título, como a data de hoje. */
  eyebrow: string;
  title: ReactNode;
  /** Uma frase com o que pede atenção agora. */
  description: string;
  /** Até três números de leitura rápida, que não se repetem nos cards abaixo. */
  highlights?: HeroHighlight[];
  /** Ação principal e período. */
  actions?: ReactNode;
}

/** Faixa de destaque no topo da visão geral, com um degradê leve da marca. */
export const DashboardHero = ({
  eyebrow,
  title,
  description,
  highlights = [],
  actions,
}: DashboardHeroProps) => (
  <section className="hero-panel grid gap-6 p-6 @3xl:grid-cols-[minmax(0,1fr)_auto] @3xl:items-end @3xl:p-8">
    <div className="grid gap-5">
      <div className="grid gap-2">
        <p className="page-eyebrow">{eyebrow}</p>
        <h1 className="text-3xl font-semibold text-balance @3xl:text-4xl">
          {title}
        </h1>
        <p className="text-muted-foreground max-w-xl text-pretty">
          {description}
        </p>
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-2">{actions}</div>
      )}
    </div>
    {highlights.length > 0 && (
      <dl className="grid grid-cols-3 gap-2.5 @3xl:gap-3">
        {highlights.map(({ label, value }) => (
          <div
            key={label}
            className="hero-chip grid min-w-0 content-between gap-1.5 px-3.5 py-3 @3xl:min-w-28 @3xl:px-4 @3xl:py-3.5"
          >
            <dt className="text-muted-foreground text-xs leading-tight">
              {label}
            </dt>
            <dd className="text-2xl leading-none font-semibold tabular-nums">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    )}
  </section>
);
