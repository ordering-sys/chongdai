-- Activity log for the admin console's Audit page: what hosts and guests do in the host app.
-- What staff do stays in admin_audit_log; the view activity_feed shows both together.
--
-- Triggers write it, so no code path can be missed. Only the event is stored, never what was typed:
-- no guest names, replies, messages or gift details. Opens are not logged (public.views counts them).
-- Logging never stops the change itself: if a log write fails, it only raises a warning.
-- Rows are deleted after 12 months (modules/retention) and with the host's account.
--
-- Rollback: drop view public.activity_feed; drop table public.activity_log cascade;
--   drop function public.activity_on_invitation(), public.activity_on_content(), public.activity_on_reply(),
--     public.activity_on_payment(), public.activity_on_profile() cascade;
--   drop function public.log_activity(text, uuid, uuid, text, text, text, text, jsonb), public.log_invitation_edit(uuid, text[]);

create table public.activity_log (
  id            bigint generated always as identity primary key,
  actor         text not null check (actor in ('host', 'guest', 'system')),
  -- No foreign keys: a row must never block deleting an account or an invitation.
  user_id       uuid,
  invitation_id uuid,
  action        text not null check (action ~ '^[a-z_]{2,40}$'),
  target_type   text not null check (target_type in ('account', 'invitation', 'payment')),
  target_id     text not null check (char_length(target_id) <= 128),
  -- The invitation's slug or the payment's reference, kept so the row still reads well once they are gone.
  label         text not null default '' check (char_length(label) <= 128),
  details       jsonb not null default '{}'::jsonb check (jsonb_typeof(details) = 'object' and pg_column_size(details) < 4096),
  created_at    timestamptz not null default now()
);

create index activity_log_created_at_idx on public.activity_log (created_at desc);
create index activity_log_invitation_idx on public.activity_log (invitation_id, created_at desc);
create index activity_log_user_idx on public.activity_log (user_id);

alter table public.activity_log enable row level security;
revoke all on table public.activity_log from public, anon, authenticated;
grant select, insert, delete on table public.activity_log to service_role;

-- ---------------------------------------------------------------------------
-- Writers
-- ---------------------------------------------------------------------------
create function public.log_activity(
  p_actor text, p_user uuid, p_invitation uuid, p_action text,
  p_target_type text, p_target_id text, p_label text, p_details jsonb default '{}'::jsonb
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.activity_log (actor, user_id, invitation_id, action, target_type, target_id, label, details)
  values (p_actor, p_user, p_invitation, p_action, p_target_type, p_target_id, coalesce(p_label, ''), p_details);
exception when others then
  raise warning 'activity_log: % not logged: %', p_action, sqlerrm;
end;
$$;

-- The editor saves every few seconds, so edits within 30 minutes share one row that lists the parts changed.
create function public.log_invitation_edit(p_invitation uuid, p_parts text[])
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_inv record;
  v_row record;
begin
  select user_id, slug, purged_at into v_inv from public.invitations where id = p_invitation;
  -- Not found: the invitation is being deleted, and its photos and guests go with it.
  if not found or v_inv.purged_at is not null then return; end if;

  select id, details into v_row
    from public.activity_log
   where invitation_id = p_invitation and action = 'invitation_edited' and created_at > now() - interval '30 minutes'
   order by created_at desc limit 1
   for update;
  if found then
    update public.activity_log
       set details = jsonb_build_object('parts', (
             select jsonb_agg(distinct part)
               from (select jsonb_array_elements_text(v_row.details -> 'parts') as part union select unnest(p_parts)) s))
     where id = v_row.id and not (v_row.details -> 'parts') @> to_jsonb(p_parts);
  else
    perform public.log_activity('host', v_inv.user_id, p_invitation, 'invitation_edited', 'invitation',
      p_invitation::text, v_inv.slug, jsonb_build_object('parts', to_jsonb(p_parts)));
  end if;
exception when others then
  raise warning 'activity_log: edit not logged: %', sqlerrm;
end;
$$;

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------
create function public.activity_on_invitation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_host boolean := auth.uid() is not null;
  v_parts text[] := '{}';
begin
  if tg_op = 'INSERT' then
    perform public.log_activity('host', new.user_id, new.id, 'invitation_created', 'invitation', new.id::text, new.slug,
      jsonb_build_object('design', new.template_id));
    return null;
  end if;

  if tg_op = 'DELETE' then
    -- When the whole account is being deleted, leave nothing behind.
    if exists (select 1 from public.profiles where id = old.user_id) then
      perform public.log_activity(case when v_host then 'host' else 'system' end, old.user_id, old.id,
        'invitation_deleted', 'invitation', old.id::text, old.slug);
    end if;
    return null;
  end if;

  if old.purged_at is null and new.purged_at is not null then
    perform public.log_activity('system', new.user_id, new.id, 'invitation_content_deleted', 'invitation', new.id::text, new.slug);
    return null;
  end if;
  if old.published_at is null and new.published_at is not null then
    perform public.log_activity('host', new.user_id, new.id, 'invitation_published', 'invitation', new.id::text, new.slug,
      jsonb_build_object('plan', new.paid_tier));
  end if;

  if (old.gift_qr_url, old.gift_note_km, old.gift_note_en) is distinct from (new.gift_qr_url, new.gift_note_km, new.gift_note_en) then
    v_parts := v_parts || 'gift KHQR'::text;
  end if;
  -- Staff replacing a built-in song also changes music_url; that isn't the host's doing.
  if old.custom_music_ref is distinct from new.custom_music_ref
     or (v_host and (old.music_url, old.music_muted_default) is distinct from (new.music_url, new.music_muted_default)) then
    v_parts := v_parts || 'music'::text;
  end if;
  if v_host then
    if old.template_id is distinct from new.template_id then v_parts := v_parts || 'design'::text; end if;
    if (old.bride_km, old.bride_en, old.groom_km, old.groom_en, old.parents)
       is distinct from (new.bride_km, new.bride_en, new.groom_km, new.groom_en, new.parents) then
      v_parts := v_parts || 'names'::text;
    end if;
    if (old.event_date, old.start_time, old.schedule) is distinct from (new.event_date, new.start_time, new.schedule) then
      v_parts := v_parts || 'date and schedule'::text;
    end if;
    if (old.venue_name_km, old.venue_name_en, old.venue_address_km, old.venue_address_en, old.lat, old.lng)
       is distinct from (new.venue_name_km, new.venue_name_en, new.venue_address_km, new.venue_address_en, new.lat, new.lng) then
      v_parts := v_parts || 'venue'::text;
    end if;
  end if;
  if cardinality(v_parts) > 0 then perform public.log_invitation_edit(new.id, v_parts); end if;
  return null;
end;
$$;

-- Photos, the guest list and the gift ledger: says which one changed, never what is in it.
create function public.activity_on_content()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_invitation uuid;
  v_slug text;
  v_owner uuid;
begin
  if tg_op = 'DELETE' then
    if auth.uid() is null then return null; end if; -- the retention job
    v_invitation := old.invitation_id;
  else
    v_invitation := new.invitation_id;
  end if;

  if tg_table_name = 'invitation_guests' and tg_op = 'UPDATE' then
    if old.opened_at is null and new.opened_at is not null then
      select slug, user_id into v_slug, v_owner from public.invitations where id = v_invitation;
      perform public.log_activity('guest', v_owner, v_invitation, 'personal_link_opened', 'invitation', v_invitation::text, v_slug);
      return null;
    end if;
    if (old.title, old.name_km, old.name_en, old.companion) is not distinct from (new.title, new.name_km, new.name_en, new.companion) then
      return null;
    end if;
  end if;

  perform public.log_invitation_edit(v_invitation, array[tg_argv[0]]);
  return null;
end;
$$;

create function public.activity_on_reply()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_slug text;
  v_owner uuid;
begin
  select slug, user_id into v_slug, v_owner from public.invitations where id = new.invitation_id;
  perform public.log_activity('guest', v_owner, new.invitation_id, 'reply_sent', 'invitation', new.invitation_id::text, v_slug);
  return null;
end;
$$;

create function public.activity_on_payment()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_action text;
begin
  if tg_op = 'INSERT' then
    v_action := 'payment_started';
  elsif old.status is distinct from new.status and new.status::text = 'paid' then
    v_action := 'payment_received';
  elsif old.status is distinct from new.status and new.status::text = 'expired' then
    v_action := 'payment_expired';
  else
    return null; -- refunds are made by staff and are in admin_audit_log
  end if;
  perform public.log_activity(case when tg_op = 'INSERT' then 'host' else 'system' end, new.user_id, new.invitation_id,
    v_action, 'payment', new.id::text, new.provider_ref,
    jsonb_build_object('plan', new.plan, 'kind', new.kind, 'currency', new.currency,
      'amount_usd_cents', new.amount_usd_cents, 'amount_khr', new.amount_khr));
  return null;
end;
$$;

create function public.activity_on_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'DELETE' then
    begin
      delete from public.activity_log where user_id = old.id;
    exception when others then
      raise warning 'activity_log: rows of a deleted account not removed: %', sqlerrm;
    end;
  else
    perform public.log_activity('host', new.id, null, 'account_created', 'account', new.id::text, '');
  end if;
  return null;
end;
$$;

create trigger activity_log_invitations after insert or update or delete on public.invitations
  for each row execute function public.activity_on_invitation();
create trigger activity_log_photos after insert or delete on public.photos
  for each row execute function public.activity_on_content('photos');
create trigger activity_log_guests after insert or update or delete on public.invitation_guests
  for each row execute function public.activity_on_content('guest list');
create trigger activity_log_gifts after insert or update or delete on public.gift_entries
  for each row execute function public.activity_on_content('gift ledger');
create trigger activity_log_rsvps after insert on public.rsvps
  for each row execute function public.activity_on_reply();
create trigger activity_log_payments after insert or update on public.payments
  for each row execute function public.activity_on_payment();
create trigger activity_log_profiles after insert or delete on public.profiles
  for each row execute function public.activity_on_profile();

revoke all on function public.log_activity(text, uuid, uuid, text, text, text, text, jsonb) from public, anon, authenticated;
revoke all on function public.log_invitation_edit(uuid, text[]) from public, anon, authenticated;
revoke all on function public.activity_on_invitation() from public, anon, authenticated;
revoke all on function public.activity_on_content() from public, anon, authenticated;
revoke all on function public.activity_on_reply() from public, anon, authenticated;
revoke all on function public.activity_on_payment() from public, anon, authenticated;
revoke all on function public.activity_on_profile() from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Staff signing in and out of the console is logged too
-- ---------------------------------------------------------------------------
alter table public.admin_audit_log drop constraint if exists admin_audit_log_target_type_check;
alter table public.admin_audit_log add constraint admin_audit_log_target_type_check
  check (target_type in ('payment', 'invitation', 'plan', 'template', 'music_track', 'admin'));

-- ---------------------------------------------------------------------------
-- Both logs as one list
-- ---------------------------------------------------------------------------
create view public.activity_feed with (security_invoker = true) as
select 'admin-' || a.id as id, 'admin'::text as actor, a.admin_email as email, a.action, a.target_type, a.target_id,
       coalesce(i.slug, pay.provider_ref, a.target_id) as label,
       coalesce(i.id, pay.invitation_id) as invitation_id, a.reason, a.details, a.created_at
  from public.admin_audit_log a
  left join public.invitations i on a.target_type = 'invitation' and i.id::text = a.target_id
  left join public.payments pay on a.target_type = 'payment' and pay.id::text = a.target_id
union all
select 'app-' || l.id, l.actor, p.email, l.action, l.target_type, l.target_id, l.label,
       i.id, null, l.details, l.created_at
  from public.activity_log l
  left join public.profiles p on p.id = l.user_id
  left join public.invitations i on i.id = l.invitation_id;

revoke all on public.activity_feed from public, anon, authenticated;
grant select on public.activity_feed to service_role;

-- ---------------------------------------------------------------------------
-- What already happened in the last 12 months, as far as other tables still know it
-- ---------------------------------------------------------------------------
insert into public.activity_log (actor, user_id, invitation_id, action, target_type, target_id, label, details, created_at)
select * from (
  select 'host', p.id, null::uuid, 'account_created', 'account', p.id::text, '', '{}'::jsonb, p.created_at as at
    from public.profiles p
  union all
  select 'host', i.user_id, i.id, 'invitation_created', 'invitation', i.id::text, i.slug, '{}'::jsonb, i.created_at
    from public.invitations i
  union all
  select 'host', i.user_id, i.id, 'invitation_published', 'invitation', i.id::text, i.slug,
         jsonb_build_object('plan', i.paid_tier), i.published_at
    from public.invitations i where i.published_at is not null
  union all
  select 'system', y.user_id, y.invitation_id, 'payment_received', 'payment', y.id::text, y.provider_ref,
         jsonb_build_object('plan', y.plan, 'kind', y.kind, 'currency', y.currency,
           'amount_usd_cents', y.amount_usd_cents, 'amount_khr', y.amount_khr), y.paid_at
    from public.payments y where y.paid_at is not null
  union all
  select 'guest', i.user_id, i.id, 'reply_sent', 'invitation', i.id::text, i.slug, '{}'::jsonb, r.created_at
    from public.rsvps r join public.invitations i on i.id = r.invitation_id
) past
where past.at > now() - interval '12 months'
order by past.at;
