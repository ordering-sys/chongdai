-- Water Moon: one Premium template per event type, for the design in
-- modules/designs/water-moon.
--
-- Safe to apply more than once: it adds the two rows if they are missing. An update changes
-- only what the design settles (name and theme), never the position, tier or anything else
-- set later.
-- Data only (no schema change).
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
select
  'water-moon' || e.suffix,
  'បណ្ដែតប្រទីប',
  'Water Moon',
  e.event_type::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#101B40', 'fg', '#FFF7E8', 'accent', '#F5BC62', 'ctaFg', '#14203F', 'layout', 'water-moon'),
  56 + e.step
from (values ('', 'wedding', 0), ('-engagement', 'engagement', 1)) as e (suffix, event_type, step)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
