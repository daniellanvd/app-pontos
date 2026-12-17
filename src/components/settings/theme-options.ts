import type { ThemeFont, ThemeMode, ThemeStyle } from '@/config/app';

/** Cores sugeridas. Qualquer outra entra pelo campo de código hexadecimal. */
export const colorOptions = [
  { name: 'Roxo', value: '#5b47b3' },
  { name: 'Azul', value: '#2563eb' },
  { name: 'Índigo', value: '#4f46e5' },
  { name: 'Violeta', value: '#7c3aed' },
  { name: 'Rosa', value: '#db2777' },
  { name: 'Vermelho', value: '#dc2626' },
  { name: 'Laranja', value: '#ea580c' },
  { name: 'Verde', value: '#16a34a' },
  { name: 'Turquesa', value: '#0d9488' },
  { name: 'Grafite', value: '#475569' },
];

export const styleOptions: {
  value: ThemeStyle;
  title: string;
  text: string;
}[] = [
  { value: 'clean', title: 'Limpo', text: 'Superfícies sólidas e discretas.' },
  {
    value: 'gradient',
    title: 'Degradê',
    text: 'A cor em transição nos destaques.',
  },
  { value: 'glass', title: 'Vidro', text: 'Transparência com desfoque.' },
];

export const modeOptions: { value: ThemeMode; title: string; text: string }[] =
  [
    { value: 'light', title: 'Claro', text: 'Fundo claro para quem chega.' },
    { value: 'dark', title: 'Escuro', text: 'Fundo escuro para quem chega.' },
  ];

export const fontOptions: {
  value: ThemeFont;
  title: string;
  text: string;
  family: string;
}[] = [
  {
    value: 'modern',
    title: 'Moderna',
    text: 'Geist, direta e técnica.',
    family: "'Geist Variable', sans-serif",
  },
  {
    value: 'friendly',
    title: 'Amigável',
    text: 'Nunito, arredondada.',
    family: "'Nunito Variable', sans-serif",
  },
  {
    value: 'elegant',
    title: 'Elegante',
    text: 'Títulos em Playfair Display.',
    family: "'Playfair Display Variable', serif",
  },
];
