import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router";
import { formatarMes, somarMeses } from "@/compartilhado/mes";
import { descreverPrescricao } from "@/treinos/prescricao";
import {
  copiarTreinoDoMesAnterior,
  listarItensDoTreino,
  type ItemDoTreino,
} from "@/treinos/repositorioTreinos";

type PropriedadesDosItens = { clienteId: string; mes: string };

export function ItensDoMes({ clienteId, mes }: PropriedadesDosItens) {
  const [itens, setItens] = useState<ItemDoTreino[]>();
  const [erro, setErro] = useState("");
  const [copiando, setCopiando] = useState(false);
  const enderecoDosItens = `/clientes/${clienteId}/treinos/${mes}/itens`;

  const carregarItens = useCallback(
    () =>
      listarItensDoTreino(clienteId, mes).then(setItens, () =>
        setErro(
          "Não foi possível carregar. Verifique a conexão e abra a tela de novo.",
        ),
      ),
    [clienteId, mes],
  );

  useEffect(() => {
    carregarItens();
  }, [carregarItens]);

  async function copiarMesAnterior() {
    setErro("");
    setCopiando(true);
    try {
      const resultado = await copiarTreinoDoMesAnterior(clienteId, mes);
      if (resultado === "mes-anterior-vazio")
        setErro(`Não há treino em ${formatarMes(somarMeses(mes, -1))}.`);
      else await carregarItens();
    } catch {
      setErro("Não foi possível copiar. Verifique a conexão e tente de novo.");
    } finally {
      setCopiando(false);
    }
  }

  return (
    <>
      {!itens && !erro && <p className="aviso">Carregando…</p>}
      {itens?.length === 0 && (
        <>
          <p className="aviso">Nenhum exercício neste mês.</p>
          <button
            className="botao-claro"
            disabled={copiando}
            onClick={copiarMesAnterior}
          >
            {copiando ? "Copiando…" : "Copiar do mês anterior"}
          </button>
        </>
      )}
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
      <ul className="lista">
        {itens?.map((item) => (
          <li key={item.id}>
            <Link to={`${enderecoDosItens}/${item.id}`}>
              <span>
                {item.exercicios.nome}
                <small>{descreverPrescricao(item)}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {itens && (
        <Link
          className="botao-adicionar"
          to={`${enderecoDosItens}/novo`}
          aria-label="Adicionar exercício ao treino"
        >
          +
        </Link>
      )}
    </>
  );
}
