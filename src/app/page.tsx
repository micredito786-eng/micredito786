import { Header } from '@/components/layout';
import {
  HeroSection,
  PainSection,
  TruthSection,
  OfferSection,
  TestimonialsSection,
  ForWhoSection,
  FAQSection,
  LatestGuidesSection,
  CalendlySection,
  FooterSection,
} from '@/components/sections';
import { JsonLd } from '@/components/seo';
import {
  createMetadata,
  faqPageSchema,
  siteConfig,
  videoObjectSchema,
  webPageSchema,
} from '@/lib/seo';

const page = {
  title: siteConfig.defaultTitle,
  description: siteConfig.description,
  path: '/',
};

/** Preguntas frecuentes sincronizadas con el texto visible de FAQSection para Rich Results y AI Overviews */
const homeFaqs = [
  {
    question: '¿Funciona si no tengo Social Security hace muchos años?',
    answer:
      'Sí. No importa si tienes 2 años o 15 años con tu Social Security; lo determinante es cómo está reportada tu información y corregir errores bajo la ley FCRA mientras reconstruyes tu perfil.',
  },
  {
    question: '¿Hablan español?',
    answer:
      'Sí. Todo el proceso es 100% en español: la auditoría, las llamadas, los documentos y el soporte por WhatsApp.',
  },
  {
    question: 'Ya pagué mis deudas, ¿por qué mi score sigue bajo?',
    answer:
      'Porque pagar una deuda no equivale a corregir el reporte. Una cuenta pagada puede seguir reportada como paid collection, settled for less o charge-off paid, por lo que requiere revisión de exactitud y reconstrucción estratégica.',
  },
  {
    question: '¿Pueden borrar TODO mi historial negativo?',
    answer:
      'No, nadie puede borrar información exacta y verificable legalmente. Lo que sí se puede hacer bajo la ley FCRA es disputar información incorrecta o no verificable y reconstruir tu perfil con cuentas positivas nuevas.',
  },
  {
    question: '¿Garantizan que mi score va a subir a 700?',
    answer:
      'No. Prometer un puntaje específico es ilegal bajo la ley federal CROA. Lo que garantizamos es una auditoría completa de tu reporte, disputas personalizadas bajo FCRA, plan de reconstrucción estratégica y seguimiento documentado.',
  },
  {
    question: '¿Por qué Mi Crédito 786 es diferente a otras compañías de credit repair?',
    answer:
      'Ofrecemos auditoría gratuita primero, disputas personalizadas en lugar de cartas genéricas, transparencia legal bajo CROA y FCRA, explicaciones paso a paso en español y sin promesas irreales.',
  },
  {
    question: '¿Cuánto tiempo toma ver resultados?',
    answer:
      'Depende de cada caso. De forma realista, los primeros cambios suelen verse entre 45 y 60 días, cambios más notables entre 90 y 120 días y el ciclo completo alrededor de 135 días, sin promesas de plazos fijos.',
  },
  {
    question: '¿Puedo hacer esto yo mismo sin pagar?',
    answer:
      'Sí. Tienes el derecho federal bajo la ley FCRA de revisar tus reportes y disputar errores directamente ante Equifax, Experian y TransUnion de forma gratuita.',
  },
  {
    question: '¿Van a pedir mis contraseñas de banco o cuentas?',
    answer:
      'Nunca. Jamás pedimos contraseñas bancarias ni accedemos a tus cuentas ni tocamos tu dinero; solo revisamos tu reporte de crédito y la información necesaria para tus disputas.',
  },
  {
    question: '¿Trabajan en mi estado o ciudad?',
    answer:
      'Sí. Trabajamos 100% de forma remota en todo Estados Unidos y Puerto Rico, con auditoría por Zoom o llamada y soporte en español por WhatsApp y correo.',
  },
];

export const metadata = createMetadata({
  ...page,
  absoluteTitle: true,
  image: false,
  socialTitle: 'Mi Crédito 786™ | Reparación de Crédito para Latinos en USA',
  socialDescription:
    'Auditoría de crédito gratis en español para latinos en EE.UU. Revisa tu reporte, conoce tus derechos bajo la ley FCRA y traza un plan realista.',
});

export default function Home() {
  return (
    <>
      <JsonLd
        schemas={[
          webPageSchema(page),
          faqPageSchema(homeFaqs),
          videoObjectSchema({
            name: 'Cómo empezar a reparar tu crédito en Estados Unidos - Mi Crédito 786',
            description:
              'Explicación en español sobre cómo auditar tu reporte de crédito, disputar errores bajo la ley FCRA y reconstruir tu historial en Estados Unidos.',
            thumbnailUrl: 'https://i.ytimg.com/vi/KWWveoowCO0/hqdefault.jpg',
            uploadDate: '2026-09-24T00:00:00Z',
            embedUrl: 'https://www.youtube.com/embed/KWWveoowCO0',
            contentUrl: 'https://www.youtube.com/watch?v=KWWveoowCO0',
          }),
        ]}
      />
      <Header />
      <main>
        <HeroSection />
        <section id="dolor">
          <PainSection />
        </section>
        <section id="verdad">
          <TruthSection />
        </section>
        <section id="oferta">
          <OfferSection />
        </section>
        <section id="testimonios">
          <TestimonialsSection />
        </section>
        <section id="para-quien">
          <ForWhoSection />
        </section>
        <section id="faq">
          <FAQSection />
        </section>
        <LatestGuidesSection />
        <CalendlySection />
      </main>
      <FooterSection />
    </>
  );
}
