import { cache } from 'react';
import { listPublishedProducts } from './products';
import { isProductAvailable } from './catalog-availability';
import { database } from './db';

/** Request-local deduplication. A database outage must not revive unpublished products. */
export const storefrontProducts = cache(async () => {
  const [products, media] = await Promise.all([
    listPublishedProducts(),
    database().query<{ product_id: string; url: string; alt: string }>(`
      select pm.product_id, m.url, m.alt
      from gratitud.product_media pm
      join shared.media_assets m on m.id = pm.media_id
      join gratitud.products p on p.id = pm.product_id
      where p.status = 'published'
      order by pm.sort_order, m.id
    `),
  ]);
  return products.map(product => ({
    ...product, media: media.rows.filter(asset => asset.product_id === product.id),
  })).filter(isProductAvailable);
});
