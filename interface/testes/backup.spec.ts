import { readFile } from "node:fs/promises";
import { expect, type Page } from "@playwright/test";
import { TABELAS_DO_BACKUP } from "@/backup/tabelasDoBackup";
import { preencherLogin, test } from "@testes/contaDeTeste";
import {
  apagarTodasAsTabelas,
  conectarComo,
  preencherTodasAsTabelas,
} from "@testes/dadosFicticios";

const SESSOES_ACIMA_DE_UMA_PAGINA = 1001;
const TOTAL_DE_REGISTROS = SESSOES_ACIMA_DE_UMA_PAGINA + 8;

async function baixarBackup(page: Page) {
  const downloadIniciado = page.waitForEvent("download");
  await page.getByRole("button", { name: "Baixar backup" }).click();
  const download = await downloadIniciado;
  expect(download.suggestedFilename()).toMatch(
    /^backup-pilates-fisio-\d{4}-\d{2}-\d{2}\.json$/,
  );
  const caminho = await download.path();
  const { geradoEm, ...registros } = JSON.parse(
    await readFile(caminho, "utf8"),
  );
  expect(Date.parse(geradoEm)).not.toBeNaN();
  return { caminho, registros };
}

const importar = (
  page: Page,
  arquivo: Parameters<ReturnType<Page["locator"]>["setInputFiles"]>[0],
) => page.locator("input[type=file]").setInputFiles(arquivo);

const esperarRegistrosAdicionados = (page: Page, total: number) =>
  expect(page.getByRole("status")).toHaveText(
    `Importação concluída. Registros adicionados: ${total}.`,
    { timeout: 15_000 },
  );

test("baixar, apagar tudo e importar devolve os mesmos dados", async ({
  page,
  conta,
}) => {
  const supabaseDaConta = await conectarComo(conta);
  await preencherTodasAsTabelas(supabaseDaConta, SESSOES_ACIMA_DE_UMA_PAGINA);
  await page.goto("/");
  await preencherLogin(page, conta.email, conta.password);
  const original = await baixarBackup(page);
  expect(Object.keys(original.registros)).toEqual([...TABELAS_DO_BACKUP]);
  expect(original.registros.sessoes).toHaveLength(SESSOES_ACIMA_DE_UMA_PAGINA);

  await apagarTodasAsTabelas(supabaseDaConta);
  const vazio = await baixarBackup(page);
  expect(Object.values(vazio.registros).flat()).toEqual([]);

  await importar(page, original.caminho);
  await esperarRegistrosAdicionados(page, TOTAL_DE_REGISTROS);
  expect((await baixarBackup(page)).registros).toEqual(original.registros);

  await supabaseDaConta
    .from("clientes")
    .update({ contato: "(00) 99999-9999" })
    .eq("nome", "Ana Fictícia")
    .throwOnError();
  const itemRemovido = original.registros.treino_exercicios[0];
  await supabaseDaConta
    .from("treino_exercicios")
    .delete()
    .eq("id", itemRemovido.id)
    .throwOnError();
  await supabaseDaConta
    .from("treino_exercicios")
    .insert({
      treino_id: itemRemovido.treino_id,
      exercicio_id: itemRemovido.exercicio_id,
      series: 5,
    })
    .throwOnError();
  const editado = await baixarBackup(page);
  await importar(page, original.caminho);
  await esperarRegistrosAdicionados(page, 0);
  expect((await baixarBackup(page)).registros).toEqual(editado.registros);
});

test("importação em conta nova continua depois de uma queda", async ({
  page,
  conta,
  outraConta,
}) => {
  const supabaseDaConta = await conectarComo(conta);
  await preencherTodasAsTabelas(supabaseDaConta, 2);
  await page.goto("/");
  await preencherLogin(page, conta.email, conta.password);
  const original = await baixarBackup(page);
  await apagarTodasAsTabelas(supabaseDaConta);

  await page.getByRole("button", { name: "Sair" }).click();
  await preencherLogin(page, outraConta.email, outraConta.password);
  await page.route("**/rest/v1/pagamentos*", (rota) => rota.abort());
  await importar(page, original.caminho);
  await expect(page.getByRole("alert")).toContainText(
    "A importação não terminou. Nenhum dado foi apagado.",
  );
  await page.unroute("**/rest/v1/pagamentos*");
  await importar(page, original.caminho);
  await esperarRegistrosAdicionados(page, 3);
  const importado = await baixarBackup(page);
  const semDono = (registros: object) =>
    JSON.parse(
      JSON.stringify(registros, (chave, valor) =>
        chave === "profissional_id" ? undefined : valor,
      ),
    );
  expect(semDono(importado.registros)).toEqual(semDono(original.registros));
  await page.getByRole("link", { name: "Pilates", exact: true }).click();
  await expect(page.getByRole("link", { name: "Ana Fictícia" })).toBeVisible();
});

test("arquivo inválido e falha de conexão são avisados", async ({
  page,
  conta,
}) => {
  await page.goto("/");
  await preencherLogin(page, conta.email, conta.password);
  for (const conteudo of ["isto não é JSON", "null", '{"clientes": []}']) {
    await importar(page, {
      name: "arquivo.json",
      mimeType: "application/json",
      buffer: Buffer.from(conteudo),
    });
    await expect(page.getByRole("alert")).toHaveText(
      "Este arquivo não é um backup do app. Nada foi importado.",
    );
  }

  await page.route("**/rest/v1/pagamentos*", (rota) => rota.abort());
  await page.getByRole("button", { name: "Baixar backup" }).click();
  await expect(
    page.getByText("Não foi possível gerar o backup. Verifique a conexão."),
  ).toBeVisible({ timeout: 15_000 });
});
