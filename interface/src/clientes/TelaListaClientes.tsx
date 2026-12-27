import { useEffect, useState } from "react";
import { Link } from "react-router";
import { correspondeABusca } from "@/compartilhado/busca";
import { obterIniciais } from "@/clientes/obterIniciais";
import {
  listarClientes,
  type Area,
  type Cliente,
} from "@/clientes/repositorioClientes";

export function TelaListaClientes({ area }: { area: Area }) {
  const [clientes, setClientes] = useState<Cliente[]>();
  const [falhouAoCarregar, setFalhouAoCarregar] = useState(false);
  const [busca, setBusca] = useState("");
  const [mostrarInativos, setMostrarInativos] = useState(false);

  useEffect(() => {
    listarClientes(area).then(setClientes, () => setFalhouAoCarregar(true));
  }, [area]);

  const clientesFiltrados = clientes?.filter(
    (cliente) =>
      cliente.ativo !== mostrarInativos &&
      correspondeABusca(cliente.nome, busca),
  );

  return (
    <>
      <header>
        <Link to="/" aria-label="Voltar">
          ‹
        </Link>
        <h1>{area === "pilates" ? "Pilates" : "Fisioterapia"}</h1>
      </header>
      <main>
        <input
          type="search"
          aria-label="Buscar por nome"
          placeholder="Buscar por nome"
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />
        <label className="opcao-marcavel">
          <input
            type="checkbox"
            checked={mostrarInativos}
            onChange={(evento) => setMostrarInativos(evento.target.checked)}
          />
          Ver inativos
        </label>
        {falhouAoCarregar && (
          <p className="erro" role="alert">
            Não foi possível carregar. Verifique a conexão e abra a tela de
            novo.
          </p>
        )}
        {!falhouAoCarregar && !clientesFiltrados && (
          <p className="aviso">Carregando…</p>
        )}
        {clientesFiltrados?.length === 0 && (
          <p className="aviso">Nenhum cliente encontrado.</p>
        )}
        <ul className="lista">
          {clientesFiltrados?.map((cliente) => (
            <li key={cliente.id}>
              <Link to={`/clientes/${cliente.id}`}>
                <span className="iniciais" aria-hidden="true">
                  {obterIniciais(cliente.nome)}
                </span>
                <span>
                  {cliente.nome}
                  {cliente.diagnostico && <small>{cliente.diagnostico}</small>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          className="botao-adicionar"
          to="/clientes/novo"
          state={{ area }}
          aria-label="Adicionar cliente"
        >
          +
        </Link>
      </main>
    </>
  );
}
