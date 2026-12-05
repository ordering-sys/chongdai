-- New layout "palm-scroll" (one palm-leaf sheet between two rollers).
-- Classic Ivory and Rumduol use it. Keep in sync with lib/mock-data.ts.
update public.templates
set theme = theme || '{"layout":"palm-scroll"}'::jsonb
where id in ('ivory', 'rumduol');
