-- Admin console: where each design appears in the templates section of the public home page.
--   first:  shown straight away
--   more:   shown after "Show all designs"
--   hidden: not on the home page (hosts can still pick it)
-- Separate from `active`, which decides whether hosts can pick a template. An inactive
-- template is never on the home page, because only active rows are publicly readable.
-- A design with one template per event type keeps the same value on both rows.
-- Safe to apply more than once: the starting values are set only when the column is new.
do $$
begin
  if not exists (
    select 1 from information_schema.columns
    where table_schema = 'public' and table_name = 'templates' and column_name = 'home_place'
  ) then
    alter table public.templates
      add column home_place text not null default 'more'
      constraint templates_home_place_check check (home_place in ('first', 'more', 'hidden'));

    -- The six designs the home page led with until now.
    update public.templates set home_place = 'first'
    where regexp_replace(id, '-engagement$', '') in ('emerald', 'heritage', 'parisian', 'sapphire', 'pavilion', 'scarlet');
  end if;
end $$;
