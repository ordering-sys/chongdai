-- Golden Lotus gets its own design, "golden-lotus" (a yellow lotus that opens at the foot of
-- a gold arch, and a folding fan of photographs), instead of sharing "classic" with Silk Rose.
-- Only `theme.layout` of the row "lotus" changes, and only while it is unset or "classic", so
-- a layout someone chose on purpose stays. Safe to run again. Keep in sync with lib/mock-data.ts.
--
-- Release order: deploy the app first, then run this. An app that does not know "golden-lotus"
-- yet shows such an invitation in the classic design (toLayout in lib/data/mappers.ts).
-- Rollback, before or after taking the app back:
--   update public.templates set theme = theme || '{"layout":"classic"}'::jsonb
--   where id = 'lotus' and theme->>'layout' = 'golden-lotus';
update public.templates
set theme = theme || '{"layout":"golden-lotus"}'::jsonb
where id = 'lotus'
  and coalesce(theme->>'layout', 'classic') = 'classic';
