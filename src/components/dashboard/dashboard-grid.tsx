import type { ReactNode } from 'react';

/*
  As três camadas da visão geral, de cima para baixo. Use dentro de um bloco
  com a classe `@container`, como em overview.tsx.
*/

/** Fileira dos quatro números principais. */
export const MetricGrid = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-4 @md:grid-cols-2 @5xl:grid-cols-4">{children}</div>
);

/** Grade dos cards de gráfico e de lista. Cada card já sabe a própria largura. */
export const PanelGrid = ({ children }: { children: ReactNode }) => (
  <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-12">
    {children}
  </div>
);
