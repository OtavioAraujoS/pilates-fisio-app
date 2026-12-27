import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import { calcularIdade } from "../src/compartilhado/datas";

const supabaseAdmin = createClient(
  process.env.SUPABASE_LOCAL_URL!,
  process.env.SUPABASE_LOCAL_CHAVE_SECRETA!,
  {
    auth: { persistSession: false },
  },
);
const contaDeTeste = {
  email: `${randomUUID()}@teste.local`,
  password: randomUUID(),
};
let idDoUsuario = "";

test.beforeAll(async () => {
  const { data, error } = await supabaseAdmin.auth.admin.createUser({
    ...contaDeTeste,
    email_confirm: true,
  });
  if (error) throw error;
  idDoUsuario = data.user.id;
});

test.afterAll(async () => {
  await supabaseAdmin
    .from("clientes")
    .delete()
    .eq("profissional_id", idDoUsuario);
  await supabaseAdmin.auth.admin.deleteUser(idDoUsuario);
});

test("idade muda só no aniversário", () => {
  expect(calcularIdade("1960-12-27", "2026-12-26")).toBe(65);
  expect(calcularIdade("1960-12-27", "2026-12-27")).toBe(66);
});

test("login, cadastro, busca, edição e inativação", async ({ page }) => {
  await page.goto("/pilates");
  await page.getByLabel("E-mail").fill(contaDeTeste.email);
  await page.getByLabel("Senha").fill("senha-errada");
  await page.getByRole("button", { name: "Entrar" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "E-mail ou senha incorretos.",
  );
  await page.getByLabel("Senha").fill(contaDeTeste.password);
  await page.getByRole("button", { name: "Entrar" }).click();

  await expect(page.getByText("Nenhum cliente encontrado.")).toBeVisible();
  await page.getByRole("link", { name: "Adicionar cliente" }).click();
  await expect(page.getByLabel("Atividade")).toHaveValue("pilates");
  await page.getByLabel("Nome").fill("João Fictício");
  await page.getByLabel("Sexo").selectOption("masculino");
  await page.getByLabel("Contato").fill("(00) 00000-0000");
  await page.getByLabel("Nascimento").fill("1960-01-01");
  await page.getByRole("button", { name: "Salvar" }).click();

  await page.getByLabel("Buscar por nome").fill("joao");
  await page.getByRole("link", { name: "João Fictício" }).click();
  await expect(page.getByText(/^\d+ anos$/)).toBeVisible();
  await page.getByLabel("Atividade").selectOption("ambas");
  await page.getByLabel("Diagnóstico").fill("Pós-AVC");
  await page.getByRole("button", { name: "Salvar" }).click();
  await expect(page.getByText("Pós-AVC")).toBeVisible();

  await page.goto("/fisioterapia");
  await page.getByRole("link", { name: "João Fictício" }).click();
  await page.getByRole("button", { name: "Inativar cliente" }).click();
  await expect(page.getByText("Nenhum cliente encontrado.")).toBeVisible();
  await page.getByLabel("Ver inativos").check();
  await page.getByRole("link", { name: "João Fictício" }).click();
  await page.getByRole("button", { name: "Reativar cliente" }).click();
  await expect(page.getByRole("link", { name: "João Fictício" })).toBeVisible();

  await page.goto("/");
  await page.getByRole("button", { name: "Sair" }).click();
  await expect(page.getByLabel("E-mail")).toBeVisible();
});
