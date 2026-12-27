import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Conta } from "@testes/contaDeTeste";

const UM_DIA = 86_400_000;

export async function conectarComo(conta: Conta) {
  const supabaseDaConta = createClient(
    process.env.SUPABASE_LOCAL_URL!,
    process.env.SUPABASE_LOCAL_CHAVE_SECRETA!,
    { auth: { persistSession: false } },
  );
  const { error } = await supabaseDaConta.auth.signInWithPassword(conta);
  if (error) throw error;
  return supabaseDaConta;
}

export async function preencherTodasAsTabelas(
  supabaseDaConta: SupabaseClient,
  totalDeSessoes: number,
) {
  const inserir = async (tabela: string, registros: object[]) => {
    const { data } = await supabaseDaConta
      .from(tabela)
      .insert(registros)
      .select()
      .throwOnError();
    return data as { id: string }[];
  };

  const clientes = await inserir("clientes", [
    {
      nome: "Ana Fictícia",
      sexo: "feminino",
      contato: "(00) 00000-0000",
      categoria: "ambas",
      nascimento: "1990-02-28",
      diagnostico: 'Dor lombar, com acento e "aspas"',
      ativo: true,
    },
    {
      nome: "Beto Fictício",
      sexo: "masculino",
      contato: "(00) 00000-0001",
      categoria: "pilates",
      nascimento: null,
      diagnostico: null,
      ativo: false,
    },
  ]);
  const [ana] = clientes;
  const [exercicio] = await inserir("exercicios", [
    {
      nome: "Ponte",
      musculos: ["Glúteos", "Lombar"],
      tipos: ["Fortalecimento"],
      video_url: "https://www.youtube.com/watch?v=ficticio",
      aparelho: "Reformer",
    },
  ]);
  const [treino] = await inserir("treinos", [
    { cliente_id: ana.id, mes: "2026-01-01" },
  ]);
  await inserir("treino_exercicios", [
    {
      treino_id: treino.id,
      exercicio_id: exercicio.id,
      ordem: 1,
      series: 3,
      repeticoes: 12,
    },
  ]);
  const sessoes = await inserir(
    "sessoes",
    Array.from({ length: totalDeSessoes }, (_, indice) => ({
      cliente_id: ana.id,
      data: new Date(Date.parse("2020-01-01") + indice * UM_DIA)
        .toISOString()
        .slice(0, 10),
      atividade: "pilates",
      presente: indice === 0,
    })),
  );
  await inserir("pagamentos", [
    {
      cliente_id: ana.id,
      tipo: "mensalidade",
      valor: 250.5,
      vencimento: "2026-01-10",
      pago_em: null,
      sessao_id: null,
    },
    {
      cliente_id: ana.id,
      tipo: "avulsa",
      valor: 80,
      vencimento: "2026-01-05",
      pago_em: "2026-01-06",
      sessao_id: sessoes[0].id,
    },
  ]);
  await inserir("reavaliacoes", [
    {
      cliente_id: ana.id,
      data: "2026-01-20",
      fisioterapeuta: "Fisio Fictício",
      dor_intensidade: 0,
      facilidades: ["andar", "dormir"],
      forca: "melhorou",
      melhora_geral: 7,
      quer_continuar: false,
    },
  ]);
}

export async function apagarTodasAsTabelas(supabaseDaConta: SupabaseClient) {
  for (const tabela of [
    "reavaliacoes",
    "pagamentos",
    "sessoes",
    "treinos",
    "clientes",
    "exercicios",
  ])
    await supabaseDaConta
      .from(tabela)
      .delete()
      .not("id", "is", null)
      .throwOnError();
}
