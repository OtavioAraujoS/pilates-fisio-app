import { randomUUID } from "node:crypto";
import { test as testeBase, type Page } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";

type Conta = { email: string; password: string };

const supabaseAdmin = createClient(
  process.env.SUPABASE_LOCAL_URL!,
  process.env.SUPABASE_LOCAL_CHAVE_SECRETA!,
  { auth: { persistSession: false } },
);

export const test = testeBase.extend<{ conta: Conta }>({
  conta: async ({}, usarConta) => {
    const conta = {
      email: `${randomUUID()}@teste.local`,
      password: randomUUID(),
    };
    const { data, error } = await supabaseAdmin.auth.admin.createUser({
      ...conta,
      email_confirm: true,
    });
    if (error) throw error;

    await usarConta(conta);

    for (const tabela of [
      "reavaliacoes",
      "pagamentos",
      "sessoes",
      "treinos",
      "clientes",
      "exercicios",
    ]) {
      await supabaseAdmin
        .from(tabela)
        .delete()
        .eq("profissional_id", data.user.id)
        .throwOnError();
    }
    await supabaseAdmin.auth.admin.deleteUser(data.user.id);
  },
});

export async function preencherLogin(page: Page, email: string, senha: string) {
  await page.getByLabel("E-mail").fill(email);
  await page.getByLabel("Senha").fill(senha);
  await page.getByRole("button", { name: "Entrar" }).click();
}
