import { useState } from "react";
import { baixarArquivoJson } from "@/backup/baixarArquivoJson";
import { gerarBackup } from "@/backup/repositorioBackup";
import { dataDeHoje } from "@/compartilhado/datas";

export function BotaoBackup() {
  const [gerando, setGerando] = useState(false);
  const [falhou, setFalhou] = useState(false);

  async function baixarBackup() {
    setGerando(true);
    setFalhou(false);
    try {
      baixarArquivoJson(
        `backup-pilates-fisio-${dataDeHoje()}.json`,
        await gerarBackup(),
      );
    } catch {
      setFalhou(true);
    } finally {
      setGerando(false);
    }
  }

  return (
    <>
      <button className="botao-texto" disabled={gerando} onClick={baixarBackup}>
        {gerando ? "Gerando backup…" : "Baixar backup"}
      </button>
      {falhou && (
        <p className="erro" role="alert">
          Não foi possível gerar o backup. Verifique a conexão.
        </p>
      )}
    </>
  );
}
