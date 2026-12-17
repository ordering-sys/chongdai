-- Angkor Dusk gets its own design, "angkor-dusk" (Angkor Wat at sunset, the pink
-- sacred lotus), instead of sharing "royal-frame". Keep in sync with lib/mock-data.ts.
update public.templates
set theme = theme || '{"layout":"angkor-dusk"}'::jsonb
where id = 'angkor';
