import type { Opcoes } from "@/reavaliacoes/opcoesDaFicha";

type PropriedadesDoCampo<Valor> = {
  rotulo: string;
  nome: string;
  valorInicial?: Valor | null;
  obrigatorio?: boolean;
};

export function CampoDeTexto({
  rotulo,
  nome,
  valorInicial,
  obrigatorio,
}: PropriedadesDoCampo<string>) {
  return (
    <label>
      {rotulo}
      <input
        name={nome}
        defaultValue={valorInicial ?? ""}
        required={obrigatorio}
      />
    </label>
  );
}

export function CampoDeNota({
  rotulo,
  nome,
  valorInicial,
  obrigatorio,
}: PropriedadesDoCampo<number>) {
  return (
    <label>
      {rotulo}
      <input
        name={nome}
        type="number"
        inputMode="numeric"
        min="0"
        max="10"
        defaultValue={valorInicial ?? ""}
        required={obrigatorio}
      />
    </label>
  );
}

export function CampoDeEscolha({
  rotulo,
  nome,
  valorInicial,
  opcoes,
}: PropriedadesDoCampo<string> & { opcoes: Opcoes }) {
  return (
    <label>
      {rotulo}
      <select name={nome} defaultValue={valorInicial ?? ""}>
        <option value="">Não informado</option>
        {Object.entries(opcoes).map(([valor, texto]) => (
          <option key={valor} value={valor}>
            {texto}
          </option>
        ))}
      </select>
    </label>
  );
}
