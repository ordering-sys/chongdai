-- Limits for the AI sales chat on the landing page (/api/assistant).
--
-- Every AI answer costs money and the chat needs no account, so the server asks this function
-- before each one. It counts answers per visitor per hour, and for the whole site per day (UTC).
-- `bucket` is 'site' or a keyed hash of the visitor's IP address, never the address itself.
-- No chat text is stored. Counts are deleted after 2 days.
--
-- Changes no existing data. Until this is run, the chat gives its ready-made answers only.
-- Rollback: drop function public.take_assistant_turn(text, integer, integer); drop table public.assistant_usage;

create table public.assistant_usage (
  bucket       text not null,
  window_start timestamptz not null,
  turns        integer not null default 0,
  primary key (bucket, window_start)
);

-- No policies: only the server (service role) touches it.
alter table public.assistant_usage enable row level security;
revoke all on public.assistant_usage from public, anon, authenticated;

-- 'ok' (and counts the turn), 'visitor' (this visitor's hour is used up) or 'site' (today's total is).
create function public.take_assistant_turn(p_visitor text, p_visitor_limit integer, p_site_limit integer)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_hour timestamptz := date_trunc('hour', now());
  v_day  timestamptz := date_trunc('day', now(), 'UTC');
begin
  -- One at a time, so parallel requests can't slip past a limit.
  perform pg_advisory_xact_lock(hashtext('assistant_usage'));
  delete from public.assistant_usage where window_start < now() - interval '2 days';

  if coalesce((select turns from public.assistant_usage where bucket = 'v:' || p_visitor and window_start = v_hour), 0) >= p_visitor_limit then
    return 'visitor';
  end if;
  if coalesce((select turns from public.assistant_usage where bucket = 'site' and window_start = v_day), 0) >= p_site_limit then
    return 'site';
  end if;

  insert into public.assistant_usage as u (bucket, window_start, turns)
  values ('v:' || p_visitor, v_hour, 1), ('site', v_day, 1)
  on conflict (bucket, window_start) do update set turns = u.turns + 1;
  return 'ok';
end;
$$;

revoke all on function public.take_assistant_turn(text, integer, integer) from public, anon, authenticated;
grant execute on function public.take_assistant_turn(text, integer, integer) to service_role;
