import type { MetadataRoute } from 'next';
import { getAllCategoryConfigs, getAllPosts, getPostsByCategory } from '@/lib/blog';
import { absoluteUrl, sitemapPages } from '@/lib/seo';

// Páginas fijas: sitemapPages (src/lib/seo/config.ts). Categorías y artículos: content/blog/*.md
// Se regenera en cada deploy: publicar un .md nuevo en main basta para que aparezca aquí.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  // Los posts vienen ordenados por "date"; la última actualización puede ser de otro
  const lastPostUpdate = posts.map((post) => post.updated).sort().at(-1);

  const pages = sitemapPages.map(({ path, changeFrequency, priority, lastModified }) => {
    // La home (/) y /blog muestran los últimos artículos publicados, por lo que su frescura sigue al último post
    const date = path === '/blog' || path === '/' ? (lastPostUpdate ?? lastModified) : lastModified;
    return {
      url: absoluteUrl(path),
      ...(date && { lastModified: new Date(date) }),
      changeFrequency: path === '/' ? ('weekly' as const) : changeFrequency,
      priority,
    };
  });

  const categories = getAllCategoryConfigs().map((cat) => {
    const catPosts = getPostsByCategory(cat.name);
    const catLastUpdate = catPosts.map((p) => p.updated).sort().at(-1) ?? lastPostUpdate;
    return {
      url: absoluteUrl(`/blog/categoria/${cat.slug}`),
      ...(catLastUpdate && { lastModified: new Date(catLastUpdate) }),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    };
  });

  const articles = posts.map((post) => ({
    url: absoluteUrl(post.path),
    lastModified: new Date(post.updated),
    changeFrequency: 'monthly' as const,
    priority: 0.65,
    images: [absoluteUrl(post.image)],
  }));

  return [...pages, ...categories, ...articles];
}
