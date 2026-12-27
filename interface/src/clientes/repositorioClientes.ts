import type { Database } from "../compartilhado/banco.types";
import { supabase } from "../compartilhado/supabase";

type TabelaClientes = Database["public"]["Tables"]["clientes"];

export type Cliente = TabelaClientes["Row"];
export type NovoCliente = TabelaClientes["Insert"];
export type Area = "pilates" | "fisioterapia";

export async function listarClientes(area: Area): Promise<Cliente[]> {
  const { data } = await supabase
    .from("clientes")
    .select()
    .in("categoria", [area, "ambas"])
    .order("nome")
    .throwOnError();
  return data;
}

export async function buscarCliente(id: string): Promise<Cliente | null> {
  const { data } = await supabase
    .from("clientes")
    .select()
    .eq("id", id)
    .maybeSingle()
    .throwOnError();
  return data;
}

export async function cadastrarCliente(cliente: NovoCliente) {
  await supabase.from("clientes").insert(cliente).throwOnError();
}

export async function atualizarCliente(
  id: string,
  alteracoes: Partial<NovoCliente>,
) {
  const { data: clientesAlterados } = await supabase
    .from("clientes")
    .update(alteracoes)
    .eq("id", id)
    .select("id")
    .throwOnError();
  if (clientesAlterados.length === 0) throw new Error("Cliente não encontrado");
}
