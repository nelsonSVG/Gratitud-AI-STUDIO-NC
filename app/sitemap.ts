import type { MetadataRoute } from 'next';
import { listPublishedCoffees } from '@/lib/products';
import { listPublishedProducts } from '@/lib/products';
import { headers } from 'next/headers';

const BASE_URL = 'https://www.gratitud.shop';

const STATIC_PATHS = [
  { path: '/tienda', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '', priority: 1, changeFrequency: 'weekly' as const },
  { path: '/cafes', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/catas', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/espacio', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/agenda', priority: 0.7, changeFrequency: 'weekly' as const },
  { path: '/regalos/kit-navidad', priority: 0.9, changeFrequency: 'weekly' as const },
  { path: '/meditation-kit', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/productos/meditation-kit', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/almas', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/almas/sobre-mi', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/almas/servicios', priority: 0.8, changeFrequency: 'monthly' as const },
  { path: '/almas/experiencias', priority: 0.7, changeFrequency: 'weekly' as const },
  { path: '/almas/formacion', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/almas/podcast', priority: 0.5, changeFrequency: 'monthly' as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if ((await headers()).get('x-gratitud-site') === 'almas') {
    return ['', '/sobre-mi', '/servicios', '/experiencias', '/formacion', '/podcast', '/aliadas', '/magia-i', '/arcano-2027']
      .map((path) => ({ url: `https://www.almasengratitud.com${path}`, changeFrequency: 'monthly' as const }));
  }
  const now = new Date();
  const staticEntries = STATIC_PATHS.filter(({ path }) => !path.startsWith('/almas')).map(({ path, priority, changeFrequency }) => ({
    url: `${BASE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const coffeeEntries = (await listPublishedCoffees()).map((coffee) => ({
    url: `${BASE_URL}/cafes/${coffee.id}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const productEntries = (await listPublishedProducts()).map(product => ({
    url: `${BASE_URL}/tienda/${product.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));
  return [...staticEntries, ...coffeeEntries, ...productEntries];
}
