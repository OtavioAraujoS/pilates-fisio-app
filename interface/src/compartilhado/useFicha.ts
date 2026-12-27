import { useEffect, useState } from "react";
import { ErroExplicado } from "@/compartilhado/ErroExplicado";

export function useFicha<Registro>(
  id: string | undefined,
  buscarRegistro: (id: string) => Promise<Registro | null>,
  aoSalvar: () => void,
) {
  const [registro, setRegistro] = useState<Registro>();
  const [erro, setErro] = useState("");
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (!id) return;
    buscarRegistro(id).then(
      (encontrado) =>
        encontrado
          ? setRegistro(encontrado)
          : setErro("Cadastro não encontrado."),
      () =>
        setErro(
          "Não foi possível carregar. Verifique a conexão e abra a tela de novo.",
        ),
    );
  }, [id, buscarRegistro]);

  async function salvar(gravacao: () => Promise<void>) {
    setErro("");
    setSalvando(true);
    try {
      await gravacao();
      aoSalvar();
    } catch (falha) {
      setErro(
        falha instanceof ErroExplicado
          ? falha.message
          : "Não foi possível salvar. Verifique os dados e a conexão.",
      );
    } finally {
      setSalvando(false);
    }
  }

  return { registro, erro, setErro, salvando, salvar };
}
