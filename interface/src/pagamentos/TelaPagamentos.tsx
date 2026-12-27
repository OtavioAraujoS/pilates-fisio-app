import { useCallback } from "react";
import { useParams } from "react-router";
import { buscarCliente } from "@/clientes/repositorioClientes";
import { EstruturaDaFicha } from "@/compartilhado/EstruturaDaFicha";
import { useCarregamento } from "@/compartilhado/useCarregamento";
import { useFicha } from "@/compartilhado/useFicha";
import { useVoltar } from "@/compartilhado/useVoltar";
import { FormularioPagamento } from "@/pagamentos/FormularioPagamento";
import { ListaDePagamentos } from "@/pagamentos/ListaDePagamentos";
import {
  alternarSituacao,
  listarPagamentosESessoesACobrar,
  registrarPagamento,
  type NovoPagamento,
} from "@/pagamentos/repositorioPagamentos";

export function TelaPagamentos() {
  const clienteId = useParams().clienteId!;
  const voltar = useVoltar();
  const buscarCobrancas = useCallback(
    () => listarPagamentosESessoesACobrar(clienteId),
    [clienteId],
  );
  const {
    dados: cobrancas,
    falhou,
    recarregar,
  } = useCarregamento(buscarCobrancas);
  const {
    registro: cliente,
    erro,
    setErro,
    salvando,
    salvar,
  } = useFicha(clienteId, buscarCliente, recarregar);

  function enviarPagamento(pagamento: Omit<NovoPagamento, "cliente_id">) {
    if (pagamento.valor <= 0)
      return setErro("O valor precisa ser maior que zero.");
    salvar(() => registrarPagamento({ ...pagamento, cliente_id: clienteId }));
  }

  return (
    <EstruturaDaFicha
      titulo={cliente ? `Pagamentos – ${cliente.nome}` : "Pagamentos"}
      carregado={Boolean(cliente && cobrancas)}
      erro={erro || (falhou ? "Não foi possível carregar os pagamentos." : "")}
      aoVoltar={voltar}
    >
      {cobrancas && (
        <>
          <FormularioPagamento
            key={cobrancas.pagamentos.length}
            sessoesACobrar={cobrancas.sessoesACobrar}
            salvando={salvando}
            aoEnviar={enviarPagamento}
          />
          <ListaDePagamentos
            pagamentos={cobrancas.pagamentos}
            salvando={salvando}
            aoAlternarSituacao={(pagamento) =>
              salvar(() => alternarSituacao(pagamento))
            }
          />
        </>
      )}
    </EstruturaDaFicha>
  );
}
