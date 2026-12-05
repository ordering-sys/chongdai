-- New layout "photo-story" (full-width photo chapters). Jade Garden uses it.
-- Keep in sync with lib/mock-data.ts.
update public.templates
set theme = theme || '{"layout":"photo-story"}'::jsonb
where id = 'jade';
