-- Organizer remains shared.events.brand; these flags control independent site visibility.
-- Preserve the historical shared display of existing events on both sites.
alter table shared.events add column if not exists show_gratitud boolean not null default true;
alter table shared.events add column if not exists show_almas boolean not null default true;
alter table shared.events add column if not exists conditions_note text not null default '';
