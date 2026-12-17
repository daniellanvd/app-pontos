import { logoMaxBytes, logoMaxSide } from '@/lib/logo';

/*
  Prepara no navegador a imagem escolhida para a logomarca: corta a margem
  transparente, reduz para caber em logoMaxSide e converte para PNG, que mantém
  o fundo transparente.
*/

const workSide = 1024;
const sides = [logoMaxSide, 384, 256, 160];
const visibleAlpha = 8;
const pngPrefix = 'data:image/png;base64,';

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

const loadImage = (file: File) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('unreadable'));
    };
    image.src = url;
  });

/** Desenha um trecho da origem em uma tela nova, sem passar de `side` no maior lado. */
const draw = (source: CanvasImageSource, box: Box, side: number) => {
  const scale = Math.min(1, side / Math.max(box.width, box.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(box.width * scale));
  canvas.height = Math.max(1, Math.round(box.height * scale));
  canvas
    .getContext('2d')
    ?.drawImage(
      source,
      box.x,
      box.y,
      box.width,
      box.height,
      0,
      0,
      canvas.width,
      canvas.height,
    );
  return canvas;
};

/** Área que tem desenho. Imagem toda transparente devolve null. */
const visibleBox = (canvas: HTMLCanvasElement): Box | null => {
  const { width, height } = canvas;
  const pixels = canvas
    .getContext('2d')
    ?.getImageData(0, 0, width, height).data;
  if (!pixels) {
    return { x: 0, y: 0, width, height };
  }
  let left = width;
  let top = height;
  let right = -1;
  let bottom = -1;
  for (let index = 3; index < pixels.length; index += 4) {
    if (pixels[index] > visibleAlpha) {
      const x = ((index - 3) / 4) % width;
      const y = Math.floor((index - 3) / 4 / width);
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
  }
  return right < 0
    ? null
    : { x: left, y: top, width: right - left + 1, height: bottom - top + 1 };
};

const toBase64 = (canvas: HTMLCanvasElement) => {
  const dataUrl = canvas.toDataURL('image/png');
  return dataUrl.startsWith(pngPrefix) ? dataUrl.slice(pngPrefix.length) : '';
};

const fits = (base64: string) =>
  base64.length > 0 && (base64.length / 4) * 3 <= logoMaxBytes;

/** Devolve a imagem em PNG, em base64, ou null quando o arquivo não serve. */
export const prepareLogo = async (file: File) => {
  const image = await loadImage(file).catch(() => null);
  if (!image || image.naturalWidth === 0 || image.naturalHeight === 0) {
    return null;
  }
  const whole = {
    x: 0,
    y: 0,
    width: image.naturalWidth,
    height: image.naturalHeight,
  };
  const working = draw(image, whole, workSide);
  const box = visibleBox(working);
  if (!box) {
    return null;
  }
  for (const side of sides) {
    const base64 = toBase64(draw(working, box, side));
    if (fits(base64)) {
      return base64;
    }
  }
  return null;
};
