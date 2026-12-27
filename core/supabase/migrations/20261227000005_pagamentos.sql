create table pagamentos (
  id uuid primary key default gen_random_uuid(),
  profissional_id uuid not null default auth.uid() references auth.users,
  cliente_id uuid not null,
  tipo text not null check (tipo in ('mensalidade', 'avulsa')),
  valor numeric(10, 2) not null check (valor > 0),
  vencimento date not null,
  pago_em date,
  sessao_id uuid unique,
  sessao_presente boolean generated always as (true) stored,
  check ((tipo = 'avulsa') = (sessao_id is not null)),
  foreign key (cliente_id, profissional_id) references clientes (id, profissional_id),
  foreign key (sessao_id, cliente_id, profissional_id, sessao_presente)
    references sessoes (id, cliente_id, profissional_id, presente)
);

alter table pagamentos enable row level security;
create policy "somente o dono" on pagamentos for all to authenticated
  using ((select auth.uid()) = profissional_id)
  with check ((select auth.uid()) = profissional_id);
revoke all on pagamentos from anon;
grant select, insert, update, delete on pagamentos to authenticated;
