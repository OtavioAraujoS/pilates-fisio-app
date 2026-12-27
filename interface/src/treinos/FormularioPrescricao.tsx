import type { ReactNode, SubmitEvent } from "react";
import type { Prescricao } from "@/treinos/prescricao";

type PropriedadesDoFormulario = {
  prescricaoInicial?: Prescricao;
  seletorDeExercicio?: ReactNode;
  aoEnviar: (prescricao: Prescricao, formulario: FormData) => void;
  children: ReactNode;
};

function lerPrescricao(formulario: FormData): Prescricao {
  return {
    series: Number(formulario.get("series")) || null,
    repeticoes: Number(formulario.get("repeticoes")) || null,
    frequencia: String(formulario.get("frequencia")).trim() || null,
  };
}

export function FormularioPrescricao({
  prescricaoInicial,
  seletorDeExercicio,
  aoEnviar,
  children,
}: PropriedadesDoFormulario) {
  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    const formulario = new FormData(evento.currentTarget);
    aoEnviar(lerPrescricao(formulario), formulario);
  }

  return (
    <form onSubmit={enviar}>
      {seletorDeExercicio}
      <label>
        Séries
        <input
          name="series"
          type="number"
          inputMode="numeric"
          min="1"
          max="999"
          defaultValue={prescricaoInicial?.series ?? ""}
        />
      </label>
      <label>
        Repetições
        <input
          name="repeticoes"
          type="number"
          inputMode="numeric"
          min="1"
          max="999"
          defaultValue={prescricaoInicial?.repeticoes ?? ""}
        />
      </label>
      <label>
        Frequência
        <input
          name="frequencia"
          placeholder="3x ao dia"
          defaultValue={prescricaoInicial?.frequencia ?? ""}
        />
      </label>
      {children}
    </form>
  );
}
