'use client';

import type { ReactNode } from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

import type { ThemeMode } from '@/config/app';

interface ThemeProviderProps {
  children: ReactNode;
  defaultMode: ThemeMode;
  /** Nome do projeto: a escolha de claro ou escuro vale só para ele. */
  projectName: string;
}

const storageKeyFor = (projectName: string) =>
  `modo:${projectName.trim().toLowerCase().replace(/\s+/g, '-')}`;

export const ThemeProvider = ({
  children,
  defaultMode,
  projectName,
}: ThemeProviderProps) => (
  <NextThemesProvider
    attribute="class"
    defaultTheme={defaultMode}
    storageKey={storageKeyFor(projectName)}
    enableSystem={false}
    disableTransitionOnChange
  >
    {children}
  </NextThemesProvider>
);
