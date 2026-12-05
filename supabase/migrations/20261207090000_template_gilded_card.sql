-- New Premium wedding template: Gilded Card (លិខិតមាស), a printed ivory card with a
-- double gold rule, corner flourishes and navy ink. Uses the new "gilded-card"
-- layout. Keep in sync with lib/mock-data.ts.
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position) values
  ('gilded', 'លិខិតមាស', 'Gilded Card', 'wedding', 'premium',
   '{"bg":"#FBF7EE","fg":"#1F2A44","accent":"#B08D3C","ctaFg":"#FFFFFF","layout":"gilded-card"}', 10)
on conflict (id) do nothing;
