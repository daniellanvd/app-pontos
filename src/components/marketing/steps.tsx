import { SectionHeading } from '@/components/marketing/section-heading';
import { landingContent } from '@/config/landing';
import { cycleIndex, revealDelay } from '@/lib/motion';

export const Steps = () => {
  const { steps } = landingContent;

  return (
    <section
      id="como-funciona"
      className="mx-auto grid w-full max-w-6xl scroll-mt-24 gap-12 px-4 py-20 sm:px-6 lg:gap-16 lg:py-28"
    >
      <SectionHeading
        eyebrow={steps.eyebrow}
        title={steps.title}
        subtitle={steps.subtitle}
      />
      <div className="relative">
        <div
          aria-hidden
          className="bg-border absolute inset-x-0 top-0 hidden h-px md:block"
        >
          <span className="step-track bg-primary block h-full" />
        </div>
        <ol className="grid gap-10 md:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] md:gap-10">
          {steps.items.map((step, index) => {
            const number = String(index + 1).padStart(2, '0');
            return (
              <li
                key={step.title}
                data-reveal
                style={{ ...revealDelay(index, 140), ...cycleIndex(index) }}
                className="relative grid content-start gap-6 border-t pt-8 md:border-t-0 md:pt-12"
              >
                <span
                  aria-hidden
                  className="step-node bg-primary absolute top-0 left-0 hidden size-2.5 rounded-full md:block"
                />
                <span
                  aria-hidden
                  className="font-heading relative w-fit text-[clamp(4.5rem,10vw,7.5rem)] leading-[0.85] font-semibold tracking-tighter tabular-nums"
                >
                  <span className="text-outline">{number}</span>
                  <span className="step-fill brand-text absolute inset-0">
                    {number}
                  </span>
                </span>
                <div className="grid gap-2">
                  <h3 className="text-xl font-semibold sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground max-w-xs leading-relaxed text-pretty">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
