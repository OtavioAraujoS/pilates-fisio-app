import { useRef, useState, type ChangeEvent } from "react";
import { lerBackup } from "@/backup/lerBackup";
import { importarBackup } from "@/backup/repositorioBackup";
import { ErroExplicado } from "@/compartilhado/ErroExplicado";

const IMPORTACAO_INTERROMPIDA =
  "A importação não terminou. Nenhum dado foi apagado. Verifique a conexão e importe o mesmo arquivo de novo.";

export function BotaoImportarBackup() {
  const seletorDeArquivo = useRef<HTMLInputElement>(null);
  const [importando, setImportando] = useState(false);
  const [resultado, setResultado] = useState("");
  const [erro, setErro] = useState("");

  async function importarArquivo(evento: ChangeEvent<HTMLInputElement>) {
    const seletor = evento.currentTarget;
    const arquivo = seletor.files?.[0];
    if (!arquivo) return;
    setImportando(true);
    setResultado("");
    setErro("");
    try {
      const adicionados = await importarBackup(lerBackup(await arquivo.text()));
      setResultado(
        `Importação concluída. Registros adicionados: ${adicionados}.`,
      );
    } catch (falha) {
      setErro(
        falha instanceof ErroExplicado
          ? falha.message
          : IMPORTACAO_INTERROMPIDA,
      );
    } finally {
      seletor.value = "";
      setImportando(false);
    }
  }

  return (
    <>
      <input
        ref={seletorDeArquivo}
        type="file"
        accept=".json,application/json"
        aria-label="Arquivo de backup"
        hidden
        onChange={importarArquivo}
      />
      <button
        className="botao-texto"
        disabled={importando}
        onClick={() => seletorDeArquivo.current?.click()}
      >
        {importando ? "Importando…" : "Importar backup"}
      </button>
      {resultado && <p role="status">{resultado}</p>}
      {erro && (
        <p className="erro" role="alert">
          {erro}
        </p>
      )}
    </>
  );
}
