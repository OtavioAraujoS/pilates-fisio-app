import { useState, type SubmitEvent } from "react";
import { dataDeHoje, formatarData } from "@/compartilhado/datas";
import { NOME_DA_ATIVIDADE } from "@/frequencia/atividades";
import type { Sessao } from "@/frequencia/repositorioSessoes";
import type { NovoPagamento } from "@/pagamentos/repositorioPagamentos";
import { FORMATO_DO_VALOR, lerValorEmReais } from "@/pagamentos/valorEmReais";

type DadosDoPagamento = Omit<NovoPagamento, "cliente_id">;

type PropriedadesDoFormulario = {
  sessoesACobrar: Sessao[];
  salvando: boolean;
  aoEnviar: (pagamento: DadosDoPagamento) => void;
};

export function FormularioPagamento({
  sessoesACobrar,
  salvando,
  aoEnviar,
}: PropriedadesDoFormulario) {
  const [tipo, setTipo] = useState("mensalidade");
  const ehAvulsa = tipo === "avulsa";
  const semSessaoParaCobrar = ehAvulsa && sessoesACobrar.length === 0;

  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = new FormData(evento.currentTarget);
    aoEnviar({
      tipo,
      valor: lerValorEmReais(String(formulario.get("valor"))),
      vencimento: String(formulario.get("vencimento")),
      sessao_id: ehAvulsa ? String(formulario.get("sessao_id")) : null,
    });
  }

  return (
    <form onSubmit={enviar}>
      <label>
        Tipo
        <select
          value={tipo}
          onChange={(evento) => setTipo(evento.target.value)}
        >
          <option value="mensalidade">Mensalidade</option>
          <option value="avulsa">Sessão avulsa</option>
        </select>
      </label>
      {semSessaoParaCobrar && (
        <p className="aviso">Nenhuma presença sem cobrança.</p>
      )}
      {ehAvulsa && !semSessaoParaCobrar && (
        <label>
          Sessão
          <select name="sessao_id">
            {sessoesACobrar.map((sessao) => (
              <option key={sessao.id} value={sessao.id}>
                {formatarData(sessao.data)} –{" "}
                {NOME_DA_ATIVIDADE[sessao.atividade]}
              </option>
            ))}
          </select>
        </label>
      )}
      <label>
        Valor (R$)
        <input
          name="valor"
          inputMode="decimal"
          pattern={FORMATO_DO_VALOR}
          title="Use o formato 150,00"
          placeholder="150,00"
          required
        />
      </label>
      <label>
        Vencimento
        <input
          name="vencimento"
          type="date"
          defaultValue={dataDeHoje()}
          required
        />
      </label>
      <button disabled={salvando || semSessaoParaCobrar}>
        {salvando ? "Salvando…" : "Registrar"}
      </button>
    </form>
  );
}
