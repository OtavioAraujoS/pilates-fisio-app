import { formatarData } from "@/compartilhado/datas";
import { NOME_DA_ATIVIDADE } from "@/frequencia/atividades";
import type { Sessao } from "@/frequencia/repositorioSessoes";

export function HistoricoDeSessoes({ sessoes }: { sessoes: Sessao[] }) {
  return (
    <section aria-labelledby="titulo-do-historico">
      <h2 id="titulo-do-historico">Histórico</h2>
      {sessoes.length === 0 && (
        <p className="aviso">Nenhuma sessão registrada.</p>
      )}
      <ul className="lista">
        {sessoes.map((sessao) => (
          <li key={sessao.id} className="linha-do-historico">
            <span>
              {formatarData(sessao.data)}
              <small>{NOME_DA_ATIVIDADE[sessao.atividade]}</small>
            </span>
            <strong className={sessao.presente ? "presenca" : "falta"}>
              {sessao.presente ? "Presença" : "Falta"}
            </strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
