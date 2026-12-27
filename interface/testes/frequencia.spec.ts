import { expect } from "@playwright/test";
import { dataDeHoje, formatarData } from "@/compartilhado/datas";
import { preencherLogin, test } from "@testes/contaDeTeste";

test("presença, falta e correção no histórico", async ({ page, conta }) => {
  await page.goto("/pilates");
  await preencherLogin(page, conta.email, conta.password);
  await page.getByRole("link", { name: "Adicionar cliente" }).click();
  await page.getByLabel("Nome").fill("Ana Fictícia");
  await page.getByLabel("Sexo").selectOption("feminino");
  await page.getByLabel("Contato").fill("(00) 00000-0000");
  await page.getByLabel("Atividade").selectOption("ambas");
  await page.getByRole("button", { name: "Salvar" }).click();
  await page.getByRole("link", { name: "Ana Fictícia" }).click();
  await page.getByRole("link", { name: "Frequência" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Frequência – Ana Fictícia",
  );
  await expect(page.getByText("Nenhuma sessão registrada.")).toBeVisible();

  const sessoes = page.getByRole("listitem");
  const hoje = formatarData(dataDeHoje());
  await page.getByRole("button", { name: "Presença" }).click();
  await expect(sessoes).toHaveText([`${hoje}PilatesPresença`]);

  await page.getByLabel("Data").fill("2026-01-05");
  await page.getByLabel("Atividade").selectOption("fisioterapia");
  await page.getByRole("button", { name: "Falta" }).click();
  await expect(sessoes).toHaveText([
    `${hoje}PilatesPresença`,
    "05/01/2026FisioterapiaFalta",
  ]);

  await page.getByRole("button", { name: "Presença" }).click();
  await expect(sessoes).toHaveText([
    `${hoje}PilatesPresença`,
    "05/01/2026FisioterapiaPresença",
  ]);
});
