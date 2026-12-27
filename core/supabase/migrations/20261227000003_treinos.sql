create table treinos (
  id uuid primary key default gen_random_uuid(),
  profissional_id uuid not null default auth.uid() references auth.users,
  cliente_id uuid not null,
  mes date not null check (extract(day from mes) = 1),
  foreign key (cliente_id, profissional_id) references clientes (id, profissional_id),
  unique (cliente_id, mes),
  unique (id, profissional_id)
);

alter table treinos enable row level security;
create policy "somente o dono" on treinos for all to authenticated
  using ((select auth.uid()) = profissional_id)
  with check ((select auth.uid()) = profissional_id);
revoke all on treinos from anon;
grant select, insert, update, delete on treinos to authenticated;

create table treino_exercicios (
  id uuid primary key default gen_random_uuid(),
  profissional_id uuid not null default auth.uid() references auth.users,
  treino_id uuid not null,
  exercicio_id uuid not null,
  ordem smallint not null default 0,
  series smallint check (series > 0),
  repeticoes smallint check (repeticoes > 0),
  frequencia text,
  check (num_nonnulls(series, repeticoes, frequencia) > 0),
  foreign key (treino_id, profissional_id) references treinos (id, profissional_id) on delete cascade,
  foreign key (exercicio_id, profissional_id) references exercicios (id, profissional_id),
  unique (treino_id, exercicio_id)
);

alter table treino_exercicios enable row level security;
create policy "somente o dono" on treino_exercicios for all to authenticated
  using ((select auth.uid()) = profissional_id)
  with check ((select auth.uid()) = profissional_id);
revoke all on treino_exercicios from anon;
grant select, insert, update, delete on treino_exercicios to authenticated;
