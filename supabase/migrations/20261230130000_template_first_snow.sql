-- First Snow: one Premium template per event type, for the design in
-- modules/designs/first-snow.
--
-- Safe to apply more than once: it adds the two rows if they are missing. An update changes
-- only what the design settles (name and theme), never the position, tier or anything else
-- set later.
-- Data only (no schema change).
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
select
  'first-snow' || e.suffix,
  'ព្រិលដំបូង',
  'First Snow',
  e.event_type::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#F9F8F3', 'fg', '#153B32', 'accent', '#972C3C', 'ctaFg', '#FFFFFF', 'layout', 'first-snow'),
  52 + e.step
from (values ('', 'wedding', 0), ('-engagement', 'engagement', 1)) as e (suffix, event_type, step)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
