-- New layout "modern-minimal" (large type, white space, huge Khmer day numeral).
-- Jasmine uses it. Keep in sync with lib/mock-data.ts.
update public.templates
set theme = theme || '{"layout":"modern-minimal"}'::jsonb
where id = 'jasmine';
