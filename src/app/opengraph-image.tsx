import { ogImageSize, renderOgImage } from '@/lib/seo/og-image';

export const alt = 'Mi Crédito 786 — Auditoría y Educación de Crédito en Español para Latinos en USA';
export const size = ogImageSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: 'Auditoría Gratis · 100% en Español',
    title: 'Reparación y Educación de Crédito para Latinos en USA',
  });
}
