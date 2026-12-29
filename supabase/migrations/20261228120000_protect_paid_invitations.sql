-- A paid invitation that an admin took offline has status 'draft' again, but it isn't a draft the
-- host may throw away. "Unpaid draft" means: status = 'draft' and paid_tier is null.

-- Hosts can delete only their own unpaid drafts.
alter policy "hosts delete own drafts" on public.invitations
  using (user_id = (select auth.uid()) and status = 'draft' and paid_tier is null);

-- It can't be deleted any more, so it must not use up one of the host's 5 drafts.
-- Same function as 20261205090000_draft_limit.sql, plus the paid_tier condition.
create or replace function public.enforce_draft_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Serialise concurrent inserts by the same host so two tabs can't both slip past the limit.
  perform pg_advisory_xact_lock(hashtext('draft_limit:' || new.user_id::text));
  if (select count(*) from public.invitations
      where user_id = new.user_id and status = 'draft' and paid_tier is null) >= 5 then
    raise exception 'draft_limit' using errcode = 'P0001', hint = 'A host can keep at most 5 drafts.';
  end if;
  return new;
end;
$$;

revoke all on function public.enforce_draft_limit() from public, anon, authenticated;
