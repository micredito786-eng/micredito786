import { getAllPosts } from '@/lib/blog';
import { absoluteUrl, siteConfig } from '@/lib/seo';

export const dynamic = 'force-static';

function escapeXml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const posts = getAllPosts().slice(0, 50);
  const feedUrl = absoluteUrl('/blog/rss.xml');
  const blogUrl = absoluteUrl('/blog');
  const lastBuildDate = posts[0] ? new Date(posts[0].updated).toUTCString() : new Date().toUTCString();

  const items = posts
    .map((post) => {
      const link = absoluteUrl(post.path);
      const pubDate = new Date(post.date).toUTCString();
      const imageUrl = absoluteUrl(post.ogImage);
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <pubDate>${pubDate}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.description)}</description>
      <enclosure url="${escapeXml(imageUrl)}" type="image/jpeg" />
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`Blog de ${siteConfig.name}`)}</title>
    <link>${escapeXml(blogUrl)}</link>
    <description>${escapeXml(siteConfig.description)}</description>
    <language>es-US</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
