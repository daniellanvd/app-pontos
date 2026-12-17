import type { Metadata } from 'next';

import { Controls } from '@/components/design-system/controls';
import { DataDisplay } from '@/components/design-system/data-display';
import { Foundations } from '@/components/design-system/foundations';
import { States } from '@/components/design-system/states';
import { PageHeader } from '@/components/platform/page-header';

export const metadata: Metadata = { title: 'Design system' };

export default function DesignSystemPage() {
  return (
    <>
      <PageHeader
        eyebrow="Projeto"
        title="Design system"
        description="As cores, a tipografia e os componentes padrão deste projeto. Toda tela nova é montada com o que está aqui. As regras completas ficam no arquivo DESIGN.md."
      />
      <div className="grid gap-10">
        <Foundations />
        <Controls />
        <DataDisplay />
        <States />
      </div>
    </>
  );
}
