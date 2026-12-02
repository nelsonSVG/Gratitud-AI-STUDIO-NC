import type { MetadataRoute } from 'next';

const BASE_URL = 'https://www.gratitud.shop';

const PATHS = [
  { path: '', priority: 1, changeFrequency: 'weekly' as const },
  { path: '/cafes', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/catas', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/espacio', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/agenda', priority: 0.7, changeFrequency: 'weekly' as const },
  { path: '/meditation-kit', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/productos/meditation-kit', priority: 0.7, changeFrequency: 'monthly' as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return PATHS.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));
}
