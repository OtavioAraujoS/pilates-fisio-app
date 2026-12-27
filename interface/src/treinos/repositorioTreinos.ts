import type { Database } from "@/compartilhado/banco.types";
import { primeiroDiaDoMes, somarMeses } from "@/compartilhado/mes";
import { supabase } from "@/compartilhado/supabase";
import type { Prescricao } from "@/treinos/prescricao";

type LinhaDoItem = Database["public"]["Tables"]["treino_exercicios"]["Row"];

export type ItemDoTreino = LinhaDoItem & { exercicios: { nome: string } };

type NovoItem = Prescricao & { exercicio_id: string; ordem: number };

export async function listarItensDoTreino(
  clienteId: string,
  mes: string,
): Promise<ItemDoTreino[]> {
  const { data } = await supabase
    .from("treino_exercicios")
    .select("*, exercicios(nome), treinos!inner()")
    .eq("treinos.cliente_id", clienteId)
    .eq("treinos.mes", primeiroDiaDoMes(mes))
    .order("ordem")
    .throwOnError();
  return data;
}

export async function buscarItemDoTreino(
  id: string,
): Promise<ItemDoTreino | null> {
  const { data } = await supabase
    .from("treino_exercicios")
    .select("*, exercicios(nome)")
    .eq("id", id)
    .maybeSingle()
    .throwOnError();
  return data;
}

async function obterOuCriarTreino(clienteId: string, mes: string) {
  const { data: treino } = await supabase
    .from("treinos")
    .upsert(
      { cliente_id: clienteId, mes: primeiroDiaDoMes(mes) },
      { onConflict: "cliente_id,mes" },
    )
    .select("id")
    .single()
    .throwOnError();
  return treino.id;
}

export async function adicionarItens(
  clienteId: string,
  mes: string,
  itens: NovoItem[],
) {
  const treinoId = await obterOuCriarTreino(clienteId, mes);
  await supabase
    .from("treino_exercicios")
    .insert(itens.map((item) => ({ ...item, treino_id: treinoId })))
    .throwOnError();
}

export async function copiarTreinoDoMesAnterior(
  clienteId: string,
  mes: string,
): Promise<"copiado" | "mes-anterior-vazio"> {
  const itensAnteriores = await listarItensDoTreino(
    clienteId,
    somarMeses(mes, -1),
  );
  if (itensAnteriores.length === 0) return "mes-anterior-vazio";

  await adicionarItens(
    clienteId,
    mes,
    itensAnteriores.map(
      ({ exercicio_id, ordem, series, repeticoes, frequencia }) => ({
        exercicio_id,
        ordem,
        series,
        repeticoes,
        frequencia,
      }),
    ),
  );
  return "copiado";
}

export async function atualizarPrescricao(id: string, prescricao: Prescricao) {
  const { data: itensAlterados } = await supabase
    .from("treino_exercicios")
    .update(prescricao)
    .eq("id", id)
    .select("id")
    .throwOnError();
  if (itensAlterados.length === 0) throw new Error("Item não encontrado");
}

export async function removerItem(id: string) {
  await supabase.from("treino_exercicios").delete().eq("id", id).throwOnError();
}
