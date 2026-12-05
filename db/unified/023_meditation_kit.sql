-- Kit inventory belongs only to its own generic variant, never to selected coffee.
create table if not exists gratitud.kit_settings (
  product_id uuid primary key references gratitud.products(id) on delete restrict,
  content jsonb not null check (jsonb_typeof(content) = 'object'),
  allowed_coffee_ids uuid[] not null default '{}',
  default_coffee_id uuid references gratitud.products(id) on delete restrict,
  updated_at timestamptz not null default now(),
  check (default_coffee_id is null or cardinality(allowed_coffee_ids) = 0
    or default_coffee_id = any(allowed_coffee_ids))
);

create or replace function gratitud.validate_kit_settings()
returns trigger language plpgsql as $$
begin
  if not exists (select 1 from gratitud.products where id=new.product_id and type='kit') then
    raise exception 'Kit product required' using errcode='23514';
  end if;
  if exists (
    select 1 from unnest(new.allowed_coffee_ids ||
      case when new.default_coffee_id is null then '{}'::uuid[] else array[new.default_coffee_id] end) as c(id)
    left join gratitud.products p on p.id=c.id
    where p.id is null or p.type <> 'coffee' or p.status <> 'published'
  ) then
    raise exception 'Published coffee required' using errcode='23514';
  end if;
  return new;
end;
$$;
drop trigger if exists kit_settings_validate on gratitud.kit_settings;
create trigger kit_settings_validate before insert or update on gratitud.kit_settings
  for each row execute function gratitud.validate_kit_settings();
drop trigger if exists kit_settings_touch_updated_at on gratitud.kit_settings;
create trigger kit_settings_touch_updated_at before update on gratitud.kit_settings
  for each row execute function shared.touch_updated_at();
