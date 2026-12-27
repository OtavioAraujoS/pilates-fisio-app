import { expect } from "@playwright/test";
import { preencherLogin, test } from "@testes/contaDeTeste";

test("cadastro, busca, filtro e edição de exercício", async ({
  page,
  conta,
}) => {
  await page.goto("/");
  await preencherLogin(page, conta.email, conta.password);
  await page.getByRole("link", { name: "Exercícios" }).click();
  await expect(page.getByText("Nenhum exercício encontrado.")).toBeVisible();

  await page.getByRole("link", { name: "Adicionar exercício" }).click();
  await page.getByLabel("Nome").fill("Rotação no Barrel");
  await page.getByLabel("Músculos").fill("Braços, Core, , Core");
  await page.getByLabel("Funcional").check();
  await page.getByLabel("Aparelho").selectOption("Barrel");
  await page.getByLabel("Link do vídeo").fill("https://exemplo.com/video");
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page).toHaveURL("/exercicios/novo");
  await page.getByLabel("Link do vídeo").fill("https://youtu.be/ficticio");
  await page.getByRole("button", { name: "Salvar" }).click();

  await expect(
    page.getByText("Barrel • Braços • Core • Funcional"),
  ).toBeVisible();
  await page.getByLabel("Buscar").fill("rotacao");
  const exercicioNaLista = page.getByRole("link", {
    name: "Rotação no Barrel",
  });
  await expect(exercicioNaLista).toBeVisible();
  await page.getByLabel("Aparelho").selectOption("Reformer");
  await expect(exercicioNaLista).toBeHidden();
  await page.getByLabel("Aparelho").selectOption("Barrel");
  await exercicioNaLista.click();

  await expect(page.getByLabel("Funcional")).toBeChecked();
  await expect(page.getByRole("link", { name: "Ver vídeo" })).toHaveAttribute(
    "href",
    "https://youtu.be/ficticio",
  );
  await page.getByLabel("Funcional").uncheck();
  await page.getByLabel("Relaxamento").check();
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(
    page.getByText("Barrel • Braços • Core • Relaxamento"),
  ).toBeVisible();
});
