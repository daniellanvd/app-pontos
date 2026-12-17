import { ImageResponse } from 'next/og';

import { brandImageBackground, brandInitial } from '@/lib/brand-image';
import { getProject } from '@/server/queries/project';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

/** Ícone da aba do navegador: a inicial do projeto sobre a cor da marca. */
export default async function Icon() {
  const project = await getProject();

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
        background: brandImageBackground(project),
        color: '#ffffff',
        fontSize: 40,
        fontWeight: 700,
      }}
    >
      {brandInitial(project)}
    </div>,
    size,
  );
}
