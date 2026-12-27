import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router";
import { buscarCliente } from "@/clientes/repositorioClientes";
import { formatarMes, mesValidoOuAtual, somarMeses } from "@/compartilhado/mes";
import { useVoltar } from "@/compartilhado/useVoltar";
import { ItensDoMes } from "@/treinos/ItensDoMes";

export function TelaTreinoDoMes() {
  const clienteId = useParams().clienteId!;
  const [parametros, setParametros] = useSearchParams();
  const mes = mesValidoOuAtual(parametros.get("mes"));
  const voltar = useVoltar();
  const [nomeDoCliente, setNomeDoCliente] = useState("");

  useEffect(() => {
    buscarCliente(clienteId).then(
      (cliente) => setNomeDoCliente(cliente?.nome ?? ""),
      () => setNomeDoCliente(""),
    );
  }, [clienteId]);

  const mudarMes = (quantidade: number) =>
    setParametros({ mes: somarMeses(mes, quantidade) }, { replace: true });

  return (
    <>
      <header>
        <button aria-label="Voltar" onClick={voltar}>
          ‹
        </button>
        <h1>{nomeDoCliente ? `Treino – ${nomeDoCliente}` : "Treino"}</h1>
      </header>
      <main>
        <nav className="navegacao-de-mes" aria-label="Mês do treino">
          <button aria-label="Mês anterior" onClick={() => mudarMes(-1)}>
            ‹
          </button>
          <h2 aria-live="polite">{formatarMes(mes)}</h2>
          <button aria-label="Próximo mês" onClick={() => mudarMes(1)}>
            ›
          </button>
        </nav>
        <ItensDoMes key={mes} clienteId={clienteId} mes={mes} />
      </main>
    </>
  );
}
