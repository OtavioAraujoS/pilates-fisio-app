import { Link, useLocation, useParams } from "react-router";
import { EstruturaDaFicha } from "@/compartilhado/EstruturaDaFicha";
import { useFicha } from "@/compartilhado/useFicha";
import { useVoltar } from "@/compartilhado/useVoltar";
import { FormularioCliente } from "@/clientes/FormularioCliente";
import {
  atualizarCliente,
  buscarCliente,
  cadastrarCliente,
  type NovoCliente,
} from "@/clientes/repositorioClientes";

export function TelaFichaCliente() {
  const { id } = useParams();
  const areaDeOrigem: string | undefined = useLocation().state?.area;
  const voltar = useVoltar();
  const {
    registro: cliente,
    erro,
    setErro,
    salvando,
    salvar,
  } = useFicha(id, buscarCliente, voltar);

  function enviarFormulario(dados: NovoCliente) {
    if (!dados.nome || !dados.contato)
      return setErro("Preencha nome e contato.");
    salvar(() => (id ? atualizarCliente(id, dados) : cadastrarCliente(dados)));
  }

  return (
    <EstruturaDaFicha
      titulo={id ? (cliente?.nome ?? "Cliente") : "Novo cliente"}
      carregado={!id || Boolean(cliente)}
      erro={erro}
      aoVoltar={voltar}
    >
      <FormularioCliente
        clienteInicial={cliente}
        areaInicial={areaDeOrigem}
        aoEnviar={enviarFormulario}
      >
        <button disabled={salvando}>{salvando ? "Salvando…" : "Salvar"}</button>
        {cliente && (
          <>
            {" "}
            <Link
              className="botao botao-claro"
              to={`/clientes/${cliente.id}/treinos`}
            >
              Treinos do mês
            </Link>{" "}
            <Link
              className="botao botao-claro"
              to={`/clientes/${cliente.id}/frequencia`}
            >
              Frequência
            </Link>
            <Link
              className="botao botao-claro"
              to={`/clientes/${cliente.id}/pagamentos`}
            >
              Pagamentos
            </Link>
            <Link
              className="botao botao-claro"
              to={`/clientes/${cliente.id}/reavaliacoes`}
            >
              Reavaliações
            </Link>
            <Link
              className="botao botao-claro"
              to={`/clientes/${cliente.id}/evolucao`}
            >
              Evolução
            </Link>
            <button
              type="button"
              className="botao-texto"
              disabled={salvando}
              onClick={() =>
                salvar(() =>
                  atualizarCliente(cliente.id, { ativo: !cliente.ativo }),
                )
              }
            >
              {cliente.ativo ? "Inativar cliente" : "Reativar cliente"}
            </button>
          </>
        )}
      </FormularioCliente>
    </EstruturaDaFicha>
  );
}
