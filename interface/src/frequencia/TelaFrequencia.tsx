import { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router";
import { buscarCliente } from "@/clientes/repositorioClientes";
import { EstruturaDaFicha } from "@/compartilhado/EstruturaDaFicha";
import { useFicha } from "@/compartilhado/useFicha";
import { useVoltar } from "@/compartilhado/useVoltar";
import { atividadesDaCategoria } from "@/frequencia/atividades";
import { FormularioSessao } from "@/frequencia/FormularioSessao";
import { HistoricoDeSessoes } from "@/frequencia/HistoricoDeSessoes";
import {
  listarSessoes,
  registrarOuCorrigirSessao,
  type Sessao,
} from "@/frequencia/repositorioSessoes";

export function TelaFrequencia() {
  const clienteId = useParams().clienteId!;
  const voltar = useVoltar();
  const [sessoes, setSessoes] = useState<Sessao[]>();
  const [falhouAoListar, setFalhouAoListar] = useState(false);

  const carregarSessoes = useCallback(async () => {
    try {
      setSessoes(await listarSessoes(clienteId));
      setFalhouAoListar(false);
    } catch {
      setFalhouAoListar(true);
    }
  }, [clienteId]);

  useEffect(() => {
    carregarSessoes();
  }, [carregarSessoes]);

  const {
    registro: cliente,
    erro,
    salvando,
    salvar,
  } = useFicha(clienteId, buscarCliente, carregarSessoes);

  return (
    <EstruturaDaFicha
      titulo={cliente ? `Frequência – ${cliente.nome}` : "Frequência"}
      carregado={Boolean(cliente)}
      erro={
        erro || (falhouAoListar ? "Não foi possível carregar o histórico." : "")
      }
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
