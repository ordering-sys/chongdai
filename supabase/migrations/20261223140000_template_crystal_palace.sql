-- Crystal Palace is built: give its two rows the finished design's Khmer name and colours.
-- 20261223120000_template_collection.sql added them with a starting name and palette.
--
-- Safe to apply more than once, in any order with that file: it adds the rows if they
-- are missing. An update changes only what the finished design settles (name and theme),
-- never the position, tier or anything else set later.
-- Data only (no schema change).
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
select
  'crystal' || e.suffix,
  'វិមានគ្រីស្តាល់',
  'Crystal Palace',
  e.event_type::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#1B293B', 'fg', '#FCFAF5', 'accent', '#DCE8F2', 'ctaFg', '#172337', 'layout', 'crystal-palace'),
  24 + e.step
from (values ('', 'wedding', 0), ('-engagement', 'engagement', 1)) as e (suffix, event_type, step)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
