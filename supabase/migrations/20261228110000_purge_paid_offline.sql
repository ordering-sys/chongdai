-- Data retention: a paid invitation that an admin took offline (status back to 'draft') now ends on
-- the same schedule as a live one. The cleanup job no longer deletes it as an "unpaid draft"
-- (modules/retention/server/retention.ts), so without this its content would be kept forever.
--
-- Only the status = 'live' condition is gone. Unpaid drafts still never match: they have no
-- paid_tier to join a plan on, and online_until() is null without published_at.
create or replace function public.retention_due_purges(p_grace_days integer default 30, p_limit integer default 50)
returns table (id uuid, user_id uuid, slug text)
language sql
stable
security definer
set search_path = ''
as $$
  select i.id, i.user_id, i.slug
    from public.invitations i
    join public.plans p on p.tier = i.paid_tier
   where i.purged_at is null
     and public.online_until(i.event_date, i.published_at, p.online_months) + p_grace_days < public.khmer_today()
   order by i.event_date
   limit p_limit;
$$;

revoke all on function public.retention_due_purges(integer, integer) from public, anon, authenticated;
grant execute on function public.retention_due_purges(integer, integer) to service_role;
