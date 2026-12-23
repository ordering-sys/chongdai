-- New Premium template: Orchid Mist (អ័រគីដេក្នុងអ័ព្ទ), a secret garden in
-- morning mist: open wrought-iron gates that swing on a botanical wax seal, a
-- glasshouse walk under white moth orchids, cotton paper and vellum chapters,
-- and the same view at golden hour to close. Uses the new "orchid-mist" layout.
-- The design suits both event types, and a template has one, so there are two rows.
-- Data only (no schema change). Keep in sync with lib/mock-data.ts.
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position) values
  ('orchid', 'អ័រគីដេក្នុងអ័ព្ទ', 'Orchid Mist', 'wedding', 'premium',
   '{"bg":"#F8F7F2","fg":"#1C352B","accent":"#365B46","ctaFg":"#FFFFFF","layout":"orchid-mist"}', 16),
  ('orchid-engagement', 'អ័រគីដេក្នុងអ័ព្ទ', 'Orchid Mist', 'engagement', 'premium',
   '{"bg":"#F8F7F2","fg":"#1C352B","accent":"#365B46","ctaFg":"#FFFFFF","layout":"orchid-mist"}', 17)
on conflict (id) do nothing;
