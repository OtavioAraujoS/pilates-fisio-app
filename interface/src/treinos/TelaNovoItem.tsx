import { useCallback } from "react";
import { Link, useParams } from "react-router";
import { EstruturaDaFicha } from "@/compartilhado/EstruturaDaFicha";
import { mesValidoOuAtual } from "@/compartilhado/mes";
import { useFicha } from "@/compartilhado/useFicha";
import { useVoltar } from "@/compartilhado/useVoltar";
import { buscarOpcoesDoTreino } from "@/treinos/buscarOpcoesDoTreino";
import { FormularioPrescricao } from "@/treinos/FormularioPrescricao";
import {
  MENSAGEM_PRESCRICAO_VAZIA,
  prescricaoEstaVazia,
  type Prescricao,
} from "@/treinos/prescricao";
import { adicionarItens } from "@/treinos/repositorioTreinos";

export function TelaNovoItem() {
  const parametros = useParams();
  const clienteId = parametros.clienteId!;
  const mes = mesValidoOuAtual(parametros.mes);
  const voltar = useVoltar();
  const buscarOpcoes = useCallback(
    (idDoCliente: string) => buscarOpcoesDoTreino(idDoCliente, mes),
    [mes],
  );
  const {
    registro: opcoes,
    erro,
    setErro,
    salvando,
    salvar,
  } = useFicha(clienteId, buscarOpcoes, voltar);

  function enviarItem(prescricao: Prescricao, formulario: FormData) {
    if (prescricaoEstaVazia(prescricao))
      return setErro(MENSAGEM_PRESCRICAO_VAZIA);
    const novoItem = {
      ...prescricao,
      exercicio_id: String(formulario.get("exercicio_id")),
      ordem: opcoes!.proximaOrdem,
    };
    salvar(() => adicionarItens(clienteId, mes, [novoItem]));
  }

  return (
    <EstruturaDaFicha
      titulo="Adicionar ao treino"
      carregado={Boolean(opcoes)}
      erro={erro}
      aoVoltar={voltar}
    >
      {opcoes?.exerciciosDisponiveis.length === 0 ? (
        <>
          <p className="aviso">
            Todos os exercícios cadastrados já estão neste treino.
          </p>
          <Link className="botao" to="/exercicios/novo">
            Cadastrar exercício
          </Link>
        </>
      ) : (
        <FormularioPrescricao
          aoEnviar={enviarItem}
          seletorDeExercicio={
            <label>
              Exercício
              <select name="exercicio_id" defaultValue="" required>
                <option value="" disabled>
                  Escolha
                </option>
                {opcoes?.exerciciosDisponiveis.map((exercicio) => (
                  <option key={exercicio.id} value={exercicio.id}>
                    {exercicio.nome}
                  </option>
                ))}
              </select>
            </label>
          }
        >
          <button disabled={salvando}>
            {salvando ? "Salvando…" : "Salvar"}
          </button>
        </FormularioPrescricao>
      )}
    </EstruturaDaFicha>
  );
}
