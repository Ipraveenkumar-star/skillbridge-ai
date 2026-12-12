-- Core schema. Every table is user-owned and protected by Row Level Security.
create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  education text,
  degree text,
  branch text,
  experience text,
  career_interests text,
  target_role text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.skills (
  id bigint generated always as identity primary key,
  name text not null unique check (char_length(name) between 1 and 80)
);

create table public.user_skills (
  user_id uuid not null references public.profiles(id) on delete cascade,
  skill_id bigint not null references public.skills(id) on delete cascade,
  primary key (user_id, skill_id)
);

create table public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  storage_path text not null,
  file_name text not null,
  created_at timestamptz not null default now()
);
create index resumes_user_idx on public.resumes(user_id);

create table public.resume_analyses (
  id uuid primary key default gen_random_uuid(),
  resume_id uuid not null references public.resumes(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  score int check (score between 0 and 100),
  analysis jsonb not null,
  created_at timestamptz not null default now()
);
create index resume_analyses_user_idx on public.resume_analyses(user_id);

create table public.job_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  company text not null,
  job_title text not null,
  status text not null default 'saved'
    check (status in ('saved','applied','interviewing','offer','rejected')),
  applied_on date,
  notes text,
  created_at timestamptz not null default now()
);
create index job_applications_user_idx on public.job_applications(user_id, status);

-- Row Level Security: users can only touch their own rows.
alter table public.profiles enable row level security;
alter table public.skills enable row level security;
alter table public.user_skills enable row level security;
alter table public.resumes enable row level security;
alter table public.resume_analyses enable row level security;
alter table public.job_applications enable row level security;

create policy "own profile" on public.profiles
  for all using (id = auth.uid()) with check (id = auth.uid());
create policy "skills readable by signed-in users" on public.skills
  for select using (auth.role() = 'authenticated');
create policy "own user_skills" on public.user_skills
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own resumes" on public.resumes
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own analyses" on public.resume_analyses
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own applications" on public.job_applications
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Create an empty profile automatically when someone signs up.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
