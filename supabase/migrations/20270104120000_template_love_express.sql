-- Love Express: one Premium template, for weddings only, for the design in modules/designs/love-express.
--
-- Safe to apply more than once: it adds the row if it is missing. An update changes
-- only what the design settles (name and theme), never the position, tier or anything else
-- set later.
-- Data only (no schema change).
--
-- Order: after 20270103120000_template_butterfly_waltz.sql, and deploy the app code that knows the
-- 'love-express' layout first (older code would show this template in the Classic design).
-- Rollback: hide it, never delete it, because invitations may already use it:
--   update public.templates set active = false where id = 'love-express';
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
values (
  'love-express',
  'រថភ្លើងស្នេហា',
  'Love Express',
  'wedding'::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#FFF3D8', 'fg', '#103F49', 'accent', '#592F26', 'ctaFg', '#FFF3D8', 'layout', 'love-express'),
  62
)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
