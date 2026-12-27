import { useCallback } from "react";
import { useParams } from "react-router";
import { buscarCliente } from "@/clientes/repositorioClientes";
import { EstruturaDaFicha } from "@/compartilhado/EstruturaDaFicha";
import { useCarregamento } from "@/compartilhado/useCarregamento";
import { useFicha } from "@/compartilhado/useFicha";
import { useVoltar } from "@/compartilhado/useVoltar";
import { atividadesDaCategoria } from "@/frequencia/atividades";
import { FormularioSessao } from "@/frequencia/FormularioSessao";
import { HistoricoDeSessoes } from "@/frequencia/HistoricoDeSessoes";
import {
  listarSessoes,
  registrarOuCorrigirSessao,
} from "@/frequencia/repositorioSessoes";

export function TelaFrequencia() {
  const clienteId = useParams().clienteId!;
  const voltar = useVoltar();
  const buscarSessoes = useCallback(
    () => listarSessoes(clienteId),
    [clienteId],
  );
  const { dados: sessoes, falhou, recarregar } = useCarregamento(buscarSessoes);
  const {
    registro: cliente,
    erro,
    salvando,
    salvar,
  } = useFicha(clienteId, buscarCliente, recarregar);

  return (
    <EstruturaDaFicha
      titulo={cliente ? `Frequência – ${cliente.nome}` : "Frequência"}
      carregado={Boolean(cliente)}
      erro={erro || (falhou ? "Não foi possível carregar o histórico." : "")}
      aoVoltar={voltar}
    >
      {cliente && (
        <FormularioSessao
          atividades={atividadesDaCategoria(cliente.categoria)}
          salvando={salvando}
          aoEnviar={(sessao) =>
            salvar(() =>
              registrarOuCorrigirSessao({ ...sessao, cliente_id: clienteId }),
            )
          }
        />
      )}
      {sessoes && <HistoricoDeSessoes sessoes={sessoes} />}
    </EstruturaDaFicha>
  );
}
