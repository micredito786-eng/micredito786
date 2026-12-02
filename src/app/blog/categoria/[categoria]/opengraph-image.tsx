import { getCategoryBySlug } from '@/lib/blog';
import { ogImageSize, renderOgImage } from '@/lib/seo/og-image';

export const size = ogImageSize;
export const contentType = 'image/png';
export const alt = 'Categoría del Blog de Mi Crédito 786';

export default async function Image({ params }: { params: Promise<{ categoria: string }> }) {
  const { categoria } = await params;
  const config = getCategoryBySlug(categoria);

  return renderOgImage({
    eyebrow: config ? `Guías de ${config.name}` : 'Blog de Mi Crédito 786',
    title: config?.headline ?? 'Guías de crédito en español para latinos en USA',
  });
}
