-- univ225 저장 테이블 (Supabase → SQL Editor에 붙여넣고 Run)
create table if not exists public.docs (
  path text primary key,
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  data jsonb,
  updated_at timestamptz not null default now()
);
alter table public.docs enable row level security;

-- 내 원고는 나만, 공유 링크(pub/...)는 누구나 읽기
create policy "docs read" on public.docs for select
  using (owner = auth.uid() or starts_with(path, 'pub/'));
create policy "docs insert" on public.docs for insert
  with check (owner = auth.uid() and (starts_with(path, 'data/users/' || auth.uid()::text || '/') or starts_with(path, 'pub/')));
create policy "docs update" on public.docs for update
  using (owner = auth.uid()) with check (owner = auth.uid());
create policy "docs delete" on public.docs for delete
  using (owner = auth.uid());
