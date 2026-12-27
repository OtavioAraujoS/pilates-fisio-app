import { dataDeHoje } from "@/compartilhado/datas";

const FORMATO_ANO_E_MES = /^\d{4}-(0[1-9]|1[0-2])$/;

export const mesAtual = () => dataDeHoje().slice(0, 7);

export const mesValidoOuAtual = (mes: string | null | undefined) =>
  mes && FORMATO_ANO_E_MES.test(mes) ? mes : mesAtual();

export const primeiroDiaDoMes = (mes: string) => `${mes}-01`;

export function somarMeses(mes: string, quantidade: number) {
  const data = new Date(primeiroDiaDoMes(mes));
  data.setUTCMonth(data.getUTCMonth() + quantidade);
  return data.toISOString().slice(0, 7);
}

export const formatarMes = (mes: string) =>
  new Date(primeiroDiaDoMes(mes)).toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
