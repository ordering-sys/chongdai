-- New layout "royal-frame" (the whole page inside one double kbach border).
-- Royal Maroon and Angkor Dusk use it. Keep in sync with lib/mock-data.ts.
update public.templates
set theme = theme || '{"layout":"royal-frame"}'::jsonb
where id in ('royal', 'angkor');
