import { readLogoImage } from '@/server/project-store';

const notFound = () => new Response(null, { status: 404 });

/**
 * Entrega a logomarca enviada em Configurações. O nome do arquivo muda a cada
 * envio, então o navegador pode guardar a imagem por muito tempo.
 */
export async function GET(
  _request: Request,
  context: RouteContext<'/marca/[file]'>,
) {
  const { file } = await context.params;
  if (!/^[a-z0-9]{4,20}\.png$/.test(file)) {
    return notFound();
  }
  const image = await readLogoImage().catch(() => null);
  if (!image) {
    return notFound();
  }
  return new Response(Buffer.from(image, 'base64'), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
