create table sessoes (
  id uuid primary key default gen_random_uuid(),
  profissional_id uuid not null default auth.uid() references auth.users,
  cliente_id uuid not null,
  data date not null,
  atividade text not null check (atividade in ('pilates', 'fisioterapia')),
  presente boolean not null,
  foreign key (cliente_id, profissional_id) references clientes (id, profissional_id),
  unique (cliente_id, data, atividade),
  unique (id, cliente_id, profissional_id, presente)
);

alter table sessoes enable row level security;
create policy "somente o dono" on sessoes for all to authenticated
  using ((select auth.uid()) = profissional_id)
  with check ((select auth.uid()) = profissional_id);
revoke all on sessoes from anon;
grant select, insert, update, delete on sessoes to authenticated;
