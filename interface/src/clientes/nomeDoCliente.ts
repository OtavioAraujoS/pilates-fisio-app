const normalizarParaBusca = (texto: string) =>
  texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export const nomeCorrespondeABusca = (nome: string, busca: string) =>
  normalizarParaBusca(nome).includes(normalizarParaBusca(busca.trim()));

export function obterIniciais(nome: string) {
  const [primeiroNome, ...demaisNomes] = nome.trim().split(/\s+/);
  const ultimoNome = demaisNomes.at(-1) ?? "";
  return (primeiroNome.charAt(0) + ultimoNome.charAt(0)).toUpperCase();
}
