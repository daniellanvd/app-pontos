import { SectionHeading } from '@/components/marketing/section-heading';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { landingContent } from '@/config/landing';
import { revealDelay } from '@/lib/motion';

export const Faq = () => {
  const { faq } = landingContent;

  return (
    <section
      id="perguntas"
      className="mx-auto grid w-full max-w-6xl scroll-mt-24 gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <SectionHeading
          align="start"
          eyebrow={faq.eyebrow}
          title={faq.title}
          subtitle={faq.subtitle}
        />
      </div>
      <Accordion
        type="single"
        collapsible
        defaultValue={faq.items[0]?.question}
        className="border-t"
      >
        {faq.items.map((item, index) => (
          <AccordionItem
            key={item.question}
            value={item.question}
            data-reveal
            style={revealDelay(index, 70)}
            className="last:border-b"
          >
            <AccordionTrigger className="py-6 text-lg hover:no-underline sm:text-xl">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground max-w-prose pb-6 text-base leading-relaxed text-pretty">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
};
