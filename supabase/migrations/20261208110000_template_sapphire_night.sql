-- New Premium engagement template: Sapphire Night (រាត្រីត្បូងនីល), deep navy with a
-- faint Khmer flower pattern and gold ornaments. Uses the new "sapphire-night"
-- layout. Keep in sync with lib/mock-data.ts.
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position) values
  ('sapphire', 'រាត្រីត្បូងនីល', 'Sapphire Night', 'engagement', 'premium',
   '{"bg":"#0E1F3A","fg":"#F6EBD0","accent":"#C9A24B","ctaFg":"#2B2B2B","layout":"sapphire-night"}', 11)
on conflict (id) do nothing;
