-- Admin console: songs in the Music library are logged too.
alter table public.admin_audit_log drop constraint if exists admin_audit_log_target_type_check;
alter table public.admin_audit_log add constraint admin_audit_log_target_type_check
  check (target_type in ('payment', 'invitation', 'plan', 'template', 'music_track'));
