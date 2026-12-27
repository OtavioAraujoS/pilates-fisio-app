export const FORMATO_DO_VALOR = "\\d{1,8}([.,]\\d{1,2})?";

export const lerValorEmReais = (texto: string) =>
  Number(texto.trim().replace(",", "."));

export const formatarReais = (valor: number) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
