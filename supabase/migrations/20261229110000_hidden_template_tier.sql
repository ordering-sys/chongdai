-- Hosts who already use a template that staff later hide (templates.active = false) must keep what
-- its plan includes. invitations_guard() read the templates table with the host's own rights, and
-- hosts can only read active templates, so a hidden Premium template had no plan: uploading a song
-- was refused, and a live Basic invitation could be moved to a Premium template without paying.
--
-- invitations_guard() must NOT become "security definer": is_client_role() tells hosts from the
-- server by current_user, so the locks on status, payment and publishing would stop working.
-- Instead a small helper with its owner's rights returns only the plan of one template.
--
-- The guard below is the one from 20261122090000_init.sql with that single line changed.
-- Changes no data. Safe to run again.
-- Rollback: run the invitations_guard() block of 20261122090000_init.sql again, then
--   drop function public.template_tier(text);

create or replace function public.template_tier(p_template_id text)
returns public.tier
language sql
stable
security definer
set search_path = ''
as $$
  select t.tier from public.templates t where t.id = p_template_id;
$$;

-- The guard runs with the caller's rights, so the API roles need to call the helper.
revoke all on function public.template_tier(text) from public;
grant execute on function public.template_tier(text) to authenticated, service_role;

create or replace function public.invitations_guard()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_template_tier public.tier;
  v_tier          public.tier;
  v_custom_music  boolean;
  v_prefix        text;
begin
  if public.is_client_role() then
    if tg_op = 'INSERT' then
      new.status := 'draft';
      new.published_at := null;
      new.paid_tier := null;
      if new.user_id is distinct from auth.uid() then
        raise exception 'forbidden' using errcode = '42501';
      end if;
    else
      if new.status is distinct from old.status
         or new.published_at is distinct from old.published_at
         or new.paid_tier is distinct from old.paid_tier then
        raise exception 'status_change_forbidden'
          using errcode = '42501', hint = 'Invitations go live only through the payment webhook.';
      end if;
      if new.id <> old.id or new.user_id <> old.user_id or new.created_at <> old.created_at then
        raise exception 'forbidden' using errcode = '42501';
      end if;
      if old.status = 'live' and new.slug <> old.slug then
        raise exception 'slug_locked' using errcode = 'P0001', hint = 'The link of a live invitation cannot change.';
      end if;
    end if;
  end if;

  v_template_tier := public.template_tier(new.template_id); -- also finds a hidden template
  v_tier := case when new.status = 'live' then coalesce(new.paid_tier, v_template_tier) else v_template_tier end;
  select p.custom_music into v_custom_music from public.plans p where p.tier = v_tier;

  -- A Basic-paid live invitation cannot switch to a Premium template.
  if public.is_client_role() and new.status = 'live' and new.paid_tier = 'basic' and v_template_tier = 'premium'
     and (tg_op = 'INSERT' or new.template_id is distinct from old.template_id) then
    raise exception 'template_requires_upgrade' using errcode = 'P0001';
  end if;

  -- Uploaded song: must sit in this invitation's music folder; Premium only.
  if new.custom_music_ref is not null
     and (tg_op = 'INSERT' or new.custom_music_ref is distinct from old.custom_music_ref) then
    v_prefix := 'storage://music/' || new.user_id::text || '/' || new.id::text || '/';
    if left(new.custom_music_ref, length(v_prefix)) <> v_prefix then
      raise exception 'invalid_music_ref' using errcode = 'P0001';
    end if;
    if not coalesce(v_custom_music, false) then
      raise exception 'custom_music_requires_premium' using errcode = 'P0001';
    end if;
  end if;
  if new.custom_music_ref is null then
    new.custom_music_name := null;
  end if;

  -- 'custom:<anything>' selects the uploaded song.
  if new.music_url like 'custom:%' then
    if new.custom_music_ref is null then
      raise exception 'no_custom_music' using errcode = 'P0001';
    end if;
    new.music_url := new.custom_music_ref;
  end if;

  -- Uploaded song was removed: clear the selection.
  if new.music_url like 'storage://%' and new.music_url is distinct from new.custom_music_ref then
    new.music_url := null;
  end if;

  -- Selected song: null, a built-in track, or (Premium only) the uploaded song.
  if new.music_url is not null and (tg_op = 'INSERT' or new.music_url is distinct from old.music_url) then
    if new.music_url like 'storage://%' then
      if not coalesce(v_custom_music, false) then
        raise exception 'custom_music_requires_premium' using errcode = 'P0001';
      end if;
    elsif not exists (select 1 from public.music_tracks m where m.url = new.music_url and m.active) then
      raise exception 'invalid_music_url' using errcode = 'P0001';
    end if;
  end if;

  -- Gift QR: null or a file in this invitation's gift-qr folder.
  if new.gift_qr_url is not null and (tg_op = 'INSERT' or new.gift_qr_url is distinct from old.gift_qr_url) then
    v_prefix := 'storage://gift-qr/' || new.user_id::text || '/' || new.id::text || '/';
    if left(new.gift_qr_url, length(v_prefix)) <> v_prefix then
      raise exception 'invalid_gift_qr_ref' using errcode = 'P0001';
    end if;
  end if;

  -- Cover photo must belong to this invitation.
  if new.cover_photo_id is not null and (tg_op = 'INSERT' or new.cover_photo_id is distinct from old.cover_photo_id) then
    if not exists (select 1 from public.photos ph where ph.id = new.cover_photo_id and ph.invitation_id = new.id) then
      raise exception 'invalid_cover_photo' using errcode = 'P0001';
    end if;
  end if;

  return new;
end;
$$;
