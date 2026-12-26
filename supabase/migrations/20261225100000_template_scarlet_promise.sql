-- Scarlet Promise is built: give its two rows the finished design's name and colours.
-- 20261223120000_template_collection.sql added them with a starting Khmer name and palette.
--
-- Safe to apply more than once, in any order with that file: it adds the rows if they
-- are missing. An update changes only what the finished design settles (name and theme),
-- never the position, tier or anything else set later.
-- Data only (no schema change).
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
select
  'scarlet' || e.suffix,
  'ពាក្យសន្យាពណ៌ក្រហម',
  'Scarlet Promise',
  e.event_type::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#FBF4E6', 'fg', '#292325', 'accent', '#781D27', 'ctaFg', '#FFFFFF', 'layout', 'scarlet-promise'),
  38 + e.step
from (values ('', 'wedding', 0), ('-engagement', 'engagement', 1)) as e (suffix, event_type, step)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
