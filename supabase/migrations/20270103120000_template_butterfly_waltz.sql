-- Butterfly Waltz: one Premium template per event type, for the design in
-- modules/designs/butterfly-waltz.
--
-- Safe to apply more than once: it adds the two rows if they are missing. An update changes
-- only what the design settles (name and theme), never the position, tier or anything else
-- set later.
-- Data only (no schema change).
--
-- Order: after 20270102120000_template_shadow_theatre.sql, and deploy the app code that knows the
-- 'butterfly-waltz' layout first (older code would show these templates in the Classic design).
-- Rollback: hide them, never delete them, because invitations may already use them:
--   update public.templates set active = false where id in ('butterfly-waltz', 'butterfly-waltz-engagement');
insert into public.templates (id, name_km, name_en, event_type, tier, theme, position)
select
  'butterfly-waltz' || e.suffix,
  'របាំមេអំបៅ',
  'Butterfly Waltz',
  e.event_type::public.event_type,
  'premium'::public.tier,
  jsonb_build_object('bg', '#FFF8E3', 'fg', '#23483F', 'accent', '#23665F', 'ctaFg', '#FFF8E3', 'layout', 'butterfly-waltz'),
  60 + e.step
from (values ('', 'wedding', 0), ('-engagement', 'engagement', 1)) as e (suffix, event_type, step)
on conflict (id) do update
  set name_km = excluded.name_km,
      name_en = excluded.name_en,
      theme = templates.theme || excluded.theme;
