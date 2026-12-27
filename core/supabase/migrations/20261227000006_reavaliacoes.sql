create table reavaliacoes (
  id uuid primary key default gen_random_uuid(),
  profissional_id uuid not null default auth.uid() references auth.users,
  cliente_id uuid not null,
  data date not null,
  fisioterapeuta text not null,
  dor_local text,
  dor_intensidade smallint not null check (dor_intensidade between 0 and 10),
  dor_melhora text check (dor_melhora in ('sim', 'pouco', 'nao', 'piorou')),
  postura text check (postura in ('melhorou_bastante', 'melhorou_pouco', 'igual', 'piorou')),
  postura_melhorou text,
  postura_observacao text,
  facilidades text[] not null default '{}' check (
    facilidades <@ array['levantar_sentar', 'andar', 'subir_escada', 'carregar_peso', 'dormir', 'trabalhar']
  ),
  dificuldades text,
  forca text check (forca in ('melhorou', 'igual', 'piorou')),
  flexibilidade text check (flexibilidade in ('melhorou', 'igual', 'piorou')),
  equilibrio text check (equilibrio in ('melhorou', 'igual', 'piorou')),
  respiracao text check (respiracao in ('melhorou', 'igual', 'piorou')),
  melhora_geral smallint check (melhora_geral between 0 and 10),
  quer_continuar boolean,
  proximo_objetivo text,
  foreign key (cliente_id, profissional_id) references clientes (id, profissional_id),
  unique (cliente_id, data)
);

alter table reavaliacoes enable row level security;
create policy "somente o dono" on reavaliacoes for all to authenticated
  using ((select auth.uid()) = profissional_id)
  with check ((select auth.uid()) = profissional_id);
revoke all on reavaliacoes from anon;
grant select, insert, update, delete on reavaliacoes to authenticated;

-- security_invoker: sem isso a view ignoraria o RLS das tabelas.
create view fichas_reavaliacao with (security_invoker = true) as
select
  reavaliacoes.*,
  lag(reavaliacoes.dor_intensidade) over (partition by reavaliacoes.cliente_id order by reavaliacoes.data) as dor_antes,
  (select count(*) from sessoes
    where sessoes.cliente_id = reavaliacoes.cliente_id and sessoes.presente and sessoes.data <= reavaliacoes.data) as sessoes_realizadas
from reavaliacoes;
revoke all on fichas_reavaliacao from anon, authenticated;
grant select on fichas_reavaliacao to authenticated;
