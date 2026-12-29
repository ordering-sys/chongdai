-- Rumduol gets its own design, "rumduol" (a palm-paper letter on a veranda, with photographs
-- behind bamboo blinds), instead of the older "palm-scroll".
-- Only `theme.layout` of the row "rumduol" changes, and only while it is unset or "palm-scroll",
-- so a layout someone chose on purpose, and every other key, stays. Safe to run again.
-- Classic Ivory ("ivory") is not touched. Keep in sync with lib/mock-data.ts.
--
-- Release order: deploy the app first, then run this. An app that does not know "rumduol" yet
-- shows such an invitation in the classic design (toLayout in lib/data/mappers.ts).
--
-- Before running it, write down the value it replaces (null means the key is missing):
--   select id, theme->'layout' as previous_layout from public.templates where id = 'rumduol';
--
-- Rollback to that value, before taking the app back. It does nothing if the layout has been
-- changed again since. If the value was "palm-scroll":
--   update public.templates set theme = theme || '{"layout":"palm-scroll"}'::jsonb
--   where id = 'rumduol' and theme->>'layout' = 'rumduol';
-- If the key was missing:
--   update public.templates set theme = theme - 'layout'
--   where id = 'rumduol' and theme->>'layout' = 'rumduol';
update public.templates
set theme = theme || '{"layout":"rumduol"}'::jsonb
where id = 'rumduol'
  and coalesce(theme->>'layout', 'palm-scroll') = 'palm-scroll';
