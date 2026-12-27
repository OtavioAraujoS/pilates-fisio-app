import type { RegistrosDoBackup } from "@/backup/lerBackup";
import {
  TABELAS_DO_BACKUP,
  type TabelaDoBackup,
} from "@/backup/tabelasDoBackup";
import { supabase } from "@/compartilhado/supabase";

const REGISTROS_POR_PAGINA = 1000;

async function buscarTodosOsRegistros(tabela: TabelaDoBackup) {
  const registros: unknown[] = [];
  let total = 0;
  do {
    const { data: pagina, count } = await supabase
      .from(tabela)
      .select("*", { count: "exact" })
      .order("id")
      .range(registros.length, registros.length + REGISTROS_POR_PAGINA - 1)
      .throwOnError();
    total = count ?? 0;
    if (pagina.length === 0 && registros.length < total)
      throw new Error(`Backup incompleto em ${tabela}`);
    registros.push(...pagina);
  } while (registros.length < total);
  return registros;
}

export async function gerarBackup() {
  const tabelas = await Promise.all(
    TABELAS_DO_BACKUP.map(async (tabela) => [
      tabela,
      await buscarTodosOsRegistros(tabela),
    ]),
  );
  return {
    geradoEm: new Date().toISOString(),
    ...Object.fromEntries(tabelas),
  };
}

async function adicionarRegistrosAusentes(
  tabela: TabelaDoBackup,
  registros: object[],
) {
  let adicionados = 0;
  for (
    let inicio = 0;
    inicio < registros.length;
    inicio += REGISTROS_POR_PAGINA
  ) {
    const pagina = registros.slice(inicio, inicio + REGISTROS_POR_PAGINA);
    const { data } = await supabase
      .from(tabela)
      .upsert(pagina as never[], {
        ignoreDuplicates: true,
        onConflict:
          tabela === "treino_exercicios" ? "treino_id,exercicio_id" : "id",
      })
      .select("id")
      .throwOnError();
    adicionados += data.length;
  }
  return adicionados;
}

export async function importarBackup(registrosDoBackup: RegistrosDoBackup) {
  let adicionados = 0;
  for (const tabela of TABELAS_DO_BACKUP)
    adicionados += await adicionarRegistrosAusentes(
      tabela,
      registrosDoBackup[tabela],
    );
  return adicionados;
}
