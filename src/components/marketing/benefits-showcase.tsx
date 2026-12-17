'use client';

import { useState, type ReactNode } from 'react';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
  visual: ReactNode;
}

/**
 * Vitrine dos benefícios: a lista à esquerda e a ilustração do benefício
 * escolhido à direita, solta sobre anéis de luz. Só o item escolhido mostra a
 * descrição. A linha dele enche sozinha e passa para o próximo; com o cursor
 * em cima ou depois de um clique, ela espera.
 */
export const BenefitsShowcase = ({ items }: { items: ShowcaseItem[] }) => {
  const [active, setActive] = useState(items[0]?.id ?? '');

  const handleProgressEnd = () => {
    const index = items.findIndex((item) => item.id === active);
    setActive(items[(index + 1) % items.length].id);
  };

  return (
    <Tabs
      data-reveal
      orientation="vertical"
      value={active}
      onValueChange={setActive}
      className="showcase grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16"
    >
      <TabsList
        variant="line"
        aria-label="Benefícios"
        className="flex w-full items-stretch gap-0 border-b p-0"
      >
        {items.map((item, index) => (
          <TabsTrigger
            key={item.id}
            value={item.id}
            className="group/tab border-border h-auto flex-none flex-col items-stretch gap-0 rounded-none border-0 border-t px-0 py-5 text-left text-base whitespace-normal after:hidden"
          >
            <span className="flex items-center gap-3.5 text-xl font-semibold sm:text-2xl">
              <span className="text-brand-ink opacity-50 transition-opacity group-data-[state=active]/tab:opacity-100">
                {item.icon}
              </span>
              {item.title}
              <span
                aria-hidden
                className="text-muted-foreground ml-auto text-xs font-medium tabular-nums opacity-60"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
            </span>
            <span className="tab-detail">
              <span className="text-muted-foreground block min-h-0 overflow-hidden leading-relaxed font-normal text-pretty">
                <span className="block max-w-md pt-2.5 pl-[2.125rem]">
                  {item.description}
                </span>
              </span>
            </span>
            <span
              aria-hidden
              onAnimationEnd={handleProgressEnd}
              className="tab-progress motion-loop brand-surface absolute inset-x-0 -top-px h-0.5"
            />
          </TabsTrigger>
        ))}
      </TabsList>
      <div
        data-tilt
        className="relative order-first h-[23rem] sm:h-[27rem] lg:order-none lg:h-[33rem]"
      >
        <div aria-hidden className="stage-rings absolute inset-0">
          <span className="stage-orbit motion-loop" />
          <span className="stage-orbit motion-loop" />
        </div>
        <div
          aria-hidden
          className="brand-surface glow-pulse motion-loop absolute inset-[20%] rounded-full blur-[80px]"
        />
        {items.map((item) => (
          <TabsContent
            key={item.id}
            value={item.id}
            className="stage-in absolute inset-0 grid place-items-center p-2 sm:p-8"
          >
            <div
              aria-hidden
              inert
              className="stage-tilt grid w-full place-items-center lg:scale-115 xl:scale-130"
            >
              {item.visual}
            </div>
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
};
