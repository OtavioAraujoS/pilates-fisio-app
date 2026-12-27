import {
  TABELAS_DO_BACKUP,
  type TabelaDoBackup,
} from "@/backup/tabelasDoBackup";
import { ErroExplicado } from "@/compartilhado/ErroExplicado";

export type RegistrosDoBackup = Record<TabelaDoBackup, object[]>;

const ehListaDeObjetos = (valor: unknown): valor is object[] =>
  Array.isArray(valor) &&
  valor.every((item) => typeof item === "object" && item !== null);

function removerColunasPreenchidasPeloBanco(registro: object) {
  const { profissional_id, sessao_presente, ...colunas } = registro as Record<
    string,
    unknown
  >;
  return colunas;
}

export function lerBackup(texto: string): RegistrosDoBackup {
  const arquivoInvalido = new ErroExplicado(
    "Este arquivo não é um backup do app. Nada foi importado.",
  );
  let conteudo: Record<string, unknown> | null;
  try {
    conteudo = JSON.parse(texto);
  } catch {
    throw arquivoInvalido;
  }
  const tabelas = TABELAS_DO_BACKUP.map((tabela) => {
    const registros = conteudo?.[tabela];
    if (!ehListaDeObjetos(registros)) throw arquivoInvalido;
    return [tabela, registros.map(removerColunasPreenchidasPeloBanco)];
  });
  return Object.fromEntries(tabelas);
}
