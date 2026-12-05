-- Additive generic catalog. Legacy tables and their references remain untouched.
create table if not exists gratitud.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  type text not null check (type in ('coffee', 'kit', 'accessory', 'other')),
  description text not null default '',
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  sort_order integer not null default 0,
  coffee_metadata jsonb not null default '{}'::jsonb,
  legacy_coffee jsonb,
  legacy_coffee_id uuid unique references gratitud.coffees(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_status_order_idx on gratitud.products(status, sort_order, slug);

create table if not exists gratitud.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references gratitud.products(id),
  name text not null,
  sku text,
  price_cents integer check (price_cents is null or price_cents >= 0),
  stock_units integer check (stock_units is null or stock_units >= 0),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  legacy_coffee_id uuid unique references gratitud.coffees(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists product_variants_product_idx on gratitud.product_variants(product_id);

create table if not exists gratitud.product_labels (
  product_id uuid primary key references gratitud.products(id),
  template_style text not null default 'editorial',
  config jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Reuse coffee ids, preserving existing identifiers as well as exact slugs.
-- Keep the entire original row internally, including future/unknown columns.
insert into gratitud.products
  (id, slug, name, type, status, sort_order, coffee_metadata, legacy_coffee,
   legacy_coffee_id, created_at, updated_at)
select c.id, c.slug, c.commercial_name, 'coffee',
  case when c.is_published then 'published' else 'draft' end, c.sort_order,
  jsonb_build_object(
    'variety', c.variety, 'process', c.process, 'edition', c.edition,
    'presentation', c.presentation, 'tasting_notes', c.tasting_notes,
    'region', c.region, 'country', c.country, 'inventory_status', c.inventory_status,
    'recommended_bag', c.recommended_bag, 'template_style', c.template_style),
  to_jsonb(c), c.id, c.created_at, c.updated_at
from gratitud.coffees c
on conflict (id) do nothing;

insert into gratitud.product_variants
  (id, product_id, name, price_cents, stock_units, status, legacy_coffee_id, created_at, updated_at)
select c.id, p.id, c.presentation, c.price_cents, c.stock_units,
  case when c.is_published then 'published' else 'draft' end,
  c.id, c.created_at, c.updated_at
from gratitud.coffees c join gratitud.products p on p.legacy_coffee_id = c.id
on conflict (legacy_coffee_id) do nothing;

insert into gratitud.product_labels (product_id, template_style, config, updated_at)
select p.id, l.template_style, l.config, l.updated_at
from gratitud.coffee_labels l join gratitud.products p on p.legacy_coffee_id = l.coffee_id
on conflict (product_id) do nothing;

-- Slugs identify published links and cannot change after creation.
create or replace function gratitud.keep_product_slug()
returns trigger language plpgsql as $$
begin
  if new.slug is distinct from old.slug then
    raise exception 'Product slug is immutable' using errcode = '23514';
  end if;
  return new;
end;
$$;

drop trigger if exists products_keep_slug on gratitud.products;
create trigger products_keep_slug before update on gratitud.products
  for each row execute function gratitud.keep_product_slug();
drop trigger if exists products_touch_updated_at on gratitud.products;
create trigger products_touch_updated_at before update on gratitud.products
  for each row execute function shared.touch_updated_at();
drop trigger if exists product_variants_touch_updated_at on gratitud.product_variants;
create trigger product_variants_touch_updated_at before update on gratitud.product_variants
  for each row execute function shared.touch_updated_at();
drop trigger if exists product_labels_touch_updated_at on gratitud.product_labels;
create trigger product_labels_touch_updated_at before update on gratitud.product_labels
  for each row execute function shared.touch_updated_at();
