-- The Premium template collection: every design in the plan, added in one go so
-- there is no migration to apply each time a design is finished.
--
-- Safe to apply at any time and more than once: a row that already exists keeps its
-- names and colours, and only gets its design back if it was reset to "classic" (see
-- the catch-up at the end). Orchid Mist, Ocean Vows and Khmer Heritage also have their own
-- migrations (20261223090000 to 20261223110000); they are repeated here so this file
-- is enough by itself, in either order.
--
-- The rows alone show nothing to hosts. The app lists templates from
-- lib/mock-data.ts, so a design appears only when its code is added there. Use the
-- same ids then. Names and colours of designs that are not built yet are a starting
-- point: if a finished design changes them, update its rows in a new migration.
--
-- The designs suit both event types, and a template has one, so there are two rows each.
-- Data only (no schema change).
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
select
  d.id || e.suffix,
  d.name_km,
  d.name_en,
  e.event_type::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', d.bg, 'fg', d.fg, 'accent', d.accent, 'ctaFg', d.cta_fg, 'layout', d.layout),
  d.position + e.step
from (values
  -- id, Khmer name, English name, bg, fg, accent, ctaFg, layout, position of the wedding row
  -- Built.
  ('ocean',      'សច្ចាស្នេហ៍មាត់សមុទ្រ', 'Ocean Vows',       '#FCFBF7', '#123F4B', '#247C80', '#FFFFFF', 'ocean-vows',       12),
  ('heritage',   'មរតកខ្មែរ',            'Khmer Heritage',   '#F7EEDB', '#30251C', '#174E40', '#FFFFFF', 'khmer-heritage',   14),
  ('orchid',     'អ័រគីដេក្នុងអ័ព្ទ',       'Orchid Mist',      '#F8F7F2', '#1C352B', '#365B46', '#FFFFFF', 'orchid-mist',      16),
  -- Not built yet; names and colours from docs/<design>-prompt.md.
  ('velvet',     'ស្នេហ៍ក្រណាត់កាម្ញី',     'Velvet Romance',   '#511322', '#FBF4E8', '#E9D4AE', '#30151D', 'velvet-romance',   18),
  ('parisian',   'សំបុត្រពីប៉ារីស',         'Parisian Letters', '#FBF8F1', '#20364C', '#426587', '#FFFFFF', 'parisian-letters', 20),
  ('moonlit',    'សួនក្រោមពន្លឺចន្ទ',       'Moonlit Garden',   '#181629', '#F8F6FA', '#D6C9EC', '#282139', 'moonlit-garden',   22),
  -- Not built yet; names and colours to confirm with the design.
  ('crystal',    'វិមានកែវ',             'Crystal Palace',   '#F6F9FB', '#22303C', '#44667F', '#FFFFFF', 'crystal-palace',   24),
  ('autumn',     'ចម្រៀងសរទរដូវ',        'Autumn Serenade',  '#FAF1E4', '#3A2418', '#9A4A1F', '#FFFFFF', 'autumn-serenade',  26),
  ('celestial',  'ស្នេហាក្រោមផ្កាយ',       'Celestial Love',   '#131A3D', '#F3EFE2', '#D8BE82', '#1A1D33', 'celestial-love',   28),
  ('silk-stone', 'សូត្រ និងសិលា',         'Silk & Stone',     '#F5F3EF', '#2A2927', '#6B5E52', '#FFFFFF', 'silk-and-stone',   30),
  ('lavender',   'វិមានឡាវេនឌ័រ',         'Lavender Château', '#F8F5FA', '#33294A', '#6C5596', '#FFFFFF', 'lavender-chateau', 32),
  ('pearl',      'បទភ្លេងគុជ',            'Pearl Sonata',     '#FBF8F4', '#33302E', '#85604E', '#FFFFFF', 'pearl-sonata',     34),
  ('emerald',    'រាជវង្សមរកត',           'Emerald Dynasty',  '#0E3B2E', '#F4EFDD', '#D3B46A', '#17231D', 'emerald-dynasty',  36),
  ('scarlet',    'សន្យាស្នេហ៍ក្រហម',       'Scarlet Promise',  '#8E1B1F', '#FBF1DF', '#EBCB88', '#3A0D10', 'scarlet-promise',  38),
  ('harvest',    'រដូវច្រូតកាត់មាស',       'Golden Harvest',   '#FBF2DC', '#3B2A14', '#875410', '#FFFFFF', 'golden-harvest',   40)
) as d (id, name_km, name_en, bg, fg, accent, cta_fg, layout, position)
cross join (values
  ('',            'wedding',    0),
  ('-engagement', 'engagement', 1)
) as e (suffix, event_type, step)
on conflict (id) do update
  set theme = templates.theme || jsonb_build_object('layout', excluded.theme->>'layout')
  where coalesce(templates.theme->>'layout', 'classic') = 'classic';

-- Catch-up for databases where the older template_layout migrations (20261206090000
-- to 20261217100000) were never applied, or were applied after Gilded Card and
-- Sapphire Night and reset them to "classic". Fills in the design of the first 11
-- templates only where it is missing or still "classic", so it does nothing on an
-- up-to-date database and never undoes a design chosen later.
update public.templates as t
set theme = (t.theme - 'decor') || jsonb_build_object('layout', l.layout)
from (values
  ('royal',    'royal-frame'),
  ('lotus',    'classic'),
  ('jasmine',  'modern-minimal'),
  ('angkor',   'angkor-dusk'),
  ('ivory',    'palm-scroll'),
  ('rumduol',  'palm-scroll'),
  ('jade',     'photo-story'),
  ('rose',     'classic'),
  ('pavilion', 'pavilion'),
  ('gilded',   'gilded-card'),
  ('sapphire', 'sapphire-night')
) as l (id, layout)
where t.id = l.id
  and coalesce(t.theme->>'layout', 'classic') = 'classic';
