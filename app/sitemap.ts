import type { MetadataRoute } from 'next';
import { INITIAL_COFFEES } from '@/lib/data/coffees';

const BASE_URL = 'https://www.gratitud.shop';

const STATIC_PATHS = [
  { path: '', priority: 1, changeFrequency: 'weekly' as const },
  { path: '/cafes', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/catas', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/espacio', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/agenda', priority: 0.7, changeFrequency: 'weekly' as const },
  { path: '/meditation-kit', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/productos/meditation-kit', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/almas', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/almas/felipe', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/almas/servicios', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/almas/experiencias', priority: 0.7, changeFrequency: 'weekly' as const },
  { path: '/almas/formacion', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/almas/podcast', priority: 0.5, changeFrequency: 'monthly' as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticEntries = STATIC_PATHS.map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const coffeeEntries = INITIAL_COFFEES.map((coffee) => ({
    url: `${BASE_URL}/cafes/${coffee.id}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  return [...staticEntries, ...coffeeEntries];
}
