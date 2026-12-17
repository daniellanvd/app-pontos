'use client';

import { useEffect, useRef } from 'react';

import type { ProjectTheme } from '@/lib/project';
import { buildThemeVariables } from '@/lib/theme';

const applyTheme = (theme: ProjectTheme) => {
  const root = document.documentElement;
  root.dataset.style = theme.style;
  root.dataset.font = theme.font;
  Object.entries(buildThemeVariables(theme)).forEach(([name, value]) => {
    root.style.setProperty(name, String(value));
  });
};

/**
 * Mostra o tema escolhido na tela enquanto a pessoa experimenta. Ao sair sem
 * salvar, a tela volta ao tema salvo.
 */
export const useThemePreview = (theme: ProjectTheme, saved: ProjectTheme) => {
  const savedRef = useRef(saved);

  useEffect(() => {
    savedRef.current = saved;
  }, [saved]);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(
    () => () => {
      applyTheme(savedRef.current);
    },
    [],
  );
};
