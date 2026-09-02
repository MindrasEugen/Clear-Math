-- Schema per la sincronizzazione cloud opzionale dei progressi utente.
-- Progetto Supabase condiviso con altre app: ogni tabella di questo progetto
-- usa il prefisso AAA1_ per restare isolata dalle altre.
-- Applicato via MCP Supabase (apply_migration), non tramite Supabase CLI:
-- questo file resta come documentazione dello schema versionata nel repo.

create table "AAA1_user_progress" (
  user_id uuid primary key references auth.users(id) on delete cascade,
  selected_grade smallint not null default 1 check (selected_grade between 1 and 13),
  selected_topics jsonb not null default '[]'::jsonb,
  global_diff text not null default 'low' check (global_diff in ('low','mid','high')),
  topic_diffs jsonb not null default '{}'::jsonb,
  student_answers jsonb not null default '{}'::jsonb,
  recorded_exercise_ids jsonb not null default '[]'::jsonb,
  progress_stats jsonb not null default '{"totalCompleted":0,"totalCorrect":0,"completedToday":0,"correctToday":0,"lastActiveDate":null}'::jsonb,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create or replace function "AAA1_set_updated_at"()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger "AAA1_user_progress_set_updated_at"
before update on "AAA1_user_progress"
for each row execute function "AAA1_set_updated_at"();

alter table "AAA1_user_progress" enable row level security;

create policy "AAA1_select_own" on "AAA1_user_progress"
  for select using (auth.uid() = user_id);

create policy "AAA1_insert_own" on "AAA1_user_progress"
  for insert with check (auth.uid() = user_id);

create policy "AAA1_update_own" on "AAA1_user_progress"
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "AAA1_delete_own" on "AAA1_user_progress"
  for delete using (auth.uid() = user_id);
