export type CategoryConfig = {
  slug: string;
  name: string;
  metaTitle: string;
  description: string;
  headline: string;
  intro: string;
  keywords: string[];
};

/**
 * Pilares temáticos (Topic Clusters) del blog.
 * Cada categoría tiene su propia URL indexable en /blog/categoria/[slug]
 * para concentrar autoridad temática y distribuir enlaces internos a todos los artículos.
 */
export const CATEGORY_CONFIGS: CategoryConfig[] = [
  {
    slug: 'reporte-de-credito',
    name: 'Reporte de crédito',
    metaTitle: 'Reporte de Crédito en USA: Guías para Disputar Errores',
    description:
      'Aprende a leer tu reporte de Equifax, Experian y TransUnion, detectar cuentas duplicadas o archivos cruzados y disputar errores gratis bajo la ley FCRA.',
    headline: 'Reporte de crédito explicado paso a paso',
    intro:
      'Domina cómo funcionan Equifax, Experian, TransUnion y los bureaus secundarios. Aquí encuentras guías prácticas para auditar tu expediente, corregir datos inexactos y proteger tu identidad financiera.',
    keywords: [
      'reporte de credito en estados unidos',
      'como leer reporte de credito',
      'disputar errores equifax experian transunion',
      'bureaus de credito en espanol',
    ],
  },
  {
    slug: 'score-de-credito',
    name: 'Score de crédito',
    metaTitle: 'Score de Crédito en USA: Cómo Funciona FICO y VantageScore',
    description:
      'Entiende los factores del puntaje FICO y VantageScore en EE.UU., cómo optimizar tu utilización, fecha de corte, antigüedad y mezcla crediticia.',
    headline: 'Cómo funciona y evoluciona tu score de crédito',
    intro:
      'Conoce las reglas reales detrás de FICO 8, FICO 10T y VantageScore: utilización ideal, fechas de corte, reglas de velocidad bancaria y estrategias estructuradas para fortalecer tu perfil crediticio.',
    keywords: [
      'score de credito estados unidos',
      'como funciona el fico score',
      'utilizacion de tarjetas de credito',
      'construir puntaje de credito en usa',
    ],
  },
  {
    slug: 'derechos-del-consumidor',
    name: 'Derechos del consumidor',
    metaTitle: 'Derechos del Consumidor en USA: Leyes FCRA, FDCPA y CROA',
    description:
      'Conoce tus derechos federales en EE.UU. frente a bureaus, agencias de cobro y reposesiones bajo las leyes FCRA, FDCPA, CROA y el Código UCC.',
    headline: 'Tus derechos legales frente a bureaus y cobradores',
    intro:
      'Guías claras sobre el marco legal estadounidense: validación y prescripción de deudas, límites ante cobradores, reposesión vehicular, quejas ante la CFPB y cómo defenderte de prácticas abusivas.',
    keywords: [
      'derechos del consumidor credito usa',
      'ley fcra en espanol',
      'ley fdcpa agencias de cobro',
      'ley croa reparacion de credito',
    ],
  },
  {
    slug: 'finanzas-personales',
    name: 'Finanzas personales',
    metaTitle: 'Finanzas Personales y Crédito para Latinos en USA',
    description:
      'Guías prácticas de presupuesto, hipotecas FHA y convencionales, préstamos vehiculares, crédito de negocio, ITIN y manejo inteligente de deudas en EE.UU.',
    headline: 'Finanzas personales inteligentes en Estados Unidos',
    intro:
      'Decisiones prácticas para familias y emprendedores latinos: cómo prepararte para comprar casa o auto, pasar del crédito personal al de negocio, negociar deudas con criterio y blindar tu economía.',
    keywords: [
      'finanzas personales latinos usa',
      'credito para comprar casa estados unidos',
      'credito de negocio llc usa',
      'financiar auto con buen credito',
    ],
  },
];

export function getAllCategoryConfigs(): CategoryConfig[] {
  return CATEGORY_CONFIGS;
}

export function getCategoryBySlug(slug: string): CategoryConfig | undefined {
  return CATEGORY_CONFIGS.find((c) => c.slug === slug);
}

export function getCategoryByName(name: string): CategoryConfig | undefined {
  return CATEGORY_CONFIGS.find((c) => c.name === name);
}

export function getCategoryPath(name: string): string {
  const found = getCategoryByName(name);
  return found ? `/blog/categoria/${found.slug}` : '/blog';
}
