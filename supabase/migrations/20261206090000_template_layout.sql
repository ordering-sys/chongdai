-- Each template names the page layout guests see, in theme.layout
-- ("classic" or "pavilion"; the app treats anything else as "classic").
-- Replaces theme.decor, which only Blush Pavilion used.
-- Keep in sync with `templates` in lib/mock-data.ts and LAYOUT ids in
-- modules/guest/components/layouts/index.tsx.
update public.templates
set theme = (theme - 'decor')
  || jsonb_build_object('layout', case when theme->>'decor' = 'pavilion' or id = 'pavilion' then 'pavilion' else 'classic' end);
