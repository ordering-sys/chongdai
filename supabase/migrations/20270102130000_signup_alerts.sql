-- New account alerts: the team gets one email when a host finishes registering (lib/auth/signup-alert.ts).
--
-- profiles.signup_alerted_at is when that email was sent; null means not yet. The server sets it
-- before sending, so parallel sign-ins can't send it twice. Hosts can't change it (they may only
-- update name and language).
--
-- Accounts that already exist are marked as done, so nobody is alerted about them. The exception is
-- an account whose email was never confirmed: it was created by asking for a code, and counts as new
-- when its owner first signs in.
-- Until this is run, no alert is sent and sign-in works as before.
-- Rollback: alter table public.profiles drop column signup_alerted_at;

alter table public.profiles add column signup_alerted_at timestamptz default now();
alter table public.profiles alter column signup_alerted_at drop default;

update public.profiles p
   set signup_alerted_at = null
  from auth.users u
 where u.id = p.id
   and u.email_confirmed_at is null;
