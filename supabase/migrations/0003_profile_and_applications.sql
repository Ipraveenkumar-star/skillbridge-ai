-- Adds profile fields and aligns application statuses. Additive; existing rows are remapped, never deleted.
alter table public.profiles
  add column if not exists college text,
  add column if not exists graduation_year int check (graduation_year between 1990 and 2100),
  add column if not exists cgpa numeric(4,2) check (cgpa between 0 and 10),
  add column if not exists skills text[] not null default '{}',
  add column if not exists experience_level text check (experience_level in ('student','fresher','junior','mid')),
  add column if not exists portfolio_url text,
  add column if not exists github_url text,
  add column if not exists linkedin_url text;

alter table public.job_applications drop constraint if exists job_applications_status_check;
update public.job_applications set status = case status
  when 'saved' then 'applied' when 'interviewing' then 'interview' when 'offer' then 'selected'
  else status end;
alter table public.job_applications alter column status set default 'applied';
alter table public.job_applications add constraint job_applications_status_check
  check (status in ('applied','shortlisted','interview','selected','rejected'));
alter table public.job_applications add column if not exists interview_date date;
