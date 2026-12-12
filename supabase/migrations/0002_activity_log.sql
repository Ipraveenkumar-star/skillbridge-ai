-- Remembers what each user did last, so returning users can continue where they left off.
create table public.activity_log (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null check (type in (
    'signed_in','resume_analyzed','jobs_searched',
    'roadmap_task_completed','interview_completed','application_added')),
  description text check (char_length(description) <= 200),
  created_at timestamptz not null default now()
);
create index activity_log_user_time_idx on public.activity_log(user_id, created_at desc);

alter table public.activity_log enable row level security;
create policy "read own activity" on public.activity_log
  for select using (user_id = auth.uid());
create policy "add own activity" on public.activity_log
  for insert with check (user_id = auth.uid());
