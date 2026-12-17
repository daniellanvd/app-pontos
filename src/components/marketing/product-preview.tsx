import { DashboardPreview } from '@/components/marketing/dashboard-preview';
import { SectionHeading } from '@/components/marketing/section-heading';
import { landingContent } from '@/config/landing';

/** O painel de verdade, grande, sob um foco de luz, endireitando conforme a página rola. */
export const ProductPreview = () => {
  const { preview } = landingContent;

  return (
    <section
      id="por-dentro"
      className="relative scroll-mt-24 overflow-x-clip py-20 lg:py-28"
    >
      <div aria-hidden className="spot-beam" />
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-4 sm:px-6 lg:gap-20">
        <SectionHeading
          align="center"
          eyebrow={preview.eyebrow}
          title={preview.title}
          subtitle={preview.subtitle}
        />
        <DashboardPreview />
      </div>
    </section>
  );
};
