-- Balloon Sky: one Premium birthday template, for the design in modules/designs/birthday-balloon-sky.
--
-- Safe to apply more than once: it adds the row if it is missing. An update changes only what
-- the design settles (name and theme), never the position, tier or anything else set later.
-- Data only (no schema change).
--
-- Order: deploy the app code that knows the 'birthday-balloon-sky' layout first (older code would show
-- this template in the Classic design), then apply, in this order:
--   20261230120000_event_categories.sql   (the 'birthday' event type; commit it before this file)
--   20270102140000_activity_log.sql
--   20270105120000_template_deco_soiree.sql (positions 63 and 64)
--   20270106120000_birthday_fields.sql    (the celebrant's name, hosts, relation and age)
--   this file
-- Until this row exists, hosts can't choose Birthday: the picker shows only templates in the database.
--
-- Read-only check before: both must return no rows.
--   select id, position from public.templates where id = 'birthday-balloon-sky' or position = 65;
--   select id from public.templates where theme->>'layout' = 'birthday-balloon-sky';
-- Read-only check after: one row, birthday, premium.
--   select id, event_type, tier, position, active from public.templates where theme->>'layout' = 'birthday-balloon-sky';
-- Rollback: hide it, never delete it, because invitations may already use it:
--   update public.templates set active = false where id = 'birthday-balloon-sky';
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
values (
  'birthday-balloon-sky',
  'ប៉ោងប៉ោងលើមេឃ',
  'Balloon Sky',
  'birthday'::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#FFF9EC', 'fg', '#17364D', 'accent', '#F699B4', 'ctaFg', '#17364D', 'layout', 'birthday-balloon-sky'),
  65
)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
