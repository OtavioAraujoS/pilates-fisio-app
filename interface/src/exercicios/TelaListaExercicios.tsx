import { useEffect, useState } from "react";
import { Link } from "react-router";
import { correspondeABusca } from "@/compartilhado/busca";
import { APARELHOS } from "@/exercicios/opcoesDeExercicio";
import {
  listarExercicios,
  type Exercicio,
} from "@/exercicios/repositorioExercicios";

const descreverExercicio = ({ aparelho, musculos, tipos }: Exercicio) =>
  [aparelho, ...musculos, ...tipos].filter(Boolean).join(" • ");

export function TelaListaExercicios() {
  const [exercicios, setExercicios] = useState<Exercicio[]>();
  const [falhouAoCarregar, setFalhouAoCarregar] = useState(false);
  const [busca, setBusca] = useState("");
  const [aparelhoEscolhido, setAparelhoEscolhido] = useState("");

  useEffect(() => {
    listarExercicios().then(setExercicios, () => setFalhouAoCarregar(true));
  }, []);

  const exerciciosFiltrados = exercicios?.filter(
    (exercicio) =>
      (!aparelhoEscolhido || exercicio.aparelho === aparelhoEscolhido) &&
      correspondeABusca(
        `${exercicio.nome} ${descreverExercicio(exercicio)}`,
        busca,
      ),
  );

  return (
    <>
      <header>
        <Link to="/" aria-label="Voltar">
          ‹
        </Link>
        <h1>Exercícios</h1>
      </header>
      <main>
        <input
          type="search"
          aria-label="Buscar por nome, músculo ou tipo"
          placeholder="Buscar por nome, músculo ou tipo"
          value={busca}
          onChange={(evento) => setBusca(evento.target.value)}
        />
        <label className="filtro">
          Aparelho
          <select
            value={aparelhoEscolhido}
            onChange={(evento) => setAparelhoEscolhido(evento.target.value)}
          >
            <option value="">Todos</option>
            {APARELHOS.map((aparelho) => (
              <option key={aparelho}>{aparelho}</option>
            ))}
          </select>
        </label>
        {falhouAoCarregar && (
          <p className="erro" role="alert">
            Não foi possível carregar. Verifique a conexão e abra a tela de
            novo.
          </p>
        )}
        {!falhouAoCarregar && !exerciciosFiltrados && (
          <p className="aviso">Carregando…</p>
        )}
        {exerciciosFiltrados?.length === 0 && (
          <p className="aviso">Nenhum exercício encontrado.</p>
        )}
        <ul className="lista">
          {exerciciosFiltrados?.map((exercicio) => (
            <li key={exercicio.id}>
              <Link to={`/exercicios/${exercicio.id}`}>
                <span>
                  {exercicio.nome}
                  <small>{descreverExercicio(exercicio)}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          className="botao-adicionar"
          to="/exercicios/novo"
          aria-label="Adicionar exercício"
        >
          +
        </Link>
      </main>
    </>
  );
}
