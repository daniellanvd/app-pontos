import { ImageResponse } from 'next/og';

import { brandImageBackground, brandInitial } from '@/lib/brand-image';
import { getProject } from '@/server/queries/project';

export const alt = 'Imagem de compartilhamento do projeto';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Imagem que aparece quando o link do projeto é compartilhado. */
export default async function OpenGraphImage() {
  const project = await getProject();

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: brandImageBackground(project),
        color: '#ffffff',
      }}
    >
      <div
        style={{
          width: 96,
          height: 96,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 28,
          background: 'rgba(255, 255, 255, 0.16)',
          fontSize: 56,
          fontWeight: 700,
        }}
      >
        {brandInitial(project)}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05 }}>
          {project.name}
        </div>
        <div style={{ fontSize: 36, opacity: 0.82, lineHeight: 1.3 }}>
          {project.tagline}
        </div>
      </div>
    </div>,
    size,
  );
}
