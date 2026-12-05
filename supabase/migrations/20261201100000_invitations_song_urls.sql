-- Move invitations' saved songs to the current built-in song urls.
--
-- Run this AFTER each music_tracks.url points at its file in the public `songs`
-- bucket (see docs/supabase-setup.md, "Built-in songs").
--
-- An invitation stores the url its host picked. Songs saved before the move point
-- at old local paths ('/music/<id>.mp3') or the YouTube link that "Special Someone"
-- had for a while, and those don't play. Each is matched to its track:
--   * '/music/<id>.<ext>' or '.../<id>.<ext>' -> the track with that id
--   * a YouTube link                          -> 'special-someone'
-- Invitations already on a current track url, with an uploaded song
-- ('storage://...'), with no song, or with purged content are left alone.
-- Unmatched urls are left as they are and counted in a notice.
--
-- Safe to run again: the second time nothing matches.

with targets as (
  select i.id,
         case
           when i.music_url ~* '^https?://(www\.)?(youtube\.com|youtu\.be)/' then 'special-someone'
           else lower(regexp_replace(i.music_url, '^.*/([^/?#]+?)(\.[a-z0-9]+)?([?#].*)?$', '\1'))
         end as track_id
    from public.invitations i
   where i.music_url is not null
     and i.music_url not like 'storage://%'
     and i.purged_at is null
     and not exists (select 1 from public.music_tracks m where m.url = i.music_url and m.active)
)
update public.invitations i
   set music_url = m.url
  from targets t
  join public.music_tracks m on m.id = t.track_id and m.active
 where i.id = t.id
   and i.music_url is distinct from m.url;

do $$
declare
  v_left int;
begin
  select count(*) into v_left
    from public.invitations i
   where i.music_url is not null
     and i.music_url not like 'storage://%'
     and i.purged_at is null
     and not exists (select 1 from public.music_tracks m where m.url = i.music_url and m.active);
  if v_left > 0 then
    raise notice '% invitation(s) still have a song url that matches no active track', v_left;
  end if;
end;
$$;
