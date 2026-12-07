-- Audit log for the admin console (admin-chongdai).
-- Every manual change an admin makes (mark paid, refund, unpublish, price or template edits)
-- writes one row here. Only the service role reads or writes it: RLS is on with no policies,
-- so hosts and guests can never see it.

create table public.admin_audit_log (
  id          bigint generated always as identity primary key,
  admin_email text not null check (char_length(admin_email) <= 254),
  action      text not null check (action ~ '^[a-z_]{2,40}$'),
  target_type text not null check (target_type in ('payment', 'invitation', 'plan', 'template')),
  target_id   text not null check (char_length(target_id) <= 128),
  reason      text check (reason is null or char_length(reason) <= 500),
  details     jsonb not null default '{}'::jsonb check (jsonb_typeof(details) = 'object' and pg_column_size(details) < 8192),
  created_at  timestamptz not null default now()
);

create index admin_audit_log_created_at_idx on public.admin_audit_log (created_at desc);
create index admin_audit_log_target_idx on public.admin_audit_log (target_type, target_id);

alter table public.admin_audit_log enable row level security;

revoke all on table public.admin_audit_log from public, anon, authenticated;
grant select, insert on table public.admin_audit_log to service_role;
grant usage on sequence public.admin_audit_log_id_seq to service_role;
