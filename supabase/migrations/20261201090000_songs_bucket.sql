-- Public bucket for the built-in songs (music_tracks.url).
--
-- Anyone can read: files are served at
--   <SUPABASE_URL>/storage/v1/object/public/songs/<file>
-- which is the url to put in music_tracks. Nobody can write from the app:
-- there are no insert/update/delete policies, so only the dashboard and the
-- service role can upload or replace songs. Hosts' own uploads stay in the
-- private `music` bucket.
--
-- Only upload audio you have the rights to use.

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('songs', 'songs', true, 15728640, array['audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/aac', 'audio/ogg'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
