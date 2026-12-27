begin;
select plan(24);

select is_empty(
  $$select relname from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity$$,
  'todas as tabelas têm RLS');
select is_empty(
  $$select relname from pg_class where relnamespace = 'public'::regnamespace and relkind in ('r', 'v')
    and has_table_privilege('anon', oid, 'select, insert, update, delete')$$,
  'anônimo não acessa nada');

insert into auth.users (id, email) values
  ('00000000-0000-0000-0000-00000000000a', 'a@teste.local'),
  ('00000000-0000-0000-0000-00000000000b', 'b@teste.local');

-- Conta A
set local role authenticated;
set local request.jwt.claims = '{"sub": "00000000-0000-0000-0000-00000000000a", "role": "authenticated"}';

insert into clientes (id, nome, sexo, contato, categoria)
  values ('10000000-0000-0000-0000-000000000000', 'Cliente Fictício', 'feminino', '000', 'ambas');
insert into exercicios (id, nome, video_url)
  values ('20000000-0000-0000-0000-000000000000', 'Ponte', 'https://youtu.be/teste');
insert into treinos (id, cliente_id, mes)
  values ('30000000-0000-0000-0000-000000000000', '10000000-0000-0000-0000-000000000000', '2026-12-01');
insert into treino_exercicios (treino_id, exercicio_id, series)
  values ('30000000-0000-0000-0000-000000000000', '20000000-0000-0000-0000-000000000000', 3);
insert into sessoes (id, cliente_id, data, atividade, presente) values
  ('40000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000000', '2026-12-01', 'pilates', true),
  ('40000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000000', '2026-12-02', 'pilates', false),
  ('40000000-0000-0000-0000-000000000003', '10000000-0000-0000-0000-000000000000', '2026-12-10', 'pilates', true);
insert into reavaliacoes (cliente_id, data, fisioterapeuta, dor_intensidade) values
  ('10000000-0000-0000-0000-000000000000', '2026-12-05', 'Fisio', 8),
  ('10000000-0000-0000-0000-000000000000', '2026-12-20', 'Fisio', 3);

select lives_ok(
  $$insert into pagamentos (cliente_id, tipo, valor, vencimento, sessao_id)
    values ('10000000-0000-0000-0000-000000000000', 'avulsa', 80, '2026-12-01', '40000000-0000-0000-0000-000000000001')$$,
  'avulsa com presença é aceita');
select throws_ok(
  $$insert into pagamentos (cliente_id, tipo, valor, vencimento, sessao_id)
    values ('10000000-0000-0000-0000-000000000000', 'avulsa', 80, '2026-12-02', '40000000-0000-0000-0000-000000000002')$$,
  '23503', null, 'avulsa com falta é recusada');
select throws_ok(
  $$insert into pagamentos (cliente_id, tipo, valor, vencimento)
    values ('10000000-0000-0000-0000-000000000000', 'avulsa', 80, '2026-12-02')$$,
  '23514', null, 'avulsa sem sessão é recusada');
select throws_ok(
  $$update sessoes set presente = false where id = '40000000-0000-0000-0000-000000000001'$$,
  '23503', null, 'sessão cobrada não vira falta');
select lives_ok(
  $$insert into pagamentos (cliente_id, tipo, valor, vencimento)
    values ('10000000-0000-0000-0000-000000000000', 'mensalidade', 200, '2026-12-10')$$,
  'mensalidade não exige sessão');
select throws_ok(
  $$insert into exercicios (nome, video_url) values ('x', 'javascript:alert(1)')$$,
  '23514', null, 'vídeo precisa ser do YouTube');
select throws_ok(
  $$delete from clientes$$, '23503', null, 'cliente com histórico não é apagado');
select results_eq(
  $$select dor_antes::int, sessoes_realizadas::int from fichas_reavaliacao order by data$$,
  $$values (null::int, 1), (8, 2)$$,
  'ficha calcula "antes era" e sessões realizadas');

-- Conta B
set local request.jwt.claims = '{"sub": "00000000-0000-0000-0000-00000000000b", "role": "authenticated"}';

select is_empty('select 1 from clientes', 'B não vê clientes de A');
select is_empty('select 1 from exercicios', 'B não vê exercícios de A');
select is_empty('select 1 from treinos', 'B não vê treinos de A');
select is_empty('select 1 from treino_exercicios', 'B não vê itens de treino de A');
select is_empty('select 1 from sessoes', 'B não vê sessões de A');
select is_empty('select 1 from pagamentos', 'B não vê pagamentos de A');
select is_empty('select 1 from reavaliacoes', 'B não vê reavaliações de A');
select is_empty('select 1 from fichas_reavaliacao', 'B não vê fichas de A');
select is_empty($$update clientes set nome = 'x' returning 1$$, 'B não altera clientes de A');
select is_empty('delete from pagamentos returning 1', 'B não apaga pagamentos de A');
select throws_ok(
  $$insert into clientes (profissional_id, nome, sexo, contato, categoria)
    values ('00000000-0000-0000-0000-00000000000a', 'x', 'outro', '0', 'pilates')$$,
  '42501', null, 'B não cria em nome de A');
select throws_ok(
  $$insert into sessoes (cliente_id, data, atividade, presente)
    values ('10000000-0000-0000-0000-000000000000', '2026-12-03', 'pilates', true)$$,
  '23503', null, 'B não liga sessão ao cliente de A');

-- Sem login
set local role anon;
set local request.jwt.claims = '{"role": "anon"}';
select throws_ok('select 1 from clientes', '42501', null, 'anônimo não lê clientes');
select throws_ok('select 1 from fichas_reavaliacao', '42501', null, 'anônimo não lê fichas');

select * from finish();
rollback;
