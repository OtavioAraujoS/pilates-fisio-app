import { expect, type Page } from "@playwright/test";
import { formatarMes, mesAtual, somarMeses } from "@/compartilhado/mes";
import { preencherLogin, test } from "@testes/contaDeTeste";

async function cadastrarExercicio(page: Page, nome: string) {
  await page.goto("/exercicios/novo");
  await page.getByLabel("Nome").fill(nome);
  await page.getByLabel("Link do vídeo").fill("https://youtu.be/ficticio");
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page).not.toHaveURL("/exercicios/novo");
}

async function adicionarAoTreino(
  page: Page,
  exercicio: string,
  series: string,
) {
  await page
    .getByRole("link", { name: "Adicionar exercício ao treino" })
    .click();
  await page.getByLabel("Exercício").selectOption(exercicio);
  await page.getByLabel("Séries").fill(series);
  await page.getByRole("button", { name: "Salvar" }).click();
}

test("somar meses atravessa a virada do ano", () => {
  expect(somarMeses("2026-12", 1)).toBe("2027-01");
  expect(somarMeses("2026-01", -1)).toBe("2025-12");
});

test("treino do mês, cópia para o mês seguinte, edição e remoção", async ({
  page,
  conta,
}) => {
  await page.goto("/");
  await preencherLogin(page, conta.email, conta.password);
  await expect(page.getByRole("button", { name: "Sair" })).toBeVisible();
  await cadastrarExercicio(page, "Ponte");
  await cadastrarExercicio(page, "Agachamento");

  await page.goto("/pilates");
  await page.getByRole("link", { name: "Adicionar cliente" }).click();
  await page.getByLabel("Nome").fill("Ana Fictícia");
  await page.getByLabel("Sexo").selectOption("feminino");
  await page.getByLabel("Contato").fill("(00) 00000-0000");
  await page.getByRole("button", { name: "Salvar" }).click();
  await page.getByRole("link", { name: "Ana Fictícia" }).click();
  await page.getByRole("link", { name: "Treinos do mês" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Treino – Ana Fictícia",
  );
  await expect(page.getByRole("heading", { level: 2 })).toHaveText(
    formatarMes(mesAtual()),
  );

  await page.getByRole("button", { name: "Copiar do mês anterior" }).click();
  await expect(page.getByRole("alert")).toContainText("Não há treino em");

  await page
    .getByRole("link", { name: "Adicionar exercício ao treino" })
    .click();
  await page.getByLabel("Exercício").selectOption("Ponte");
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "Preencha séries, repetições ou frequência.",
  );
  await page.getByLabel("Séries").fill("3");
  await page.getByLabel("Repetições").fill("12");
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByText("3 séries • 12 repetições")).toBeVisible();
  await adicionarAoTreino(page, "Agachamento", "1");
  await expect(page.getByRole("listitem")).toHaveText([
    /Ponte/,
    /Agachamento1 série$/,
  ]);

  await page.getByRole("button", { name: "Próximo mês" }).click();
  await expect(page.getByText("Nenhum exercício neste mês.")).toBeVisible();
  await page.getByRole("button", { name: "Copiar do mês anterior" }).click();
  await expect(page.getByRole("listitem")).toHaveText([/Ponte/, /Agachamento/]);

  await page.getByRole("link", { name: "Ponte" }).click();
  await page.getByLabel("Séries").fill("");
  await page.getByLabel("Repetições").fill("");
  await page.getByLabel("Frequência").fill("3x ao dia");
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByText("3x ao dia")).toBeVisible();
  await page.getByRole("link", { name: "Agachamento" }).click();
  await page.getByRole("button", { name: "Remover do treino" }).click();
  await expect(page.getByRole("listitem")).toHaveText([/Ponte/]);

  await page.getByRole("button", { name: "Mês anterior" }).click();
  await expect(page.getByRole("listitem")).toHaveText([
    /Ponte3 séries • 12 repetições/,
    /Agachamento/,
  ]);
});
