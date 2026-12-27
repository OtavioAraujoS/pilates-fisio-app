import type { Database } from "@/compartilhado/banco.types";
import { dataDeHoje } from "@/compartilhado/datas";
import { supabase } from "@/compartilhado/supabase";
import { listarSessoes, type Sessao } from "@/frequencia/repositorioSessoes";

type TabelaPagamentos = Database["public"]["Tables"]["pagamentos"];

export type NovoPagamento = Pick<
  TabelaPagamentos["Insert"],
  "cliente_id" | "tipo" | "valor" | "vencimento" | "sessao_id"
>;

export type Pagamento = TabelaPagamentos["Row"] & {
  sessoes: { data: string } | null;
};

export async function listarPagamentos(
  clienteId: string,
): Promise<Pagamento[]> {
  const { data } = await supabase
    .from("pagamentos")
    .select("*, sessoes(data)")
    .eq("cliente_id", clienteId)
    .order("vencimento", { ascending: false })
    .throwOnError();
  return data;
}

export async function listarPagamentosESessoesACobrar(clienteId: string) {
  const [pagamentos, sessoes] = await Promise.all([
    listarPagamentos(clienteId),
    listarSessoes(clienteId),
  ]);
  const idsDasSessoesCobradas = new Set(
    pagamentos.map((pagamento) => pagamento.sessao_id),
  );
  const sessoesACobrar: Sessao[] = sessoes.filter(
    (sessao) => sessao.presente && !idsDasSessoesCobradas.has(sessao.id),
  );
  return { pagamentos, sessoesACobrar };
}

export async function registrarPagamento(pagamento: NovoPagamento) {
  await supabase.from("pagamentos").insert(pagamento).throwOnError();
}

export async function alternarSituacao({ id, pago_em }: Pagamento) {
  const { data: pagamentosAlterados } = await supabase
    .from("pagamentos")
    .update({ pago_em: pago_em ? null : dataDeHoje() })
    .eq("id", id)
    .select("id")
    .throwOnError();
  if (pagamentosAlterados.length === 0)
    throw new Error("Pagamento não encontrado");
}
