-- New Premium template: Khmer Heritage (មរតកខ្មែរ), a royal Cambodian wedding:
-- carved teak gates with real kbach panels that swing open on a gold seal, a
-- courtyard of emerald silk under golden shower, parchment chapters bound in
-- silk and a golden sunset closing. Uses the new "khmer-heritage" layout.
-- The design suits both event types, and a template has one, so there are two rows.
-- Data only (no schema change). Keep in sync with lib/mock-data.ts.
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position) values
  ('heritage', 'មរតកខ្មែរ', 'Khmer Heritage', 'wedding', 'premium',
   '{"bg":"#F7EEDB","fg":"#30251C","accent":"#174E40","ctaFg":"#FFFFFF","layout":"khmer-heritage"}', 14),
  ('heritage-engagement', 'មរតកខ្មែរ', 'Khmer Heritage', 'engagement', 'premium',
   '{"bg":"#F7EEDB","fg":"#30251C","accent":"#174E40","ctaFg":"#FFFFFF","layout":"khmer-heritage"}', 15)
on conflict (id) do nothing;
