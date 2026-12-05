-- Ordered galleries. Deleting a product or media asset requires unlinking first.
create table if not exists gratitud.product_media (
  product_id uuid not null references gratitud.products(id) on delete restrict,
  media_id uuid not null references shared.media_assets(id) on delete restrict,
  sort_order integer not null default 0 check (sort_order >= 0 and sort_order < 20),
  primary key (product_id, media_id),
  unique (product_id, sort_order)
);

create index if not exists product_media_asset_idx on gratitud.product_media(media_id);
