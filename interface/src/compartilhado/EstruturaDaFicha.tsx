import type { ReactNode } from "react";

type PropriedadesDaEstrutura = {
  titulo: string;
  carregado: boolean;
  erro: string;
  aoVoltar: () => void;
  children: ReactNode;
};

export function EstruturaDaFicha({
  titulo,
  carregado,
  erro,
  aoVoltar,
  children,
}: PropriedadesDaEstrutura) {
  return (
    <>
      <header>
        <button aria-label="Voltar" onClick={aoVoltar}>
          ‹
        </button>
        <h1>{titulo}</h1>
      </header>
      <main>
        {carregado && children}
        {!carregado && !erro && <p className="aviso">Carregando…</p>}
        {erro && (
          <p className="erro" role="alert">
            {erro}
          </p>
        )}
      </main>
    </>
  );
}
