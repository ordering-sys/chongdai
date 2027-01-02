-- Fields for a birthday, and for other events about one name instead of a couple.
-- Every column has a default (or is empty), so weddings and engagements don't change.
-- Only the age is kept, never a birth date.

-- Stop here, changing nothing, if the activity log is missing: this file replaces one of its functions.
do $$
begin
  if to_regprocedure('public.activity_on_invitation()') is null then
    raise exception 'Run 20270102140000_activity_log.sql first, then run this file again.';
  end if;
end;
$$;

alter table public.invitations
  add column main_name_km text not null default '' check (char_length(main_name_km) <= 100),
  add column main_name_en text not null default '' check (char_length(main_name_en) <= 100),
  add column hosts_km     text not null default '' check (char_length(hosts_km) <= 200),
  add column hosts_en     text not null default '' check (char_length(hosts_en) <= 200),
  add column relation     text not null default ''
    check (relation in ('', 'son', 'daughter', 'father', 'mother', 'grandfather', 'grandmother')),
  add column age          smallint check (age between 1 and 120);

comment on column public.invitations.main_name_km is 'The one name of an event that is not a couple''s (the birthday person).';
comment on column public.invitations.hosts_km is 'Who invites, when it is not the couple''s families.';
comment on column public.invitations.relation is 'Who the birthday person is to the hosts.';

-- Same as 20261124110000, plus the main name on an ended invitation.
create or replace function public.get_published_invitation(p_slug text)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select case
    when i.purged_at is null
     and public.khmer_today() <= public.online_until(i.event_date, i.published_at, p.online_months)
    then jsonb_build_object(
      'invitation',
        (to_jsonb(i) - 'paid_tier' - 'custom_music_ref' - 'purged_at')
        || jsonb_build_object(
             'music_url', case when i.music_url like 'storage://%' and not p.custom_music then null else i.music_url end,
             'custom_music_name', case when p.custom_music then i.custom_music_name end
           ),
      'tier', p.tier,
      'online_until', public.online_until(i.event_date, i.published_at, p.online_months),
      'rsvps_open', (select count(*) from public.rsvps r where r.invitation_id = i.id) < p.max_rsvps,
      'photos', coalesce((
        select jsonb_agg(jsonb_build_object(
                 'id', ph.id, 'invitation_id', ph.invitation_id,
                 'storage_path', ph.storage_path, 'position', ph.position
               ) order by ph.position, ph.created_at)
          from (
            select * from public.photos x
             where x.invitation_id = i.id
             order by x.position, x.created_at
             limit p.max_photos
          ) ph
      ), '[]'::jsonb)
    )
    else jsonb_build_object(
      'ended', true,
      'invitation', jsonb_build_object(
        'slug', i.slug, 'template_id', i.template_id, 'event_date', i.event_date,
        'bride_km', i.bride_km, 'bride_en', i.bride_en, 'groom_km', i.groom_km, 'groom_en', i.groom_en,
        'main_name_km', i.main_name_km, 'main_name_en', i.main_name_en
      )
    )
  end
  from public.invitations i
  join public.plans p on p.tier = i.paid_tier
  where i.slug = p_slug and i.status = 'live';
$$;

-- Same as 20261125090000, plus the new details. The main name stays, like a couple's names.
create or replace function public.purge_invitation_content(p_invitation_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  delete from public.gift_entries      where invitation_id = p_invitation_id;
  delete from public.rsvps             where invitation_id = p_invitation_id;
  delete from public.views             where invitation_id = p_invitation_id;
  delete from public.invitation_guests where invitation_id = p_invitation_id;
  delete from public.photos            where invitation_id = p_invitation_id;
  update public.invitations
     set purged_at = coalesce(purged_at, now()),
         music_url = null,
         custom_music_ref = null,
         custom_music_name = null,
         gift_qr_url = null,
         gift_note_km = null,
         gift_note_en = null,
         parents = '{}'::jsonb,
         hosts_km = '',
         hosts_en = '',
         relation = '',
         age = null,
         schedule = '[]'::jsonb,
         start_time = null,
         venue_name_km = '',
         venue_name_en = '',
         venue_address_km = '',
         venue_address_en = '',
         lat = null,
         lng = null
   where id = p_invitation_id;
end;
$$;

-- Same as 20270102140000, plus the new fields under 'names'.
create or replace function public.activity_on_invitation()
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
    if (old.bride_km, old.bride_en, old.groom_km, old.groom_en, old.parents,
        old.main_name_km, old.main_name_en, old.hosts_km, old.hosts_en, old.relation, old.age)
       is distinct from (new.bride_km, new.bride_en, new.groom_km, new.groom_en, new.parents,
        new.main_name_km, new.main_name_en, new.hosts_km, new.hosts_en, new.relation, new.age) then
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
