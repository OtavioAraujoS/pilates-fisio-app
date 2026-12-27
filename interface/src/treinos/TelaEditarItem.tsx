import { useParams } from "react-router";
import { EstruturaDaFicha } from "@/compartilhado/EstruturaDaFicha";
import { useFicha } from "@/compartilhado/useFicha";
import { useVoltar } from "@/compartilhado/useVoltar";
import { FormularioPrescricao } from "@/treinos/FormularioPrescricao";
import {
  MENSAGEM_PRESCRICAO_VAZIA,
  prescricaoEstaVazia,
  type Prescricao,
} from "@/treinos/prescricao";
import {
  atualizarPrescricao,
  buscarItemDoTreino,
  removerItem,
} from "@/treinos/repositorioTreinos";

export function TelaEditarItem() {
  const itemId = useParams().itemId!;
  const voltar = useVoltar();
  const {
    registro: item,
    erro,
    setErro,
    salvando,
    salvar,
  } = useFicha(itemId, buscarItemDoTreino, voltar);

  function enviarPrescricao(prescricao: Prescricao) {
    if (prescricaoEstaVazia(prescricao))
      return setErro(MENSAGEM_PRESCRICAO_VAZIA);
    salvar(() => atualizarPrescricao(itemId, prescricao));
  }

  return (
    <EstruturaDaFicha
      titulo={item?.exercicios.nome ?? "Exercício do treino"}
      carregado={Boolean(item)}
      erro={erro}
      aoVoltar={voltar}
    >
      <FormularioPrescricao
        prescricaoInicial={item}
        aoEnviar={enviarPrescricao}
      >
        <button disabled={salvando}>{salvando ? "Salvando…" : "Salvar"}</button>
        <button
          type="button"
          className="botao-texto"
          disabled={salvando}
          onClick={() => salvar(() => removerItem(itemId))}
        >
          Remover do treino
        </button>
      </FormularioPrescricao>
    </EstruturaDaFicha>
  );
}
