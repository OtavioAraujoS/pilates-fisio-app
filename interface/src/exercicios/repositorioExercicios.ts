import type { Database } from "@/compartilhado/banco.types";
import { supabase } from "@/compartilhado/supabase";

type TabelaExercicios = Database["public"]["Tables"]["exercicios"];

export type Exercicio = TabelaExercicios["Row"];
export type NovoExercicio = TabelaExercicios["Insert"];

export async function listarExercicios(): Promise<Exercicio[]> {
  const { data } = await supabase
    .from("exercicios")
    .select()
    .order("nome")
    .throwOnError();
  return data;
}

export async function buscarExercicio(id: string): Promise<Exercicio | null> {
  const { data } = await supabase
    .from("exercicios")
    .select()
    .eq("id", id)
    .maybeSingle()
    .throwOnError();
  return data;
}

export async function cadastrarExercicio(exercicio: NovoExercicio) {
  await supabase.from("exercicios").insert(exercicio).throwOnError();
}

export async function atualizarExercicio(
  id: string,
  alteracoes: Partial<NovoExercicio>,
) {
  const { data: exerciciosAlterados } = await supabase
    .from("exercicios")
    .update(alteracoes)
    .eq("id", id)
    .select("id")
    .throwOnError();
  if (exerciciosAlterados.length === 0)
    throw new Error("Exercício não encontrado");
}
