import { z } from 'zod';

/*
  Logomarca enviada em Configurações. O navegador redimensiona a imagem e a
  converte para PNG antes de enviar, então o servidor só guarda PNG pequeno.
*/

/** Maior lado da imagem guardada, em pixels. */
export const logoMaxSide = 512;
export const logoMaxBytes = 400 * 1024;
export const logoFileTypes = 'image/png,image/jpeg,image/webp,image/svg+xml';

const base64Length = Math.ceil(logoMaxBytes / 3) * 4;

export const logoUploadSchema = z.object({
  /** A imagem em PNG, em base64, sem o prefixo `data:`. */
  image: z
    .string()
    .min(1, 'Escolha uma imagem.')
    .max(base64Length, 'A imagem ficou grande demais. Tente uma mais simples.')
    .regex(/^[A-Za-z0-9+/]+=*$/, 'Não foi possível ler a imagem.'),
});

export const logoNameSchema = z.object({ showName: z.boolean() });

export const uploadedLogoPath = (version: string) => `/marca/${version}.png`;

const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
const widthOffset = 16;
const heightOffset = 20;
const headerLength = 24;

const readUint32 = (bytes: Uint8Array, offset: number) =>
  bytes[offset] * 2 ** 24 +
  (bytes[offset + 1] << 16) +
  (bytes[offset + 2] << 8) +
  bytes[offset + 3];

/** Largura e altura de um PNG, lidas do cabeçalho. Se não for PNG, devolve null. */
export const readPngSize = (bytes: Uint8Array) => {
  const isPng =
    bytes.length >= headerLength &&
    pngSignature.every((value, index) => bytes[index] === value);
  if (!isPng) {
    return null;
  }
  return {
    width: readUint32(bytes, widthOffset),
    height: readUint32(bytes, heightOffset),
  };
};
