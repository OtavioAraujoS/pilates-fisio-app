import type { Area } from "@/clientes/repositorioClientes";
import type { Database } from "@/compartilhado/banco.types";
import { supabase } from "@/compartilhado/supabase";

type LinhaDaSessao = Database["public"]["Tables"]["sessoes"]["Row"];

export type Sessao = Omit<LinhaDaSessao, "atividade"> & { atividade: Area };

export type RegistroDeSessao = Pick<
  Sessao,
  "cliente_id" | "data" | "atividade" | "presente"
>;

export async function listarSessoes(clienteId: string): Promise<Sessao[]> {
  const { data } = await supabase
    .from("sessoes")
    .select()
    .eq("cliente_id", clienteId)
    .order("data", { ascending: false })
    .order("atividade")
    .throwOnError();
  return data as Sessao[];
}

export async function registrarOuCorrigirSessao(sessao: RegistroDeSessao) {
  await supabase
    .from("sessoes")
    .upsert(sessao, { onConflict: "cliente_id,data,atividade" })
    .throwOnError();
}
