-- Only files our server has checked can be put on an invitation.
--
-- !! Run this only AFTER the app version with /api/uploads is live and an upload works there.
-- !! The version before it attaches files from the browser, which this file refuses.
--
-- The server reads the first bytes of each uploaded photo, song or gift QR (/api/uploads). Without
-- the rules below, someone could skip it by calling Supabase directly. Hosts now can:
--   * upload only under a "new-" name: <user_id>/<invitation_id>/new-<uuid>.<ext>;
--   * not overwrite or rename files, so a checked file cannot be swapped for another;
--   * not add photo rows, nor set the song or gift QR to another file (removing still works).
-- The server moves a file to a name without "new-" before checking it.
--
-- Changes no data: files already on invitations stay. Safe to run again.
-- Rollback: run the four "create policy" blocks for upload, update and live files of
--   20261122090200_storage.sql again (drop the ones below first), then
--   grant insert on public.photos to authenticated;
--   create policy "hosts add own photos" on public.photos
--     for insert to authenticated with check (public.owns_invitation(invitation_id));
--   drop trigger invitations_checked_files on public.invitations;
--   drop function public.invitations_checked_files();

begin;

-- ---------------------------------------------------------------------------
-- Storage
-- ---------------------------------------------------------------------------
drop policy if exists "theabka owners upload photos and gift qr" on storage.objects;
create policy "theabka owners upload photos and gift qr" on storage.objects
  for insert to authenticated
  with check (
    bucket_id in ('photos', 'gift-qr')
    and name ~ '^[^/]+/[^/]+/new-[0-9a-f-]{36}\.[a-z0-9]{1,5}$'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and public.owns_invitation(public.storage_invitation_id(name))
  );

drop policy if exists "theabka owners upload music on premium" on storage.objects;
create policy "theabka owners upload music on premium" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'music'
    and name ~ '^[^/]+/[^/]+/new-[0-9a-f-]{36}\.[a-z0-9]{1,5}$'
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and public.owns_invitation(public.storage_invitation_id(name))
    and public.invitation_allows_custom_music(public.storage_invitation_id(name))
  );

-- No overwriting, moving or renaming by hosts. The app never did.
drop policy if exists "theabka owners update own files" on storage.objects;

-- Guests never see a file that is still waiting for its check.
drop policy if exists "theabka anyone reads live invitation files" on storage.objects;
create policy "theabka anyone reads live invitation files" on storage.objects
  for select to anon, authenticated
  using (
    bucket_id in ('photos', 'music', 'gift-qr')
    and name !~ '/new-[^/]*$'
    and public.is_live_invitation(public.storage_invitation_id(name))
  );

-- ---------------------------------------------------------------------------
-- Photos: rows are added by the server only. Hosts still reorder and delete them.
-- ---------------------------------------------------------------------------
drop policy if exists "hosts add own photos" on public.photos;
revoke insert on public.photos from anon, authenticated;

-- ---------------------------------------------------------------------------
-- Song and gift QR
-- ---------------------------------------------------------------------------
-- Keeps the saved file instead of raising an error: the editor saves the whole invitation, and a
-- save that started just before an upload still carries the file from before it.
-- Runs with the caller's rights, because is_client_role() depends on current_user.
-- Its name sorts before "invitations_guard", so it runs first.
create or replace function public.invitations_checked_files()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if not public.is_client_role() then
    return new;
  end if;
  if tg_op = 'INSERT' then
    new.gift_qr_url := null;
    new.custom_music_ref := null;
    return new;
  end if;
  if new.gift_qr_url is not null and new.gift_qr_url is distinct from old.gift_qr_url then
    new.gift_qr_url := old.gift_qr_url;
  end if;
  if new.custom_music_ref is not null and new.custom_music_ref is distinct from old.custom_music_ref then
    new.custom_music_ref := old.custom_music_ref;
    new.custom_music_name := old.custom_music_name;
  end if;
  return new;
end;
$$;

grant execute on function public.invitations_checked_files() to anon, authenticated, service_role;

drop trigger if exists invitations_checked_files on public.invitations;
create trigger invitations_checked_files
  before insert or update on public.invitations
  for each row execute function public.invitations_checked_files();

commit;
