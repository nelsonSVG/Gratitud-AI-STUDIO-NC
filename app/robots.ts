import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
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
