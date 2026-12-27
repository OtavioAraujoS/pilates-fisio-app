import type { DadosDaFicha } from "@/reavaliacoes/repositorioReavaliacoes";

export function lerFicha(formulario: FormData): DadosDaFicha {
  const lerTexto = (campo: string) => String(formulario.get(campo)).trim();
  const lerOpcional = (campo: string) => lerTexto(campo) || null;
  const lerNotaOpcional = (campo: string) =>
    lerTexto(campo) === "" ? null : Number(lerTexto(campo));
  const querContinuar = lerOpcional("quer_continuar");

  return {
    data: lerTexto("data"),
    fisioterapeuta: lerTexto("fisioterapeuta"),
    dor_intensidade: Number(lerTexto("dor_intensidade")),
    dor_local: lerOpcional("dor_local"),
    dor_melhora: lerOpcional("dor_melhora"),
    postura: lerOpcional("postura"),
    postura_melhorou: lerOpcional("postura_melhorou"),
    postura_observacao: lerOpcional("postura_observacao"),
    facilidades: formulario.getAll("facilidades").map(String),
    dificuldades: lerOpcional("dificuldades"),
    forca: lerOpcional("forca"),
    flexibilidade: lerOpcional("flexibilidade"),
    equilibrio: lerOpcional("equilibrio"),
    respiracao: lerOpcional("respiracao"),
    melhora_geral: lerNotaOpcional("melhora_geral"),
    quer_continuar: querContinuar === null ? null : querContinuar === "sim",
    proximo_objetivo: lerOpcional("proximo_objetivo"),
  };
}
