import { useCallback } from "react";
import { useCarregamento } from "@/compartilhado/useCarregamento";
import { buscarResumoAteAData } from "@/reavaliacoes/repositorioReavaliacoes";

type PropriedadesDoResumo = { clienteId: string; data: string };

export function ResumoAteAData({ clienteId, data }: PropriedadesDoResumo) {
  const buscarResumo = useCallback(
    () => buscarResumoAteAData(clienteId, data),
    [clienteId, data],
  );
  const { dados: resumo, falhou } = useCarregamento(buscarResumo);

  if (falhou)
    return <p className="erro">Não foi possível calcular o resumo.</p>;
  if (!resumo) return <p className="aviso">Calculando…</p>;

  return (
    <dl className="resumo">
      <dt>Sessões realizadas</dt>
      <dd>{resumo.sessoesRealizadas}</dd>
      <dt>Dor antes era</dt>
      <dd>{resumo.dorAntes ?? "Primeira ficha"}</dd>
    </dl>
  );
}
