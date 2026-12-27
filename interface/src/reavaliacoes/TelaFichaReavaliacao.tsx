import { useParams } from "react-router";
import { formatarData } from "@/compartilhado/datas";
import { EstruturaDaFicha } from "@/compartilhado/EstruturaDaFicha";
import { useFicha } from "@/compartilhado/useFicha";
import { useVoltar } from "@/compartilhado/useVoltar";
import { FormularioReavaliacao } from "@/reavaliacoes/FormularioReavaliacao";
import {
  atualizarReavaliacao,
  buscarReavaliacao,
  cadastrarReavaliacao,
  type DadosDaFicha,
} from "@/reavaliacoes/repositorioReavaliacoes";

export function TelaFichaReavaliacao() {
  const { clienteId, reavaliacaoId } = useParams();
  const voltar = useVoltar();
  const {
    registro: ficha,
    erro,
    setErro,
    salvando,
    salvar,
  } = useFicha(reavaliacaoId, buscarReavaliacao, voltar);

  function enviarFicha(dados: DadosDaFicha) {
    if (!dados.fisioterapeuta) return setErro("Preencha o fisioterapeuta.");
    salvar(() =>
      reavaliacaoId
        ? atualizarReavaliacao(reavaliacaoId, dados)
        : cadastrarReavaliacao(clienteId!, dados),
    );
  }

  return (
    <EstruturaDaFicha
      titulo={
        ficha ? `Reavaliação de ${formatarData(ficha.data)}` : "Reavaliação"
      }
      carregado={!reavaliacaoId || Boolean(ficha)}
      erro={erro}
      aoVoltar={voltar}
    >
      <FormularioReavaliacao
        clienteId={clienteId!}
        fichaInicial={ficha}
        aoEnviar={enviarFicha}
      >
        <button disabled={salvando}>{salvando ? "Salvando…" : "Salvar"}</button>
      </FormularioReavaliacao>
    </EstruturaDaFicha>
  );
}
