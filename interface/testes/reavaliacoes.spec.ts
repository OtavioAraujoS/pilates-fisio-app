import { expect, type Page } from "@playwright/test";
import { preencherLogin, test } from "@testes/contaDeTeste";

async function abrirNovaFicha(page: Page, data: string, dor: string) {
  await page.getByRole("link", { name: "Adicionar reavaliação" }).click();
  await page.getByLabel("Data").fill(data);
  await page.getByLabel("Fisioterapeuta").fill("Fisio Fictício");
  await page.getByLabel("Intensidade").fill(dor);
}

test("fichas com resumo automático, edição e data repetida", async ({
  page,
  conta,
}) => {
  await page.goto("/fisioterapia");
  await preencherLogin(page, conta.email, conta.password);
  await page.getByRole("link", { name: "Adicionar cliente" }).click();
  await page.getByLabel("Nome").fill("Ana Fictícia");
  await page.getByLabel("Sexo").selectOption("feminino");
  await page.getByLabel("Contato").fill("(00) 00000-0000");
  await page.getByRole("button", { name: "Salvar" }).click();
  await page.getByRole("link", { name: "Ana Fictícia" }).click();
  const enderecoDoCliente = page.url();

  await page.goto(`${enderecoDoCliente}/frequencia`);
  for (const data of ["2026-01-05", "2026-01-20"]) {
    await page.getByLabel("Data").fill(data);
    await page.getByRole("button", { name: "Presença" }).click();
    await expect(
      page.getByText(data.split("-").reverse().join("/")),
    ).toBeVisible();
  }

  await page.goto(enderecoDoCliente);
  await page.getByRole("link", { name: "Reavaliações" }).click();
  await expect(page.getByText("Nenhuma reavaliação registrada.")).toBeVisible();
  const resumo = page.locator("dl");

  await abrirNovaFicha(page, "2026-01-10", "8");
  await expect(resumo).toHaveText(
    "Sessões realizadas1Dor antes eraPrimeira ficha",
  );
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByRole("listitem")).toHaveText(["10/01/2026Dor 8"]);

  await abrirNovaFicha(page, "2026-01-10", "0");
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "Este cliente já tem uma ficha nesta data.",
  );
  await page.getByLabel("Data").fill("2026-01-25");
  await expect(resumo).toHaveText("Sessões realizadas2Dor antes era8");
  await page.getByLabel("Como sente a postura").selectOption("igual");
  await page.getByLabel("Subir escada").check();
  await page.getByLabel("Força").selectOption("melhorou");
  await page.getByLabel("quanto melhorou no geral").fill("0");
  await page.getByLabel("Quer continuar?").selectOption("nao");
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByRole("listitem")).toHaveText([
    "25/01/2026Dor 0 • Melhora geral 0",
    "10/01/2026Dor 8",
  ]);

  await page.getByRole("link", { name: "25/01/2026" }).click();
  await expect(resumo).toHaveText("Sessões realizadas2Dor antes era8");
  await expect(page.getByLabel("Subir escada")).toBeChecked();
  await expect(page.getByLabel("Andar")).not.toBeChecked();
  await expect(page.getByLabel("Força")).toHaveValue("melhorou");
  await expect(page.getByLabel("Quer continuar?")).toHaveValue("nao");
  await page.getByLabel("quanto melhorou no geral").fill("7");
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByRole("listitem").first()).toHaveText(
    "25/01/2026Dor 0 • Melhora geral 7",
  );
});
