import type { ReactNode, SubmitEvent } from "react";
import { APARELHOS, TIPOS } from "@/exercicios/opcoesDeExercicio";
import type {
  Exercicio,
  NovoExercicio,
} from "@/exercicios/repositorioExercicios";

type PropriedadesDoFormulario = {
  exercicioInicial?: Exercicio;
  aoEnviar: (exercicio: NovoExercicio) => void;
  children: ReactNode;
};

function separarPorVirgula(texto: string) {
  const itens = texto.split(",").map((item) => item.trim());
  return [...new Set(itens.filter(Boolean))];
}

function lerExercicio(formulario: FormData): NovoExercicio {
  const lerCampo = (campo: string) => String(formulario.get(campo)).trim();
  return {
    nome: lerCampo("nome"),
    musculos: separarPorVirgula(lerCampo("musculos")),
    tipos: formulario.getAll("tipos").map(String),
    video_url: lerCampo("video_url"),
    aparelho: lerCampo("aparelho") || null,
  };
}

export function FormularioExercicio({
  exercicioInicial,
  aoEnviar,
  children,
}: PropriedadesDoFormulario) {
  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    aoEnviar(lerExercicio(new FormData(evento.currentTarget)));
  }

  return (
    <form onSubmit={enviar}>
      <label>
        Nome
        <input name="nome" defaultValue={exercicioInicial?.nome} required />
      </label>
      <label>
        Músculos (separe por vírgula)
        <input
          name="musculos"
          placeholder="Braços, Core"
          defaultValue={exercicioInicial?.musculos.join(", ")}
        />
      </label>
      <fieldset>
        <legend>Tipos</legend>
        {TIPOS.map((tipo) => (
          <label key={tipo} className="opcao-marcavel">
            <input
              type="checkbox"
              name="tipos"
              value={tipo}
              defaultChecked={exercicioInicial?.tipos.includes(tipo)}
            />
            {tipo}
          </label>
        ))}
      </fieldset>
      <label>
        Aparelho (opcional)
        <select name="aparelho" defaultValue={exercicioInicial?.aparelho ?? ""}>
          <option value="">Sem aparelho</option>
          {APARELHOS.map((aparelho) => (
            <option key={aparelho}>{aparelho}</option>
          ))}
        </select>
      </label>
      <label>
        Link do vídeo no YouTube
        <input
          name="video_url"
          type="url"
          pattern="https://((www|m)\.)?(youtube\.com|youtu\.be)/.+"
          title="Cole um link do YouTube que comece com https://"
          placeholder="https://youtu.be/..."
          defaultValue={exercicioInicial?.video_url}
          required
        />
      </label>
      {children}
    </form>
  );
}
