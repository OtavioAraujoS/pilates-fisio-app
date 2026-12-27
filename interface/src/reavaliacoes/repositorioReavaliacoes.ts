import type { Database } from "@/compartilhado/banco.types";
import { ErroExplicado } from "@/compartilhado/ErroExplicado";
import { supabase } from "@/compartilhado/supabase";

type TabelaReavaliacoes = Database["public"]["Tables"]["reavaliacoes"];

export type Reavaliacao = TabelaReavaliacoes["Row"];
export type DadosDaFicha = Omit<TabelaReavaliacoes["Insert"], "cliente_id">;

const CODIGO_DE_REGISTRO_REPETIDO = "23505";

function lancarErroAoSalvar(erro: { code: string }): never {
  if (erro.code === CODIGO_DE_REGISTRO_REPETIDO)
    throw new ErroExplicado("Este cliente já tem uma ficha nesta data.");
  throw erro;
}

export async function listarReavaliacoes(
  clienteId: string,
): Promise<Reavaliacao[]> {
  const { data } = await supabase
    .from("reavaliacoes")
    .select()
    .eq("cliente_id", clienteId)
    .order("data", { ascending: false })
    .throwOnError();
  return data;
}

export async function buscarReavaliacao(
  id: string,
): Promise<Reavaliacao | null> {
  const { data } = await supabase
    .from("reavaliacoes")
    .select()
    .eq("id", id)
    .maybeSingle()
    .throwOnError();
  return data;
}

export async function cadastrarReavaliacao(
  clienteId: string,
  ficha: DadosDaFicha,
) {
  const { error } = await supabase
    .from("reavaliacoes")
    .insert({ ...ficha, cliente_id: clienteId });
  if (error) lancarErroAoSalvar(error);
}

export async function atualizarReavaliacao(id: string, ficha: DadosDaFicha) {
  const { data: fichasAlteradas, error } = await supabase
    .from("reavaliacoes")
    .update(ficha)
    .eq("id", id)
    .select("id");
  if (error) lancarErroAoSalvar(error);
  if (fichasAlteradas?.length === 0) throw new Error("Ficha não encontrada");
}

export async function buscarResumoAteAData(clienteId: string, data: string) {
  const [sessoes, fichaAnterior] = await Promise.all([
    supabase
      .from("sessoes")
      .select("*", { count: "exact", head: true })
      .eq("cliente_id", clienteId)
      .eq("presente", true)
      .lte("data", data)
      .throwOnError(),
    supabase
      .from("reavaliacoes")
      .select("dor_intensidade")
      .eq("cliente_id", clienteId)
      .lt("data", data)
      .order("data", { ascending: false })
      .limit(1)
      .maybeSingle()
      .throwOnError(),
  ]);
  return {
    sessoesRealizadas: sessoes.count ?? 0,
    dorAntes: fichaAnterior.data?.dor_intensidade ?? null,
  };
}
