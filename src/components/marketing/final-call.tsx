import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';

import { DotField } from '@/components/motion/dot-field';
import { Button } from '@/components/ui/button';
import { landingContent } from '@/config/landing';
import { getProject } from '@/server/queries/project';

/** Fecho da página: um bloco inteiro na cor do projeto, com o convite em letras grandes. */
export const FinalCall = async () => {
  const { contactEmail } = await getProject();
  const { finalCall } = landingContent;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6 lg:pb-28">
      <div
        data-reveal
        className="brand-surface grain relative isolate grid gap-10 overflow-hidden rounded-4xl px-6 py-16 sm:px-12 sm:py-20 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-end lg:px-16 lg:py-24"
      >
        <DotField className="-z-10" />
        <div aria-hidden className="cta-rings -z-10" />
        <div className="relative z-10 grid gap-5">
          <h2 className="text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.02] font-semibold text-balance">
            {finalCall.title}
          </h2>
          <p className="max-w-xl text-lg text-pretty opacity-85 sm:text-xl">
            {finalCall.subtitle}
          </p>
        </div>
        <div className="relative z-10 grid justify-items-start gap-5 lg:justify-items-end">
          <span data-magnetic>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="arrow-nudge bg-primary-foreground text-primary hover:bg-primary-foreground/90 h-14 rounded-full px-9 text-base"
            >
              <Link href={finalCall.action.href}>
                {finalCall.action.label}
                <ArrowRight />
              </Link>
            </Button>
          </span>
          {contactEmail && (
            <a
              href={`mailto:${contactEmail}`}
              className="focus-visible:ring-primary-foreground/60 inline-flex items-center gap-2 rounded-sm font-medium break-all underline-offset-4 opacity-85 outline-none hover:underline hover:opacity-100 focus-visible:ring-[3px]"
            >
              <Mail aria-hidden className="size-4 shrink-0" />
              {contactEmail}
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
