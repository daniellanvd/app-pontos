import { Fragment, type CSSProperties } from 'react';
import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';

import { HeroScene } from '@/components/marketing/hero-scene';
import { Highlights } from '@/components/marketing/highlights';
import { DotField } from '@/components/motion/dot-field';
import { Button } from '@/components/ui/button';
import { landingContent } from '@/config/landing';
import { getLandingSample } from '@/lib/landing-sample';

/** Posição do elemento na sequência de entrada do topo. */
const order = (position: number) => ({ '--order': position }) as CSSProperties;

export const Hero = () => {
  const { hero } = landingContent;
  const titleWords = hero.title.split(' ').filter(Boolean);
  const afterTitle = titleWords.length + 1;

  return (
    <section data-tilt className="relative overflow-x-clip">
      <div aria-hidden className="aurora">
        <span />
        <span />
        <span />
      </div>
      <DotField className="dot-fade text-primary -z-10" />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 pt-12 pb-20 sm:px-6 sm:pt-16 lg:min-h-[calc(100svh-11rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:py-14">
        <div className="grid justify-items-start gap-7">
          <p
            style={order(0)}
            className="hero-fade text-brand-ink inline-flex items-center gap-2.5 text-sm font-medium"
          >
            <span aria-hidden className="relative flex size-2">
              <span className="bg-primary absolute inline-flex size-full animate-ping rounded-full opacity-60" />
              <span className="bg-primary relative inline-flex size-2 rounded-full" />
            </span>
            {hero.eyebrow}
          </p>
          <h1 className="text-[clamp(2.6rem,5.4vw+0.4rem,4.75rem)] leading-[1.02] font-semibold text-balance">
            {titleWords.map((word, index) => (
              <Fragment key={`${word}-${index}`}>
                <span className="hero-line">
                  <span style={order(index + 1)}>{word}</span>
                </span>{' '}
              </Fragment>
            ))}
            <span className="hero-line">
              <span
                style={order(afterTitle)}
                className="brand-text brand-shimmer"
              >
                {hero.highlight}
              </span>
            </span>
          </h1>
          <p
            style={order(afterTitle + 2)}
            className="hero-fade text-muted-foreground max-w-xl text-lg leading-relaxed text-pretty sm:text-xl"
          >
            {hero.subtitle}
          </p>
          <div
            style={order(afterTitle + 4)}
            className="hero-fade flex flex-wrap items-center gap-x-7 gap-y-4 pt-1"
          >
            <span data-magnetic>
              <Button
                asChild
                size="lg"
                className="sheen arrow-nudge h-13 rounded-full px-8 text-base"
              >
                <Link href={hero.primaryAction.href}>
                  {hero.primaryAction.label}
                  <ArrowRight />
                </Link>
              </Button>
            </span>
            <a
              href={hero.secondaryAction.href}
              className="nav-link focus-visible:ring-ring/50 inline-flex items-center gap-2 rounded-sm font-medium outline-none focus-visible:ring-[3px]"
            >
              {hero.secondaryAction.label}
              <ArrowDown aria-hidden className="size-4" />
            </a>
          </div>
          {hero.note && (
            <p
              style={order(afterTitle + 5)}
              className="hero-fade text-muted-foreground text-sm"
            >
              {hero.note}
            </p>
          )}
        </div>
        <div className="hero-drift">
          <HeroScene sample={getLandingSample()} />
        </div>
      </div>
      <div className="relative">
        <div aria-hidden className="horizon" />
        <Highlights />
      </div>
    </section>
  );
};
