import {
  listarExercicios,
  type Exercicio,
} from "@/exercicios/repositorioExercicios";
import { listarItensDoTreino } from "@/treinos/repositorioTreinos";

export type OpcoesDoTreino = {
  exerciciosDisponiveis: Exercicio[];
  proximaOrdem: number;
};

export async function buscarOpcoesDoTreino(
  clienteId: string,
  mes: string,
): Promise<OpcoesDoTreino> {
  const [exercicios, itens] = await Promise.all([
    listarExercicios(),
    listarItensDoTreino(clienteId, mes),
  ]);
  const idsNoTreino = new Set(itens.map((item) => item.exercicio_id));
  return {
    exerciciosDisponiveis: exercicios.filter(({ id }) => !idsNoTreino.has(id)),
    proximaOrdem: (itens.at(-1)?.ordem ?? 0) + 1,
  };
}
