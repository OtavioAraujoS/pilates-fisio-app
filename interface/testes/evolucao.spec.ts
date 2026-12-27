import { expect } from "@playwright/test";
import {
  AREA,
  criarPosicaoDaData,
  escolherDatasDoEixo,
  posicaoDaNota,
} from "@/evolucao/geometriaDoGrafico";
import { preencherLogin, test } from "@testes/contaDeTeste";

test("datas e notas viram posições dentro do gráfico", () => {
  const datas = ["2026-01-01", "2026-01-02", "2026-01-31"];
  const posicaoDaData = criarPosicaoDaData(datas);
  expect(posicaoDaData("2026-01-01")).toBe(AREA.esquerda);
  expect(posicaoDaData("2026-01-31")).toBe(AREA.direita);
  expect(posicaoDaNota(0)).toBe(AREA.base);
  expect(posicaoDaNota(10)).toBe(AREA.topo);
  expect(escolherDatasDoEixo(datas, posicaoDaData)).toEqual([
    "2026-01-01",
    "2026-01-31",
  ]);

  const posicaoDeDataUnica = criarPosicaoDaData(["2026-01-01"]);
  expect(posicaoDeDataUnica("2026-01-01")).toBe(180);
});

test("gráfico e itens de cada ficha", async ({ page, conta }) => {
  await page.goto("/fisioterapia");
  await preencherLogin(page, conta.email, conta.password);
  await page.getByRole("link", { name: "Adicionar cliente" }).click();
  await page.getByLabel("Nome").fill("Ana Fictícia");
  await page.getByLabel("Sexo").selectOption("feminino");
  await page.getByLabel("Contato").fill("(00) 00000-0000");
  await page.getByRole("button", { name: "Salvar" }).click();
  await page.getByRole("link", { name: "Ana Fictícia" }).click();
  const enderecoDoCliente = page.url();
  await page.getByRole("link", { name: "Evolução" }).click();
  await expect(page.getByText("Nenhuma reavaliação registrada.")).toBeVisible();

  for (const ficha of [
    { data: "2026-01-10", dor: "8", melhora: "" },
    { data: "2026-02-10", dor: "3", melhora: "7" },
  ]) {
    await page.goto(`${enderecoDoCliente}/reavaliacoes/nova`);
    await page.getByLabel("Data").fill(ficha.data);
    await page.getByLabel("Fisioterapeuta").fill("Fisio Fictício");
    await page.getByLabel("Intensidade").fill(ficha.dor);
    await page.getByLabel("quanto melhorou no geral").fill(ficha.melhora);
    await page.getByLabel("Força").selectOption("igual");
    await page.getByRole("button", { name: "Salvar" }).click();
    await expect(page.getByLabel("Fisioterapeuta")).toBeHidden();
  }

  await page.goto(`${enderecoDoCliente}/evolucao`);
  await expect(page.locator("svg title")).toHaveText([
    "Dor em 10/01/2026: 8",
    "Dor em 10/02/2026: 3",
    "Melhora geral em 10/02/2026: 7",
  ]);
  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "10/02/2026",
    "10/01/2026",
  ]);
  await expect(page.locator("dl").first()).toContainText("ForçaIgual");
  await expect(page.locator("dl").last()).toContainText(
    "Melhora geralNão informado",
  );

  const gerarPdf = page.getByRole("button", { name: "Gerar PDF" });
  await page.evaluate(() => {
    window.print = () => document.body.setAttribute("data-imprimiu", "sim");
  });
  await gerarPdf.click();
  await expect(page.locator("body")).toHaveAttribute("data-imprimiu", "sim");

  await page.emulateMedia({ media: "print" });
  await expect(gerarPdf).toBeHidden();
  await expect(page.getByRole("button", { name: "Voltar" })).toBeHidden();
  await expect(page.getByText("Evolução – Ana Fictícia")).toBeVisible();
  await expect(page.locator("svg")).toBeVisible();
});
