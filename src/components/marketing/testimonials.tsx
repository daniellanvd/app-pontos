import { Quote } from 'lucide-react';

import { SectionHeading } from '@/components/marketing/section-heading';
import { landingContent } from '@/config/landing';
import { revealDelay } from '@/lib/motion';

export const Testimonials = () => {
  const { testimonials } = landingContent;
  if (testimonials.items.length === 0) {
    return null;
  }

  return (
    <section
      id="depoimentos"
      className="mx-auto grid w-full max-w-6xl scroll-mt-24 gap-12 px-4 py-20 sm:px-6 lg:gap-16 lg:py-28"
    >
      <SectionHeading
        eyebrow={testimonials.eyebrow}
        title={testimonials.title}
      />
      <ul className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(18rem,1fr))]">
        {testimonials.items.map((testimonial, index) => (
          <li
            key={testimonial.name}
            data-reveal
            style={revealDelay(index, 120)}
          >
            <figure
              data-spotlight
              className="surface grid h-full content-between gap-8 rounded-3xl p-7 sm:p-8"
            >
              <div className="grid gap-5">
                <Quote
                  aria-hidden
                  className="text-brand-ink size-8 fill-current opacity-40"
                />
                <blockquote className="text-lg leading-relaxed text-pretty sm:text-xl">
                  {testimonial.quote}
                </blockquote>
              </div>
              <figcaption className="flex items-center gap-3 text-sm">
                <span
                  aria-hidden
                  className="bg-brand-soft text-brand-ink grid size-10 shrink-0 place-items-center rounded-full font-semibold"
                >
                  {testimonial.name.charAt(0)}
                </span>
                <span className="grid gap-0.5">
                  <span className="font-medium">{testimonial.name}</span>
                  <span className="text-muted-foreground">
                    {testimonial.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
};
