import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { FormularioCliente } from "./FormularioCliente";
import {
  atualizarCliente,
  buscarCliente,
  cadastrarCliente,
  type Cliente,
  type NovoCliente,
} from "./repositorioClientes";

export function TelaFichaCliente() {
  const { id } = useParams();
  const navegar = useNavigate();
  const localizacao = useLocation();
  const abriuDiretoPeloEndereco = localizacao.key === "default";
  const voltar = () => (abriuDiretoPeloEndereco ? navegar("/") : navegar(-1));
  const [cliente, setCliente] = useState<Cliente>();
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (!id) return;
    buscarCliente(id).then(
      (encontrado) =>
        encontrado
          ? setCliente(encontrado)
          : setErro("Cliente não encontrado."),
      () =>
        setErro(
          "Não foi possível carregar. Verifique a conexão e abra a tela de novo.",
        ),
    );
  }, [id]);

  async function salvar(gravacao: () => Promise<void>) {
    setErro("");
    setSalvando(true);
    try {
      await gravacao();
      voltar();
    } catch {
      setErro("Não foi possível salvar. Verifique os dados e a conexão.");
    } finally {
      setSalvando(false);
    }
  }

  function enviarFormulario(dados: NovoCliente) {
    if (!dados.nome || !dados.contato)
      return setErro("Preencha nome e contato.");
    salvar(() => (id ? atualizarCliente(id, dados) : cadastrarCliente(dados)));
  }

  const mensagemDeErro = erro && (
    <p className="erro" role="alert">
      {erro}
    </p>
  );
  const formularioDisponivel = !id || cliente;

  return (
    <>
      <header>
        <button aria-label="Voltar" onClick={voltar}>
          ‹
        </button>
        <h1>{id ? (cliente?.nome ?? "Cliente") : "Novo cliente"}</h1>
      </header>
      <main>
        {!formularioDisponivel &&
          (mensagemDeErro || <p className="aviso">Carregando…</p>)}
        {formularioDisponivel && (
          <FormularioCliente
            clienteInicial={cliente}
            areaInicial={localizacao.state?.area}
            aoEnviar={enviarFormulario}
          >
            {mensagemDeErro}
            <button disabled={salvando}>
              {salvando ? "Salvando…" : "Salvar"}
            </button>
            {cliente && (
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
            )}
          </FormularioCliente>
        )}
      </main>
    </>
  );
}
