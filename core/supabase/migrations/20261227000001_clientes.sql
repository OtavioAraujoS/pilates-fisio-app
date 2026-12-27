create table clientes (
  id uuid primary key default gen_random_uuid(),
  profissional_id uuid not null default auth.uid() references auth.users,
  nome text not null check (btrim(nome) <> ''),
  sexo text not null check (sexo in ('feminino', 'masculino', 'outro')),
  contato text not null check (btrim(contato) <> ''),
  categoria text not null check (categoria in ('pilates', 'fisioterapia', 'ambas')),
  nascimento date,
  diagnostico text,
  ativo boolean not null default true,
  unique (id, profissional_id)
);

alter table clientes enable row level security;
create policy "somente o dono" on clientes for all to authenticated
  using ((select auth.uid()) = profissional_id)
  with check ((select auth.uid()) = profissional_id);
revoke all on clientes from anon;
grant select, insert, update, delete on clientes to authenticated;
