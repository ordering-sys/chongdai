-- Neang Neak Legend: one Premium template per event type, for the design in
-- modules/designs/neang-neak.
--
-- Safe to apply more than once: it adds the two rows if they are missing. An update changes
-- only what the design settles (name and theme), never the position, tier or anything else
-- set later.
-- Data only (no schema change).
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
select
  'neang-neak' || e.suffix,
  'ព្រះថោង នាងនាគ',
  'Neang Neak Legend',
  e.event_type::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#F7F1E4', 'fg', '#102F32', 'accent', '#0B5054', 'ctaFg', '#FFFFFF', 'layout', 'neang-neak'),
  50 + e.step
from (values ('', 'wedding', 0), ('-engagement', 'engagement', 1)) as e (suffix, event_type, step)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
