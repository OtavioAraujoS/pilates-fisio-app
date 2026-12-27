import { formatarData } from "@/compartilhado/datas";
import type { Pagamento } from "@/pagamentos/repositorioPagamentos";
import { formatarReais } from "@/pagamentos/valorEmReais";

type PropriedadesDaLista = {
  pagamentos: Pagamento[];
  salvando: boolean;
  aoAlternarSituacao: (pagamento: Pagamento) => void;
};

const descreverTipo = ({ sessoes }: Pagamento) =>
  sessoes ? `Sessão avulsa de ${formatarData(sessoes.data)}` : "Mensalidade";

export function ListaDePagamentos({
  pagamentos,
  salvando,
  aoAlternarSituacao,
}: PropriedadesDaLista) {
  return (
    <section aria-labelledby="titulo-dos-pagamentos">
      <h2 id="titulo-dos-pagamentos">Pagamentos</h2>
      {pagamentos.length === 0 && (
        <p className="aviso">Nenhum pagamento registrado.</p>
      )}
      <ul className="lista">
        {pagamentos.map((pagamento) => (
          <li key={pagamento.id} className="pagamento">
            <span>
              {descreverTipo(pagamento)}
              <small>Vence em {formatarData(pagamento.vencimento)}</small>
            </span>
            <strong>{formatarReais(pagamento.valor)}</strong>
            <span className={pagamento.pago_em ? "pago" : "pendente"}>
              {pagamento.pago_em
                ? `Pago em ${formatarData(pagamento.pago_em)}`
                : "Pendente"}
            </span>
            <button
              className="botao-texto"
              disabled={salvando}
              onClick={() => aoAlternarSituacao(pagamento)}
            >
              {pagamento.pago_em ? "Voltar para pendente" : "Marcar como pago"}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
