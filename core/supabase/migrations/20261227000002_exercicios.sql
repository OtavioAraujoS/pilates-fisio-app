create table exercicios (
  id uuid primary key default gen_random_uuid(),
  profissional_id uuid not null default auth.uid() references auth.users,
  nome text not null check (btrim(nome) <> ''),
  musculos text[] not null default '{}',
  tipos text[] not null default '{}',
  video_url text not null check (video_url ~ '^https://((www|m)\.)?(youtube\.com|youtu\.be)/'),
  aparelho text,
  unique (id, profissional_id)
);

alter table exercicios enable row level security;
create policy "somente o dono" on exercicios for all to authenticated
  using ((select auth.uid()) = profissional_id)
  with check ((select auth.uid()) = profissional_id);
revoke all on exercicios from anon;
grant select, insert, update, delete on exercicios to authenticated;
