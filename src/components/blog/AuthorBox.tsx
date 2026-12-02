import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { AuthorAvatar } from './AuthorAvatar';

/** Recuadro del autor con señales E-E-A-T para contenido financiero YMYL */
export function AuthorBox({ author }: { author: string }) {
  return (
    <aside
      aria-label="Sobre el equipo editorial"
      className="mt-14 rounded-2xl border border-line bg-white p-6 sm:p-7"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
        <AuthorAvatar author={author} size="lg" />
        <div className="space-y-2.5">
          <div>
            <p className="text-[17px] font-bold text-ink">Escrito y revisado por {author}</p>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-accent-green">
              KONFIA Corp · Educación Crediticia en Español · Miami, FL
            </p>
          </div>
          <p className="text-[15px] leading-relaxed text-ink-muted">
            Nuestro equipo editorial elabora guías prácticas para la comunidad latina en Estados Unidos
            basadas en normativa federal vigente (FCRA, CROA y FDCPA) y fuentes oficiales como la{' '}
            <a
              href="https://www.consumerfinance.gov/es/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-2 hover:text-primary-dark"
            >
              CFPB
            </a>{' '}
            y{' '}
            <a
              href="https://www.annualcreditreport.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-2 hover:text-primary-dark"
            >
              AnnualCreditReport.com
            </a>
            .
          </p>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-ink-muted">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-green" aria-hidden="true" />
            <span>
              Contenido educativo e informativo. No garantizamos puntajes ni resultados específicos; tienes
              derecho federal a revisar y disputar errores en tu reporte por tu cuenta sin costo.{' '}
              <Link href="/terminos-y-condiciones" className="underline hover:text-primary">
                Términos
              </Link>{' '}
              ·{' '}
              <Link href="/blog" className="underline hover:text-primary">
                Todas las guías
              </Link>
              .
            </span>
          </p>
        </div>
      </div>
    </aside>
  );
}
