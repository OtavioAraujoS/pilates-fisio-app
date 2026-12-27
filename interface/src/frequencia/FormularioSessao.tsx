import type { SubmitEvent } from "react";
import type { Area } from "@/clientes/repositorioClientes";
import { dataDeHoje } from "@/compartilhado/datas";
import { NOME_DA_ATIVIDADE } from "@/frequencia/atividades";
import type { RegistroDeSessao } from "@/frequencia/repositorioSessoes";

type DadosDaSessao = Omit<RegistroDeSessao, "cliente_id">;

type PropriedadesDoFormulario = {
  atividades: Area[];
  salvando: boolean;
  aoEnviar: (sessao: DadosDaSessao) => void;
};

export function FormularioSessao({
  atividades,
  salvando,
  aoEnviar,
}: PropriedadesDoFormulario) {
  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    const botaoPressionado = evento.nativeEvent.submitter;
    const formulario = new FormData(evento.currentTarget, botaoPressionado);
    aoEnviar({
      data: String(formulario.get("data")),
      atividade: formulario.get("atividade") as Area,
      presente: formulario.get("situacao") === "presenca",
    });
  }

  return (
    <form onSubmit={enviar}>
      <label>
        Data
        <input
          name="data"
          type="date"
          max={dataDeHoje()}
          defaultValue={dataDeHoje()}
          required
        />
      </label>
      <label>
        Atividade
        <select name="atividade">
          {atividades.map((atividade) => (
            <option key={atividade} value={atividade}>
              {NOME_DA_ATIVIDADE[atividade]}
            </option>
          ))}
        </select>
      </label>
      <div className="botoes-lado-a-lado">
        <button name="situacao" value="presenca" disabled={salvando}>
          Presença
        </button>
        <button
          name="situacao"
          value="falta"
          className="botao-claro"
          disabled={salvando}
        >
          Falta
        </button>
      </div>
    </form>
  );
}
