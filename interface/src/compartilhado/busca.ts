const normalizarParaBusca = (texto: string) =>
  texto.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

export const correspondeABusca = (texto: string, busca: string) =>
  normalizarParaBusca(texto).includes(normalizarParaBusca(busca.trim()));
