-- Khmer Kite: one Premium template per event type, for the design in
-- modules/designs/khmer-kite.
--
-- Safe to apply more than once: it adds the two rows if they are missing. An update changes
-- only what the design settles (name and theme), never the position, tier or anything else
-- set later.
-- Data only (no schema change).
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
select
  'kite' || e.suffix,
  'ខ្លែងខ្មែរ',
  'Khmer Kite',
  e.event_type::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#FBFAF6', 'fg', '#173650', 'accent', '#BE3419', 'ctaFg', '#FFFFFF', 'layout', 'khmer-kite'),
  46 + e.step
from (values ('', 'wedding', 0), ('-engagement', 'engagement', 1)) as e (suffix, event_type, step)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
