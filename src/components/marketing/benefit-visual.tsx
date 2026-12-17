import { DeadlinesVisual } from '@/components/marketing/visuals/deadlines-visual';
import { DevicesVisual } from '@/components/marketing/visuals/devices-visual';
import { FormVisual } from '@/components/marketing/visuals/form-visual';
import { NumbersVisual } from '@/components/marketing/visuals/numbers-visual';
import { PeopleVisual } from '@/components/marketing/visuals/people-visual';
import { SearchVisual } from '@/components/marketing/visuals/search-visual';
import type { BenefitVisual as BenefitVisualKind } from '@/config/landing';
import type { LandingSample } from '@/lib/landing-sample';

type Visual = (props: { sample: LandingSample }) => React.JSX.Element;

const visuals: Record<BenefitVisualKind, Visual> = {
  list: FormVisual,
  search: SearchVisual,
  chart: NumbersVisual,
  access: PeopleVisual,
  alert: DeadlinesVisual,
  devices: DevicesVisual,
};

interface BenefitVisualProps {
  kind: BenefitVisualKind;
  sample: LandingSample;
}

/**
 * Ilustração animada de um benefício. Cada uma é um pedaço da tela de verdade,
 * montado com os itens de exemplo e os tokens do tema.
 */
export const BenefitVisual = ({ kind, sample }: BenefitVisualProps) => {
  const Visual = visuals[kind];
  return <Visual sample={sample} />;
};
