import { useParams } from "react-router";
import { EstruturaDaFicha } from "@/compartilhado/EstruturaDaFicha";
import { useFicha } from "@/compartilhado/useFicha";
import { useVoltar } from "@/compartilhado/useVoltar";
import { FormularioExercicio } from "@/exercicios/FormularioExercicio";
import {
  atualizarExercicio,
  buscarExercicio,
  cadastrarExercicio,
  type NovoExercicio,
} from "@/exercicios/repositorioExercicios";

export function TelaFichaExercicio() {
  const { id } = useParams();
  const voltar = useVoltar();
  const {
    registro: exercicio,
    erro,
    setErro,
    salvando,
    salvar,
  } = useFicha(id, buscarExercicio, voltar);

  function enviarFormulario(dados: NovoExercicio) {
    if (!dados.nome) return setErro("Preencha o nome.");
    salvar(() =>
      id ? atualizarExercicio(id, dados) : cadastrarExercicio(dados),
    );
  }

  return (
    <EstruturaDaFicha
      titulo={id ? (exercicio?.nome ?? "Exercício") : "Novo exercício"}
      carregado={!id || Boolean(exercicio)}
      erro={erro}
      aoVoltar={voltar}
    >
      <FormularioExercicio
        exercicioInicial={exercicio}
        aoEnviar={enviarFormulario}
      >
        <button disabled={salvando}>{salvando ? "Salvando…" : "Salvar"}</button>
        {exercicio && (
          <a
            className="botao botao-claro"
            href={exercicio.video_url}
            target="_blank"
            rel="noreferrer"
          >
            Ver vídeo
          </a>
        )}
      </FormularioExercicio>
    </EstruturaDaFicha>
  );
}
