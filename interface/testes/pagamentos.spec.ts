import { expect } from "@playwright/test";
import { dataDeHoje, formatarData } from "@/compartilhado/datas";
import { preencherLogin, test } from "@testes/contaDeTeste";

test("mensalidade, sessão avulsa e troca de situação", async ({
  page,
  conta,
}) => {
  const hoje = formatarData(dataDeHoje());
  await page.goto("/pilates");
  await preencherLogin(page, conta.email, conta.password);
  await page.getByRole("link", { name: "Adicionar cliente" }).click();
  await page.getByLabel("Nome").fill("Ana Fictícia");
  await page.getByLabel("Sexo").selectOption("feminino");
  await page.getByLabel("Contato").fill("(00) 00000-0000");
  await page.getByRole("button", { name: "Salvar" }).click();
  await page.getByRole("link", { name: "Ana Fictícia" }).click();
  const enderecoDaFicha = page.url();

  await page.getByRole("link", { name: "Pagamentos" }).click();
  await expect(page.getByText("Nenhum pagamento registrado.")).toBeVisible();
  await page.getByLabel("Tipo").selectOption("avulsa");
  await expect(page.getByText("Nenhuma presença sem cobrança.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Registrar" })).toBeDisabled();

  await page.goto(`${enderecoDaFicha}/frequencia`);
  await page.getByRole("button", { name: "Presença" }).click();
  await page.getByLabel("Data").fill("2026-01-05");
  await page.getByRole("button", { name: "Falta" }).click();
  await expect(page.getByRole("listitem")).toHaveCount(2);

  await page.goto(`${enderecoDaFicha}/pagamentos`);
  const pagamentos = page.getByRole("listitem");
  await page.getByLabel("Valor").fill("0");
  await page.getByRole("button", { name: "Registrar" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "O valor precisa ser maior que zero.",
  );
  await page.getByLabel("Valor").fill("1250,50");
  await page.getByLabel("Vencimento").fill("2026-01-10");
  await page.getByRole("button", { name: "Registrar" }).click();
  await expect(pagamentos).toHaveCount(1);
  await expect(pagamentos).toContainText("Vence em 10/01/2026");
  await expect(pagamentos).toContainText(/R\$\s1\.250,50/);
  await expect(pagamentos).toContainText("Pendente");
  await expect(page.getByLabel("Valor")).toHaveValue("");

  await page.getByRole("button", { name: "Marcar como pago" }).click();
  await expect(pagamentos).toContainText(`Pago em ${hoje}`);
  await page.getByRole("button", { name: "Voltar para pendente" }).click();
  await expect(pagamentos).toContainText("Pendente");

  await page.getByLabel("Tipo").selectOption("avulsa");
  await expect(page.getByLabel(/^Sessão/).getByRole("option")).toHaveText([
    `${hoje} – Pilates`,
  ]);
  await page.getByLabel("Valor").fill("80");
  await page.getByRole("button", { name: "Registrar" }).click();
  await expect(page.getByText(`Sessão avulsa de ${hoje}`)).toBeVisible();
  await page.getByLabel("Tipo").selectOption("avulsa");
  await expect(page.getByText("Nenhuma presença sem cobrança.")).toBeVisible();
});
