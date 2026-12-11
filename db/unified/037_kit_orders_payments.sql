-- Pedidos del funnel Kit Navidad y base de pagos en línea.
--
-- shared.orders ya existía con code, items, total y estado. Estas columnas
-- guardan el contacto, la entrega y el resultado del pago sin abrir una tabla
-- paralela. La pasarela concreta se identifica en provider y deja su
-- referencia en provider_reference para conciliar el webhook.

alter table shared.orders add column if not exists customer_email text;

alter table shared.orders add column if not exists delivery_method text
  check (delivery_method is null or delivery_method in ('shipping', 'pickup'));

alter table shared.orders add column if not exists payment_method text
  check (payment_method is null or payment_method in ('whatsapp', 'onepay'));

alter table shared.orders add column if not exists payment_status text
  not null default 'pending'
  check (payment_status in ('pending', 'paid', 'failed', 'refunded'));

alter table shared.orders add column if not exists provider text;

alter table shared.orders add column if not exists provider_reference text;

alter table shared.orders add column if not exists metadata jsonb not null default '{}'::jsonb;

create index if not exists orders_brand_created_idx
  on shared.orders (brand, created_at desc);

create index if not exists orders_payment_status_idx
  on shared.orders (payment_status, created_at desc);

create unique index if not exists orders_provider_reference_idx
  on shared.orders (provider, provider_reference)
  where provider_reference is not null;

comment on column shared.orders.payment_status is
  'pending: sin cobro confirmado; paid: webhook aprobado; failed/refunded: conciliación.';

comment on column shared.orders.metadata is
  'Contexto del funnel: entrega, molienda, variante A/B y aceptación del upsell.';
