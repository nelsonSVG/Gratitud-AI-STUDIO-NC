import type { MetadataRoute } from 'next';
import { headers } from 'next/headers';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const isAlmas = (await headers()).get('x-gratitud-site') === 'almas';
  if (isAlmas) return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/sites', '/pago', '/bienvenida', '/bienvenida-prueba'] }],
    sitemap: 'https://www.almasengratitud.com/sitemap.xml',
    host: 'https://www.almasengratitud.com',
  };
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/almas', '/api'],
      },
    ],
    sitemap: 'https://www.gratitud.shop/sitemap.xml',
    host: 'https://www.gratitud.shop',
  };
}
