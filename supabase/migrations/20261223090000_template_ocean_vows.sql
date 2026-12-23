-- New Premium template: Ocean Vows (សច្ចាស្នេហ៍មាត់សមុទ្រ), a luxury wedding beside a
-- tropical sea: white silk that parts on a mother-of-pearl seal, the couple in a
-- pearl arch, pearl stationery and a sunset closing. Uses the new "ocean-vows" layout.
-- The design suits both event types, and a template has one, so there are two rows.
-- Keep in sync with lib/mock-data.ts.
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position) values
  ('ocean', 'សច្ចាស្នេហ៍មាត់សមុទ្រ', 'Ocean Vows', 'wedding', 'premium',
   '{"bg":"#FCFBF7","fg":"#123F4B","accent":"#247C80","ctaFg":"#FFFFFF","layout":"ocean-vows"}', 12),
  ('ocean-engagement', 'សច្ចាស្នេហ៍មាត់សមុទ្រ', 'Ocean Vows', 'engagement', 'premium',
   '{"bg":"#FCFBF7","fg":"#123F4B","accent":"#247C80","ctaFg":"#FFFFFF","layout":"ocean-vows"}', 13)
on conflict (id) do nothing;
