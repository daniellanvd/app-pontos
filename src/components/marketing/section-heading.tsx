import { Fragment, type CSSProperties } from 'react';

import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /**
   * `split` põe o título à esquerda e o subtítulo à direita. `center`
   * centraliza tudo. `start` empilha à esquerda, para colunas estreitas.
   */
  align?: 'split' | 'center' | 'start';
}

const wordAt = (index: number) => ({ '--w': index }) as CSSProperties;

const layouts = {
  split:
    'gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end lg:gap-16',
  center: 'mx-auto max-w-3xl justify-items-center gap-5 text-center',
  start: 'max-w-xl gap-5',
};

/**
 * Abertura de cada seção da página inicial. As palavras do título acendem uma
 * a uma conforme a página rola.
 */
export const SectionHeading = ({
  eyebrow,
  title,
  subtitle,
  align = 'split',
}: SectionHeadingProps) => (
  <div data-reveal className={cn('grid', layouts[align])}>
    <div
      className={cn('grid gap-5', align === 'center' && 'justify-items-center')}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2
        className={cn(
          'lit-words text-4xl leading-[1.04] font-semibold text-balance sm:text-5xl',
          align !== 'start' && 'lg:text-6xl',
        )}
      >
        {title
          .split(' ')
          .filter(Boolean)
          .map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <span style={wordAt(index)}>{word}</span>{' '}
            </Fragment>
          ))}
      </h2>
    </div>
    {subtitle && (
      <p className="text-muted-foreground text-lg text-pretty lg:pb-1.5 lg:text-xl">
        {subtitle}
      </p>
    )}
  </div>
);
