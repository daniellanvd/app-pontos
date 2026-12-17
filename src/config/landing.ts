import {
  BookOpen,
  HeartHandshake,
  House,
  MessageCircleHeart,
  Sprout,
} from 'lucide-react';

import type { LandingContent } from '@/config/landing-types';

export type {
  BenefitVisual,
  LandingAction,
  LandingPlan,
  LandingTestimonial,
} from '@/config/landing-types';

export const householdExamples = [
  { title: 'Pôr a mesa', category: 'Cooperação' },
  { title: 'Guardar os livros', category: 'Cuidado' },
  { title: 'Arrumar a cama', category: 'Autonomia' },
  { title: 'Regar as plantas', category: 'Cuidado' },
  { title: 'Recolher os pratos', category: 'Cooperação' },
  { title: 'Organizar a mochila', category: 'Autonomia' },
  { title: 'Dobrar as toalhas', category: 'Cooperação' },
  { title: 'Separar os livros', category: 'Generosidade' },
  { title: 'Guardar os brinquedos', category: 'Cuidado' },
  { title: 'Lavar a fruta', category: 'Autonomia' },
  { title: 'Encher a garrafinha', category: 'Autonomia' },
  { title: 'Alimentar o gato', category: 'Cuidado' },
  { title: 'Varrer a cozinha', category: 'Cooperação' },
  { title: 'Separar a roupa', category: 'Autonomia' },
  { title: 'Arrumar os sapatos', category: 'Cuidado' },
  { title: 'Limpar a mesa', category: 'Cooperação' },
];

export const landingContent: LandingContent = {
  hero: {
    eyebrow: 'Caderno de pontos em família',
    title: 'O que vale pontos',
    highlight: 'na sua casa?',
    subtitle:
      'Guardar os brinquedos, ajudar a pôr a mesa, cuidar de quem está por perto. No fim do dia, sente com seu filho e conversem sobre o que vocês combinaram.',
    primaryAction: { label: 'Abrir demonstração', href: '/app' },
    secondaryAction: { label: 'Conhecer o método', href: '#como-funciona' },
    note: 'O painel usa dados de exemplo. A pontuação ainda não está disponível.',
  },
  highlights: [
    {
      icon: House,
      title: 'Os valores da sua casa',
      description: 'O que vocês querem ensinar pelo exemplo?',
    },
    {
      icon: HeartHandshake,
      title: 'Combinados claros',
      description: 'Como cada filho pode ajudar hoje?',
    },
    {
      icon: MessageCircleHeart,
      title: 'Uma conversa no fim do dia',
      description: 'O que foi fácil e o que merece outra tentativa?',
    },
  ],
  benefits: {
    eyebrow: 'Benefícios',
    title: 'Como se ensina uma virtude?',
    subtitle:
      'Pense em uma atitude que seu filho consegue praticar hoje. É daí que nasce um combinado.',
    items: [
      {
        icon: Sprout,
        title: 'Respeito na prática',
        description:
          '“Cuide das suas coisas” pode ser difícil de entender. Experimente combinar onde guardar os livros depois da leitura.',
        visual: 'list',
      },
      {
        icon: HeartHandshake,
        title: 'Espaço para a bondade',
        description:
          'Na hora de rever o dia, lembre também o que aconteceu fora da lista. Seu filho percebeu que alguém precisava de ajuda?',
        visual: 'devices',
      },
      {
        icon: BookOpen,
        title: 'Um olhar sobre o mês',
        description:
          'Volte às páginas do caderno com a criança. Que tarefa ela já faz sozinha? Em qual ainda precisa de você?',
        visual: 'chart',
      },
    ],
  },
  preview: {
    eyebrow: 'Por dentro da demonstração',
    title: 'Uma prévia do painel',
    subtitle:
      'Explore os gráficos e as listas com itens de exemplo. Os números mostram itens criados e concluídos. Nenhum ponto foi atribuído a uma criança.',
  },
  steps: {
    eyebrow: 'Como funciona',
    title: 'Do combinado à conversa',
    subtitle:
      'Você já pode experimentar o método no papel enquanto o caderno digital está em preparação.',
    items: [
      {
        title: 'Escolham uma prioridade',
        description:
          'Se a família quer cultivar a generosidade, conversem sobre como dividir o trabalho depois do jantar.',
      },
      {
        title: 'Combinem a tarefa e os pontos',
        description:
          'Escrevam o que cabe à criança, como tirar os pratos da mesa. Definam juntos quantos pontos vale esse cuidado.',
      },
      {
        title: 'Ouça seu filho primeiro',
        description:
          'Pergunte como foi e escute o que ele tem a dizer. Anotem os pontos e escolham o que tentar amanhã.',
      },
    ],
  },
  pricing: { eyebrow: 'Planos', title: '', subtitle: '', plans: [] },
  testimonials: { eyebrow: 'Depoimentos', title: '', items: [] },
  faq: {
    eyebrow: 'Dúvidas',
    title: 'Perguntas frequentes',
    subtitle: 'Sobre o caderno de casa e o que dá para explorar nesta versão.',
    items: [
      {
        question: 'Já posso registrar os pontos dos meus filhos?',
        answer:
          'Ainda não. O painel mostra como funciona a navegação com itens de exemplo. Use apenas dados fictícios, pois as alterações se perdem ao reiniciar a demonstração.',
      },
      {
        question: 'Como escolher os valores da nossa casa?',
        answer:
          'Comece pelo que sua família quer viver. Se a fé faz parte da sua casa, uma conversa sobre o fruto do Espírito pode começar com uma pergunta simples. “Quando você conseguiu agir com mansidão hoje?”',
      },
      {
        question: 'Os irmãos precisam ter as mesmas tarefas?',
        answer:
          'Cada criança pode participar de acordo com a idade. Enquanto uma separa os guardanapos, outra ajuda a lavar os pratos. Os perfis individuais ainda estão no plano.',
      },
      {
        question: 'O aplicativo já soma os pontos do mês?',
        answer:
          'Ainda não. A ideia nasceu do trabalho de somar à mão as páginas do caderno no fim do mês. A soma automática faz parte de uma etapa futura.',
      },
    ],
  },
  finalCall: {
    title: 'Que combinado vocês fariam hoje?',
    subtitle: 'Conheça o painel com exemplos, sem precisar criar uma conta.',
    action: { label: 'Ver o painel', href: '/app' },
  },
};
