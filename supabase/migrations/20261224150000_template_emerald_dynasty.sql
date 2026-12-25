-- Emerald Dynasty is built: give its two rows the finished design's colours (its Khmer name stays).
-- 20261223120000_template_collection.sql added them with a starting name and palette.
--
-- Safe to apply more than once, in any order with that file: it adds the rows if they
-- are missing. An update changes only what the finished design settles (name and theme),
-- never the position, tier or anything else set later.
-- Data only (no schema change).
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
select
  'emerald' || e.suffix,
  'រាជវង្សមរកត',
  'Emerald Dynasty',
  e.event_type::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#104237', 'fg', '#FBF6E9', 'accent', '#E8CF98', 'ctaFg', '#0C2824', 'layout', 'emerald-dynasty'),
  36 + e.step
from (values ('', 'wedding', 0), ('-engagement', 'engagement', 1)) as e (suffix, event_type, step)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
