import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

import { SectionHeading } from '@/components/marketing/section-heading';
import { Button } from '@/components/ui/button';
import { landingContent } from '@/config/landing';
import { revealDelay } from '@/lib/motion';
import { cn } from '@/lib/utils';

export const Pricing = () => {
  const { pricing } = landingContent;
  if (pricing.plans.length === 0) {
    return null;
  }

  return (
    <section
      id="planos"
      className="mx-auto grid w-full max-w-6xl scroll-mt-24 gap-12 px-4 py-20 sm:px-6 lg:gap-16 lg:py-28"
    >
      <SectionHeading
        eyebrow={pricing.eyebrow}
        title={pricing.title}
        subtitle={pricing.subtitle}
      />
      <ul className="grid w-full gap-4 md:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))]">
        {pricing.plans.map((plan, index) => (
          <li
            key={plan.name}
            data-reveal
            data-spotlight
            style={revealDelay(index, 120)}
            className={cn(
              'surface grid content-start gap-8 rounded-3xl p-7 sm:p-8',
              plan.featured && 'spin-border border-primary/40 shadow-glow',
            )}
          >
            <div className="grid gap-2">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                {plan.featured && (
                  <span className="brand-surface rounded-full px-3 py-1 text-xs font-medium">
                    Recomendado
                  </span>
                )}
              </div>
              <p className="text-muted-foreground text-pretty">
                {plan.description}
              </p>
            </div>
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-heading text-5xl leading-none font-semibold tracking-tight tabular-nums">
                {plan.price}
              </span>
              <span className="text-muted-foreground text-sm">
                {plan.period}
              </span>
            </p>
            <Button
              asChild
              variant={plan.featured ? 'default' : 'outline'}
              className="arrow-nudge h-12 rounded-full text-base"
            >
              <Link href={plan.action.href}>
                {plan.action.label}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <ul className="grid gap-3 border-t pt-7">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="bg-brand-soft text-brand-ink mt-0.5 grid size-5 shrink-0 place-items-center rounded-full"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
};
