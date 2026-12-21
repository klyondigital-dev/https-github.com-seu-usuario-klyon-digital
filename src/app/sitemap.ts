import { MetadataRoute } from 'next';
import { LOCAL_PAGES } from '@/lib/localPages';
import { POSTS } from '@/lib/posts';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://klyondigital.com.br';

  return [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },
    ...LOCAL_PAGES.map((p) => ({
      url: `${baseUrl}/${p.slug}/`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { url: `${baseUrl}/blog/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    ...POSTS.map((p) => ({
      url: `${baseUrl}/blog/${p.slug}/`,
      lastModified: new Date(p.date),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${baseUrl}/portfolio/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ];
}
