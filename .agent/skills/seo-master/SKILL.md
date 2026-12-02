---
name: seo-master
description: Skill completa de auditoría y optimización SEO técnico, On-Page, Schema JSON-LD, Core Web Vitals, E-E-A-T (YMYL) y GEO/AI Search para Mi Crédito 786 (Next.js App Router). Basada en los frameworks open-source más populares de GitHub (coreyhaines31/marketingskills seo-audit, AgriciDaniel/claude-seo y web-quality-skills/seo).
metadata:
  sources:
    - https://github.com/coreyhaines31/marketingskills
    - https://github.com/AgriciDaniel/claude-seo
    - https://github.com/addyosmani/web-quality-skills
  version: "1.0.0"
---

# 🚀 SEO Master — Auditoría y Optimización (Mi Crédito 786)

Esta Skill integra los estándares de los repositorios de SEO más populares de GitHub (`coreyhaines31/marketingskills`, `AgriciDaniel/claude-seo` y `web-quality-skills/seo`) adaptados específicamente a **Next.js App Router** y al sector **YMYL Finanzas/Crédito para Latinos en EE.UU.** (cumplimiento estricto FCRA, CROA y FDCPA).

---

## 🎯 Orden de Prioridad en Toda Auditoría SEO

1. **Rastreo e Indexación (Crawlability & Indexation):** `robots.ts`, `sitemap.ts`, canonicals auto-referenciados, arquitectura de máximo 3 clics, cero páginas huérfanas, RSS feed (`/blog/rss.xml`).
2. **Arquitectura Temática (Topical Authority & Clusters):** Páginas pilar de categoría indexables (`/blog/categoria/[slug]`), enlazado interno contextual entre posts, navegación anterior/siguiente y destacados desde la Home.
3. **Rendimiento y Core Web Vitals:** LCP < 2.5s (usar YouTube Facade en lugar de iframe bloqueante, evitar fuentes duplicadas, `next/script` con `afterInteractive`, AVIF/WebP), INP < 200ms, CLS < 0.1.
4. **Datos Estructurados (Schema JSON-LD):** Grafo conectado por `@id` (`FinancialService`, `WebSite` con `SearchAction`, `WebPage`, `CollectionPage`, `BlogPosting` con `wordCount` + `speakable`, `FAQPage` sincronizado con el texto visible, `VideoObject`, `BreadcrumbList`).
5. **E-E-A-T para YMYL (Your Money or Your Life):** Autoría transparente, entidad legal verificable (KONFIA Corp, Miami FL), apego regulatorio FCRA/CROA/FDCPA, enlaces a fuentes federales oficiales (`AnnualCreditReport.com`, `consumerfinance.gov`, `ftc.gov`).
6. **Optimización de CTR y Posiciones 8–20 (Quick Wins de GSC):** Títulos orientados a intención de búsqueda (50–60 caracteres), meta descripciones claras sin promesas ilegales CROA (140–160 caracteres) y tarjetas Open Graph `1200×630` en todas las rutas.
7. **GEO / AI Search Visibility:** Archivo `public/llms.txt`, respuestas directas al inicio de cada sección, tablas comparativas, FAQs estructuradas y acceso permitido a bots de búsqueda IA (`Googlebot`, `OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`).

---

## 📋 Checklist Técnico Obligatorio en Next.js

### 1. Crawlability, Sitemap y RSS
- [ ] `src/app/robots.ts` permite `/` y declara `Sitemap: https://micredito786.com/sitemap.xml`.
- [ ] `src/app/sitemap.ts` incluye Home (con `lastModified` dinámico), `/blog`, las 4 categorías `/blog/categoria/*`, páginas legales y todos los artículos publicados (`draft: false`) con su imagen.
- [ ] Feed RSS en `/blog/rss.xml` enlazado desde `<head>` vía `alternates.types['application/rss+xml']`.
- [ ] Cabeceras de seguridad en `next.config.ts` (`Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`).

### 2. Core Web Vitals y Carga
- [ ] Cero iframes pesados (YouTube, Calendly) bloqueando el render inicial above-the-fold: usar fachadas interactivas (lite-embed) o lazy loading.
- [ ] Una sola fuente de carga por tipografía (usar `next/font/google` sin duplicar `@fontsource`).
- [ ] Analytics y Tag Manager cargados vía `next/script` con `strategy="afterInteractive"`.
- [ ] Imágenes optimizadas con `next/image` en formatos `image/avif` y `image/webp`, con `priority` solo en la imagen LCP.

### 3. Schema JSON-LD y Verificación
- [ ] Cada esquema usa `@id` coherente vinculado a `#organization` y `#website`.
- [ ] Toda `FAQPage` coincide exactamente con preguntas y respuestas visibles en la página.
- [ ] Todo `BlogPosting` declara `headline`, `description`, `image` (`ImageObject` 1200×630), `datePublished`, `dateModified`, `wordCount`, `articleSection`, `keywords`, `author`, `publisher` y `speakable`.
- [ ] Recordatorio técnico: `curl` estático puede perder esquemas inyectados por cliente; en Next.js App Router renderizar `<JsonLd />` siempre en **Server Components** para que aparezca en el HTML SSR inicial.

### 4. Flujo de Optimización Basado en Google Search Console (GSC)
Cuando el usuario comparte métricas de GSC (clics, impresiones, CTR, posición media):
1. **Posición media > 25 (fase de descubrimiento / autoridad inicial):** Priorizar arquitectura de Topic Clusters (`/blog/categoria/*`), enlazado interno desde Home y páginas pilar, consistencia de publicación y señales E-E-A-T YMYL.
2. **Impresiones altas con CTR < 2% en posiciones 5–20:** Reescribir `metaTitle` y `description` alineándolos con la consulta exacta del usuario (sin violar CROA), añadir datos concretos (año, ley FCRA/FDCPA, plazos) y asegurar `FAQPage` + `BreadcrumbList`.
3. **Páginas sin indexar o rastreo lento:** Verificar sitemap en GSC, asegurar que cada artículo tenga ≥ 3 enlaces internos entrantes (desde Home/categoría/artículos relacionados/navegación adyacente) y validar en `pnpm build`.

---

## 🛡️ Restricciones Legales YMYL (Obligatorias)
- **CROA:** Nunca usar promesas de puntaje garantizado ("sube 100 puntos asegurados") en `<title>`, `<meta description>`, H1 ni Schema.
- **FCRA:** Recordar siempre que el consumidor puede obtener sus reportes y disputar información inexacta por su cuenta de forma gratuita.
