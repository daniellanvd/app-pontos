import type { LucideIcon } from 'lucide-react';

export interface LandingAction {
  label: string;
  href: string;
}

/** Ilustrações disponíveis para a vitrine de benefícios. */
export type BenefitVisual =
  'list' | 'search' | 'chart' | 'access' | 'alert' | 'devices';

export interface LandingPlan {
  name: string;
  price: string;
  /** Texto pequeno ao lado do preço, como "por mês". */
  period: string;
  description: string;
  features: string[];
  action: LandingAction;
  /** Marca o plano recomendado. */
  featured?: boolean;
}

export interface LandingTestimonial {
  quote: string;
  name: string;
  role: string;
}

export interface LandingContent {
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    primaryAction: LandingAction;
    secondaryAction: LandingAction;
    /** Frase curta abaixo dos botões. */
    note: string;
  };
  /** Linha de três ou quatro destaques que fecha o topo da página. */
  highlights: { icon: LucideIcon; title: string; description: string }[];
  benefits: {
    eyebrow: string;
    title: string;
    subtitle: string;
    /**
     * De três a seis itens. Aparecem em uma lista que passa sozinha, cada um
     * com a ilustração escolhida em `visual`.
     */
    items: {
      icon: LucideIcon;
      title: string;
      description: string;
      visual?: BenefitVisual;
    }[];
  };
  /** Seção que mostra o painel de verdade, com os dados de exemplo. */
  preview: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  steps: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { title: string; description: string }[];
  };
  /** Com a lista de planos vazia, a seção não aparece. */
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    plans: LandingPlan[];
  };
  /** Com a lista vazia, a seção não aparece. Use somente depoimentos reais. */
  testimonials: {
    eyebrow: string;
    title: string;
    items: LandingTestimonial[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { question: string; answer: string }[];
  };
  finalCall: {
    title: string;
    subtitle: string;
    action: LandingAction;
  };
}
