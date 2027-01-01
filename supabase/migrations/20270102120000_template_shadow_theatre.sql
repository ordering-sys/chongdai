-- Shadow Theatre: one Premium template per event type, for the design in
-- modules/designs/shadow-theatre.
--
-- Safe to apply more than once: it adds the two rows if they are missing. An update changes
-- only what the design settles (name and theme), never the position, tier or anything else
-- set later.
-- Data only (no schema change).
--
-- Order: after 20270101120000_template_water_moon.sql, and deploy the app code that knows the
-- 'shadow-theatre' layout first (older code would show these templates in the Classic design).
-- Rollback: hide them, never delete them, because invitations may already use them:
--   update public.templates set active = false where id in ('shadow-theatre', 'shadow-theatre-engagement');
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
select
  'shadow-theatre' || e.suffix,
  'ល្ខោនស្បែក',
  'Shadow Theatre',
  e.event_type::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#17110F', 'fg', '#FFF0D2', 'accent', '#F4B456', 'ctaFg', '#21140E', 'layout', 'shadow-theatre'),
  58 + e.step
from (values ('', 'wedding', 0), ('-engagement', 'engagement', 1)) as e (suffix, event_type, step)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
