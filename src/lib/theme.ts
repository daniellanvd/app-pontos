import type { CSSProperties } from 'react';

const fallbackColor = '#5b47b3';
const warmContrast = '#d95926';
const coolContrast = '#0e7490';
const lightBackground = '#f6f7fb';
const darkBackground = '#06070b';

type Rgb = [number, number, number];

const toRgb = (hex: string): Rgb => [
  Number.parseInt(hex.slice(1, 3), 16),
  Number.parseInt(hex.slice(3, 5), 16),
  Number.parseInt(hex.slice(5, 7), 16),
];

const toHex = (rgb: Rgb) =>
  `#${rgb.map((channel) => Math.round(channel).toString(16).padStart(2, '0')).join('')}`;

const luminance = (rgb: Rgb) => {
  const [r, g, b] = rgb.map((value) => {
    const channel = value / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (first: Rgb, second: Rgb) => {
  const [lighter, darker] = [luminance(first), luminance(second)].sort(
    (a, b) => b - a,
  );
  return (lighter + 0.05) / (darker + 0.05);
};

const mix = (from: Rgb, to: Rgb, amount: number): Rgb => [
  from[0] + (to[0] - from[0]) * amount,
  from[1] + (to[1] - from[1]) * amount,
  from[2] + (to[2] - from[2]) * amount,
];

const ensureContrast = (color: Rgb, against: Rgb, toward: Rgb, ratio: number) => {
  for (let step = 0; step <= 20; step += 1) {
    const candidate = mix(color, toward, step / 20);
    if (contrast(candidate, against) >= ratio) {
      return candidate;
    }
  }
  return toward;
};

const readableOn = (color: Rgb) =>
  contrast(color, [255, 255, 255]) >= contrast(color, [17, 24, 39])
    ? '#ffffff'
    : '#111827';

const isHex = (value?: string): value is string =>
  /^#[0-9a-fA-F]{6}$/.test(value ?? '');

const hueOf = ([red, green, blue]: Rgb) => {
  const highest = Math.max(red, green, blue);
  const spread = highest - Math.min(red, green, blue);
  if (spread === 0) {
    return 0;
  }
  if (highest === red) {
    return (60 * ((green - blue) / spread) + 360) % 360;
  }
  return highest === green
    ? 60 * ((blue - red) / spread) + 120
    : 60 * ((red - green) / spread) + 240;
};

const isWarm = (hue: number) => hue < 75 || hue >= 330;

interface ThemeColors {
  color: string;
  /** Cor de contraste. Sem ela, o tema escolhe uma que se destaque da principal. */
  contrast?: string;
}

/** Cor principal já conferida: uma cor inválida vira a cor padrão. */
export const resolveBrandColor = (color: string) =>
  isHex(color) ? color : fallbackColor;

export const resolveContrastColor = ({ color, contrast: chosen }: ThemeColors) => {
  if (isHex(chosen)) {
    return chosen;
  }
  return isWarm(hueOf(toRgb(resolveBrandColor(color))))
    ? coolContrast
    : warmContrast;
};

export const buildThemeVariables = (theme: ThemeColors) => {
  const brandColor = resolveBrandColor(theme.color);
  const contrastColor = resolveContrastColor(theme);
  const brand = toRgb(brandColor);
  const white: Rgb = [255, 255, 255];
  const black: Rgb = [0, 0, 0];
  const primaryDark = ensureContrast(brand, toRgb(darkBackground), white, 3);
  const contrastFill = toRgb(contrastColor);

  return {
    '--brand': brandColor,
    '--brand-primary-light': brandColor,
    '--brand-on-primary-light': readableOn(brand),
    '--brand-ink-light': toHex(
      ensureContrast(brand, toRgb(lightBackground), black, 4.5),
    ),
    '--brand-primary-dark': toHex(primaryDark),
    '--brand-on-primary-dark': readableOn(primaryDark),
    '--brand-ink-dark': toHex(
      ensureContrast(brand, toRgb(darkBackground), white, 6),
    ),
    '--contrast': contrastColor,
    '--contrast-foreground':
      contrast(contrastFill, white) >= 3 ? '#ffffff' : '#111827',
  } as CSSProperties;
};
