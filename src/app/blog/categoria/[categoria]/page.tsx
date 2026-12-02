import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout';
import { FooterSection } from '@/components/sections';
import { Container } from '@/components/ui';
import { Breadcrumbs, PostCard, PostCta } from '@/components/blog';
import { JsonLd } from '@/components/seo';
import {
  getAllCategoryConfigs,
  getCategoryBySlug,
  getPostsByCategory,
} from '@/lib/blog';
import { breadcrumbSchema, collectionPageSchema, createMetadata } from '@/lib/seo';

type PageProps = { params: Promise<{ categoria: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCategoryConfigs().map((cat) => ({ categoria: cat.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { categoria } = await params;
  const config = getCategoryBySlug(categoria);
  if (!config) return {};

  return createMetadata({
    title: config.metaTitle,
    description: config.description,
    path: `/blog/categoria/${config.slug}`,
    keywords: config.keywords,
    image: false,
  });
}

export default async function BlogCategoryPage({ params }: PageProps) {
  const { categoria } = await params;
  const config = getCategoryBySlug(categoria);
  if (!config) notFound();

  const posts = getPostsByCategory(config.name);
  const allCategories = getAllCategoryConfigs();
  const path = `/blog/categoria/${config.slug}`;
  const crumbs = [
    { name: 'Blog', path: '/blog' },
    { name: config.name, path },
  ];

  return (
    <>
      <JsonLd
        schemas={[
          collectionPageSchema({
            title: config.metaTitle,
            description: config.description,
            path,
            posts: posts.map((p) => ({
              title: p.title,
              path: p.path,
              image: p.image,
              datePublished: p.date,
            })),
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <Header variant="solid" />
      <main className="bg-paper pt-28 pb-20 sm:pt-32 sm:pb-24">
        <Container>
          <Breadcrumbs items={crumbs} />

          <header className="mb-10 max-w-4xl sm:mb-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-accent-green sm:text-sm">
              Categoría · {posts.length} {posts.length === 1 ? 'guía' : 'guías'}
            </p>
            <h1 className="mb-4 font-display text-[2.25rem] font-semibold leading-[1.08] tracking-[-0.01em] text-ink sm:text-5xl lg:text-[3.75rem] lg:leading-[1.04]">
              {config.headline}
            </h1>
            <p className="max-w-3xl text-[17px] leading-relaxed text-ink-muted sm:text-xl">
              {config.intro}
            </p>
          </header>

          {/* Navegación indexable entre pilares temáticos */}
          <nav aria-label="Categorías del blog" className="mb-10 flex flex-wrap gap-2.5 sm:mb-12">
            <Link
              href="/blog"
              className="inline-flex h-11 items-center rounded-full border-[1.5px] border-[#D5D1C4] bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
            >
              Todos los artículos
            </Link>
            {allCategories.map((cat) => {
              const active = cat.slug === config.slug;
              return (
                <Link
                  key={cat.slug}
                  href={`/blog/categoria/${cat.slug}`}
                  aria-current={active ? 'page' : undefined}
                  className={
                    active
                      ? 'inline-flex h-11 items-center rounded-full border-[1.5px] border-primary bg-primary px-5 text-sm font-bold text-white'
                      : 'inline-flex h-11 items-center rounded-full border-[1.5px] border-[#D5D1C4] bg-white px-5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary'
                  }
                >
                  {cat.name}
                </Link>
              );
            })}
          </nav>

          <section aria-label={`Artículos de ${config.name}`}>
            <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <div key={post.slug} className="flex">
                  <PostCard post={post} headingLevel="h2" />
                </div>
              ))}
            </div>
          </section>

          <PostCta variant="light" className="mt-20 sm:mt-24" />
        </Container>
      </main>
      <FooterSection />
    </>
  );
}
