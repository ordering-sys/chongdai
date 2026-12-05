-- A host can keep at most 5 unpaid drafts at a time. Live invitations don't count.
-- Raises SQLSTATE P0001 with message 'draft_limit' so the app can show a friendly message.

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
      where user_id = new.user_id and status = 'draft') >= 5 then
    raise exception 'draft_limit' using errcode = 'P0001', hint = 'A host can keep at most 5 drafts.';
  end if;
  return new;
end;
$$;

revoke all on function public.enforce_draft_limit() from public, anon, authenticated;

drop trigger if exists invitations_draft_limit on public.invitations;
create trigger invitations_draft_limit
  before insert on public.invitations
  for each row execute function public.enforce_draft_limit();
