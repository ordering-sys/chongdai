-- Photo uploads failed for invitations whose template staff had hidden (templates.active = false).
-- photos_guard() looks up the template's plan with the host's own rights, and hosts can only read
-- active templates, so it found nothing and raised "invitation_not_found".
-- It now runs with its owner's rights, like the RSVP, guest and gift guards. Who may add a photo is
-- still decided by the row-level security policies on public.photos, and the plan's photo limit
-- still applies. The function already has an empty search_path. Safe to run again.
--
-- Rollback: alter function public.photos_guard() security invoker;
alter function public.photos_guard() security definer;
