import { BenefitVisual } from '@/components/marketing/benefit-visual';
import {
  BenefitsShowcase,
  type ShowcaseItem,
} from '@/components/marketing/benefits-showcase';
import { SectionHeading } from '@/components/marketing/section-heading';
import { landingContent } from '@/config/landing';
import { getLandingSample } from '@/lib/landing-sample';

export const Benefits = () => {
  const { benefits } = landingContent;
  const sample = getLandingSample();
  const items: ShowcaseItem[] = benefits.items.map(
    ({ icon: Icon, title, description, visual }) => ({
      id: title,
      title,
      description,
      icon: <Icon aria-hidden className="size-5" />,
      visual: visual ? (
        <BenefitVisual kind={visual} sample={sample} />
      ) : (
        <span className="brand-surface brand-glow grid size-24 place-items-center rounded-3xl">
          <Icon aria-hidden className="size-10" />
        </span>
      ),
    }),
  );

  return (
    <section
      id="beneficios"
      className="mx-auto grid w-full max-w-6xl scroll-mt-24 gap-12 px-4 py-20 sm:px-6 lg:gap-16 lg:py-28"
    >
      <SectionHeading
        eyebrow={benefits.eyebrow}
        title={benefits.title}
        subtitle={benefits.subtitle}
      />
      <BenefitsShowcase items={items} />
    </section>
  );
};
